const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");
const tr = require("../server/translate");

const list = JSON.parse(fs.readFileSync(".playwright-cli/dash-missing.json", "utf8"));
const lang = process.argv[2]; // "ta" or "si"
const file = `data/i18n-${lang}.json`;
const BATCH = 40;
const CONCURRENCY = 4;

if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } }
});

const LANG_NAME = lang === "ta" ? "Tamil (தமிழ்)" : "Sinhala (සිංහල)";
const SCRIPT_NAME = lang === "ta" ? "Tamil" : "Sinhala";

const SYS_INSTRUCTION = [
  `You are a professional localization translator for SkillPath, an IT career guidance web app for university undergraduates in Sri Lanka.`,
  `Translate every string in the provided JSON array into natural, clear, pure ${LANG_NAME}.`,
  `Rules:`,
  `1. Return ONLY a JSON array of strings with the EXACT same length and order as the input array.`,
  `2. Use ONLY ${SCRIPT_NAME} script (plus true acronyms/brand names and punctuation). NEVER include characters from any other script (no Devanagari/Hindi, Bengali, Hebrew, Arabic, Korean, Burmese, Telugu, Kannada, Malayalam, Cyrillic, Chinese, Japanese).`,
  `3. DO NOT add English words in parentheses after translated words (never write "(Roadmap)", "(Development)", "(server)", "(database)", "(Knowledge Check)", "(Soft skills)", "(Full Stack)", "(Front end)", etc.). Translate ordinary English words completely into ${SCRIPT_NAME}.`,
  `4. Keep ONLY true technical acronyms, code tokens, HTML tags, URLs, brand names, and tool names untouched (e.g., SkillPath, HTML, CSS, JavaScript, SQL, API, Git, GitHub, QA, UI/UX, DevOps, IT, CV, URL, PDF, IEEE, Java, Python, VS Code, Figma, Docker, Linux, MySQL, Node.js, REST, HTTP, JSON, OOP, CI/CD, Cypress, JMeter, Bash, Burp Suite, Maze, Jupyter Notebook, IntelliJ IDEA).`,
  `5. Preserve leading/trailing punctuation, arrows (→, ←), symbols (·, ✓, •), numbers, and colons intact.`,
  `6. Keep short UI labels concise.`,
  `7. Output valid JSON array only, no markdown or commentary.`
].join("\n");

const SKIP_TERMS = new Set([
  "UI/UX", "HTML & CSS", "HTML", "CSS", "JavaScript", "SQL", "API", "Git", "GitHub",
  "QA", "DevOps", "IT", "CV", "URL", "PDF", "IEEE", "Java", "Python", "C / C++",
  "C#", "PHP", "TypeScript", "React", "Angular", "Vue", "Node.js", "Express", "Django",
  "VS Code", "IntelliJ IDEA", "Figma", "Docker", "Linux", "MySQL", "PostgreSQL", "MongoDB",
  "Postman", "Selenium", "Cypress", "JMeter", "Jira", "Wireshark", "Burp Suite", "Nmap",
  "Bash", "PowerShell", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions", "AWS", "Azure",
  "Jupyter Notebook", "Kaggle Learn", "Tableau", "Power BI", "Excel", "Pandas", "NumPy",
  "OWASP", "TryHackMe", "Hack The Box", "Cisco Packet Tracer", "GNS3", "roadmap.sh",
  "Harvard CS50", "MDN Web Docs", "freeCodeCamp", "W3Schools", "Ministry of Testing",
  "Nielsen Norman Group", "Interaction Design Foundation", "Maze", "Zeplin", "Storybook",
  "OWASP Juice Shop", "TestRail", "BrowserStack", "Playwright", "Jest", "Pytest", "JUnit",
  "Swagger", "Redis", "Nginx", "Apache", "TCP/IP", "DNS", "HTTP/HTTPS", "SSH", "VPN",
  "REST", "GraphQL", "JSON", "XML", "CSV", "YAML", "OAuth", "JWT", "CI/CD", "OOP",
  "GET", "POST", "PUT", "DELETE", "SELECT", "INSERT", "UPDATE", "JOIN", "WHERE",
  "Spring Boot", "Flask", "FastAPI", "React / Next.js", "HTML / CSS / JS", "HTML, CSS, JavaScript",
  "Prometheus", "Grafana", "Ansible", "SonarQube", "Trello", "Notion", "Slack", "Google Sheets",
  "Google Analytics", "Adobe XD", "Canva", "Miro", "Whimsical", "Draw.io", "Lucidchart",
  "Kali Linux", "Metasploit", "Splunk", "Snort", "Suricata", "PuTTY", "VirtualBox", "VMware",
  "Packet Tracer", "NetFlow", "BGP", "OSPF", "VLAN", "NAT", "DHCP", "TLS", "SSL", "RBAC",
  "CRUD", "MVC", "TDD", "BDD", "SOLID", "DRY", "DOM", "CLI", "IDE", "SDK", "RAM", "CPU"
]);

