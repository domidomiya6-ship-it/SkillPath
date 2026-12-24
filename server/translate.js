// Server-side translation module for SkillPath using @google/genai (Interactions API).
// Translates batches of UI strings into Tamil ("ta") or Sinhala ("si") with an in-memory cache.

const { GoogleGenAI } = require("@google/genai");

const LANG_NAMES = {
  ta: "Tamil (தமிழ்)",
  si: "Sinhala (සිංහල)"
};

const MAX_BATCH_ITEMS = 60;
const MAX_ITEM_LENGTH = 4000;
const MAX_CACHE_ENTRIES = 20000;

const cache = new Map(); // key: `${lang}\0${text}` -> translated string
let cachedClient = null;
let cachedKey = "";

function getClient() {
  const apiKey = String(process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  if (!cachedClient || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } }
    });
  }
  return cachedClient;
}

function cacheKey(lang, text) {
  return `${lang}\0${text}`;
}

function setCached(lang, text, translated) {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    // Evict oldest ~10% entries to keep memory bounded
    const toDrop = Math.floor(MAX_CACHE_ENTRIES * 0.1);
    let dropped = 0;
    for (const k of cache.keys()) {
      cache.delete(k);
      if (++dropped >= toDrop) break;
    }
  }
  cache.set(cacheKey(lang, text), translated);
}

function validateTranslateRequest(body) {
  const targetLang = String((body && body.targetLang) || "").trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(LANG_NAMES, targetLang)) {
    return { error: "Invalid target language. Supported: ta, si." };
  }
  if (!body || !Array.isArray(body.texts)) {
    return { error: "Missing texts array." };
  }
  if (body.texts.length === 0) {
    return { targetLang, texts: [] };
  }
  if (body.texts.length > MAX_BATCH_ITEMS) {
    return { error: `Too many strings in one batch (max ${MAX_BATCH_ITEMS}).` };
  }
  const texts = body.texts.map(item => {
    const s = typeof item === "string" ? item : String(item == null ? "" : item);
    return s.length > MAX_ITEM_LENGTH ? s.slice(0, MAX_ITEM_LENGTH) : s;
  });
  return { targetLang, texts };
}

const UNEXPECTED_SCRIPT_RE = {
  ta: /[^\u0000-\u007F\u0080-\u024F\u0B80-\u0BFF\u2000-\u206F\u2190-\u21FF\u2200-\u22FF\u25A0-\u27BF\uFE00-\uFE0F\uD800-\uDFFF]/,
  si: /[^\u0000-\u007F\u0080-\u024F\u0D80-\u0DFF\u2000-\u206F\u2190-\u21FF\u2200-\u22FF\u25A0-\u27BF\uFE00-\uFE0F\uD800-\uDFFF]/
};

function hasUnexpectedScript(targetLang, text) {
  const rx = UNEXPECTED_SCRIPT_RE[targetLang];
  if (!rx) return false;
  return rx.test(String(text || ""));
}

function buildSystemInstruction(targetLang) {
  const langName = LANG_NAMES[targetLang];
  const scriptName = targetLang === "ta" ? "Tamil" : "Sinhala";
  return [
    `You are a professional localization translator for SkillPath, an IT career guidance web app for university undergraduates in Sri Lanka.`,
    `Translate every string in the provided JSON array into natural, clear, pure ${langName}.`,
    `Rules:`,
    `1. Return ONLY a JSON array of strings with the EXACT same length and order as the input array.`,
    `2. Use ONLY ${scriptName} script (plus true acronyms/brand names and punctuation). NEVER mix in characters from any other script (no Hindi/Devanagari, Bengali, Hebrew, Arabic, Korean, Burmese, etc.).`,
    `3. DO NOT add English words in parentheses after translated words (e.g., never write "(Roadmap)", "(Development)", "(server)", "(database)", "(Knowledge Check)", "(Soft skills)"). Translate ordinary English words completely into ${scriptName}.`,
    `4. Keep ONLY true technical acronyms, code/tool names, and proper brand names where appropriate (e.g., SkillPath, HTML, CSS, JavaScript, SQL, API, Git, GitHub, QA, UI/UX, DevOps, IT, CV, URL, PDF, IEEE, Java, Python, VS Code, Figma, Docker, Linux, MySQL, Node.js, REST, HTTP, JSON, OOP, CI/CD).`,
    `5. Preserve leading/trailing punctuation, arrows (→, ←), symbols (·, ✓, •), numbers, and placeholders intact.`,
    `6. Keep button/nav translations concise so they fit cleanly in UI layouts.`,
    `7. Do not add commentary, notes, markdown fences, or extra items.`
  ].join("\n");
}

function parseTranslationArray(rawText, expectedLength) {
  let text = String(rawText || "").trim();
  if (text.startsWith("```")) {
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed) || parsed.length !== expectedLength) {
    throw new Error(`Expected array of length ${expectedLength}, got ${Array.isArray(parsed) ? parsed.length : typeof parsed}`);
  }
  return parsed.map(v => (typeof v === "string" ? v : String(v == null ? "" : v)));
}

async function callGeminiTranslate(targetLang, missingTexts) {
  const ai = getClient();
  if (!ai) {
    const err = new Error("GEMINI_API_KEY is not configured on the server.");
    err.status = 503;
    throw err;
  }

  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        system_instruction: buildSystemInstruction(targetLang),
        input: JSON.stringify(missingTexts),
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "array",
            items: { type: "string" }
          }
        },
        store: false
      });

      const out = interaction && interaction.output_text;
      if (!out) throw new Error("Empty response from translation model.");
      return parseTranslationArray(out, missingTexts.length);
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await new Promise(r => setTimeout(r, 350));
      }
    }
  }
  throw lastErr;
}

async function translateBatch(targetLang, texts, opts = {}) {
  if (!texts.length) return [];

  const translator = opts.translator || callGeminiTranslate;
  const results = new Array(texts.length);
  const missingMap = new Map(); // unique text -> array of indices in results

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    const trimmed = text.trim();
    if (!trimmed) {
      results[i] = text;
      continue;
    }
    const hit = cache.get(cacheKey(targetLang, trimmed));
    if (hit !== undefined) {
      const lead = text.match(/^\s*/)[0];
      const trail = text.match(/\s*$/)[0];
      results[i] = lead + hit + trail;
      continue;
    }
    if (!missingMap.has(trimmed)) missingMap.set(trimmed, []);
    missingMap.get(trimmed).push({ i, text });
  }

  const missingTexts = Array.from(missingMap.keys());
  if (missingTexts.length > 0) {
    const translated = await translator(targetLang, missingTexts);
    for (let j = 0; j < missingTexts.length; j++) {
      const src = missingTexts[j];
      const rawDst = String(translated[j] == null ? src : translated[j]).trim() || src;
      const corrupted = hasUnexpectedScript(targetLang, rawDst);
      const dst = corrupted ? src : rawDst;
      if (!corrupted) {
        setCached(targetLang, src, dst);
      }
      for (const entry of missingMap.get(src)) {
        const lead = entry.text.match(/^\s*/)[0];
        const trail = entry.text.match(/\s*$/)[0];
        results[entry.i] = lead + dst + trail;
      }
    }
  }

  return results;
}

function clearCache() {
  cache.clear();
}

module.exports = {
  LANG_NAMES,
  MAX_BATCH_ITEMS,
  validateTranslateRequest,
  translateBatch,
  parseTranslationArray,
  hasUnexpectedScript,
  clearCache
};
