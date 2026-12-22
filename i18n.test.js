const test = require("node:test");
const assert = require("node:assert/strict");
const i18n = require("./i18n");

test("supports English, Tamil, and Sinhala with safe fallback", () => {
  const codes = i18n.LANGUAGES.map(l => l.code);
  assert.deepEqual(codes, ["en", "ta", "si"]);
  assert.equal(i18n.normalizeLang("ta"), "ta");
  assert.equal(i18n.normalizeLang("SI"), "si");
  assert.equal(i18n.normalizeLang("fr"), "en");
  assert.equal(i18n.normalizeLang(null), "en");
});

test("every dictionary entry provides non-empty Tamil and Sinhala translations", () => {
  const entries = Object.entries(i18n.DICT);
  assert.ok(entries.length >= 100);
  for (const [en, pair] of entries) {
    assert.ok(Array.isArray(pair) && pair.length === 2, `Invalid pair for: ${en}`);
    assert.ok(typeof pair[0] === "string" && pair[0].trim().length > 0, `Missing Tamil for: ${en}`);
    assert.ok(typeof pair[1] === "string" && pair[1].trim().length > 0, `Missing Sinhala for: ${en}`);
  }
});

test("translates exact phrases and preserves surrounding whitespace", () => {
  assert.equal(i18n.translateText("  Dashboard  ", "ta"), "  கட்டுப்பாட்டு பலகை  ");
  assert.equal(i18n.translateText("  Dashboard  ", "si"), "  උපකරණ පුවරුව  ");
  assert.equal(i18n.translateText("  Dashboard  ", "en"), "  Dashboard  ");
});

test("translates dynamic numeric and roadmap patterns in Tamil and Sinhala", () => {
  assert.equal(i18n.translateText("0 of 5", "ta"), "5 இல் 0");
  assert.equal(i18n.translateText("0 of 5", "si"), "5 න් 0");
  assert.equal(i18n.translateText("0 of 40 topics learned (0%)", "ta"), "40 இல் 0 தலைப்புகள் கற்கப்பட்டன (0%)");
  assert.equal(i18n.translateText("0 of 40 topics learned (0%)", "si"), "මාතෘකා 40 න් 0 ක් ඉගෙන ගෙන ඇත (0%)");
  assert.equal(i18n.translateText("STEP 2 OF 4 · WHAT TO DO NEXT", "ta"), "கட்டம் 2 / 4 · அடுத்து செய்ய வேண்டியது");
  assert.equal(i18n.translateText("STEP 2 OF 4 · WHAT TO DO NEXT", "si"), "පියවර 2 / 4 · ඊළඟට කළ යුතු දේ");
  assert.match(i18n.translateText("Your roadmap to becoming a Software Developer", "ta"), /மென்பொருள் உருவாக்குநர்/);
  assert.match(i18n.translateText("Your roadmap to becoming a Software Developer", "si"), /මෘදුකාංග සංවර්ධක/);
});

test("leaves unknown text unchanged", () => {
  assert.equal(i18n.translateText("Nimal Silva", "ta"), "Nimal Silva");
  assert.equal(i18n.translateText("2022ICTS099", "si"), "2022ICTS099");
});