function shouldSkip(s) {
  const t = String(s || "").trim();
  if (!t || t.length <= 1) return true;
  if (SKIP_TERMS.has(t)) return true;
  if (/^<[^>]+>$/.test(t)) return true;
  if (/^https?:\/\//i.test(t)) return true;
  if (/^[a-z0-9\-]+\.(sh|com|org|io|dev|net)$/i.test(t)) return true;
  if (!/[A-Za-z]/.test(t)) return true;
  if (/^[0-9\s%·+\-/:.,()h]+$/i.test(t)) return true;
  return false;
}

// Match dynamic pattern strings that i18n.js handles via regex PATTERNS (still okay if translated, skip only pure "30 h" etc.)
const REDUNDANT_PAREN_RE = /\s*\((?:Roadmap|Development|Full Stack|Knowledge Check|Soft skills|Quality|Data|Security|Infrastructure|Design|Front end|Back end|Frontend|Backend|server|database|raw data|Find My Skills|Skill Evaluation|frontend previews|Log out|Delete account|IT Knowledge Check|Full stack developers|Practice|Self-check|Reflection|Overview|Summary|Optional|Recommended|Required|Priority|Basic|Intermediate|Advanced|Purpose|Scenario|Steps|Tools|Materials|Notes|Tips)\)/gi;

function cleanText(text) {
  return String(text || "")
    .replace(REDUNDANT_PAREN_RE, "")
    .replace(/\u200B/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function isGoodTranslation(targetLang, src, dst) {
  if (!dst) return false;
  if (tr.hasUnexpectedScript(targetLang, dst)) return false;
  const targetScriptRe = targetLang === "ta" ? /[\u0B80-\u0BFF]/ : /[\u0D80-\u0DFF]/;
  if (src.split(/\s+/).length >= 3 && !targetScriptRe.test(dst)) return false;
  return true;
}

async function translateChunk(batch) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        system_instruction: SYS_INSTRUCTION,
        input: JSON.stringify(batch),
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: { type: "array", items: { type: "string" } }
        },
        store: false
      });
      const out = interaction && interaction.output_text;
      if (!out) throw new Error("Empty response");
      return tr.parseTranslationArray(out, batch.length);
    } catch (err) {
      if (attempt === 2) throw err;
      await new Promise(r => setTimeout(r, 700 * (attempt + 1)));
    }
  }
}

const out = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
const todo = list.filter(s => !out[s] && !shouldSkip(s));
const batches = [];
for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));

console.log(`${lang}: todo=${todo.length} batches=${batches.length} existing=${Object.keys(out).length}`);

const rejected = [];
let idx = 0;
let saveQueue = Promise.resolve();

function persist() {
  saveQueue = saveQueue.then(() => {
    fs.writeFileSync(file, JSON.stringify(out));
  });
  return saveQueue;
}

async function worker() {
  while (idx < batches.length) {
    const i = idx++;
    const batch = batches[i];
    try {
      const res = await translateChunk(batch);
      let added = 0;
      batch.forEach((src, j) => {
        const dst = cleanText(res[j]);
        if (isGoodTranslation(lang, src, dst)) {
          if (dst !== src) {
            out[src] = dst;
            added++;
          }
        } else {
          rejected.push(src);
        }
      });
      await persist();
      console.log(`${lang} b${i + 1}/${batches.length} +${added} (total=${Object.keys(out).length})`);
    } catch (err) {
      console.error(`${lang} b${i + 1}/${batches.length} FAIL: ${err.message}`);
      rejected.push(...batch);
    }
  }
}

(async () => {
  const t0 = Date.now();
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  if (rejected.length > 0) {
    console.log(`${lang} retrying ${rejected.length} rejected items...`);
    const uniqueRej = [...new Set(rejected)].filter(s => !out[s]);
    const retryBatches = [];
    for (let i = 0; i < uniqueRej.length; i += 10) retryBatches.push(uniqueRej.slice(i, i + 10));
    let stillBad = 0;
    for (const rb of retryBatches) {
      try {
        const res = await translateChunk(rb);
        rb.forEach((src, j) => {
          const dst = cleanText(res[j]);
          if (isGoodTranslation(lang, src, dst) && dst !== src) {
            out[src] = dst;
          } else {
            stillBad++;
          }
        });
        await persist();
      } catch (e) {
        stillBad += rb.length;
      }
    }
    console.log(`${lang} retry done; stillBad=${stillBad}`);
  }
  await saveQueue;
  console.log(`${lang} DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s total=${Object.keys(out).length} bytes=${fs.statSync(file).size}`);
})();
