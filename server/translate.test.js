const test = require("node:test");
const assert = require("node:assert/strict");
const tr = require("./translate");
const i18n = require("../i18n");

test("validateTranslateRequest checks targetLang, array type, and batch limits", () => {
  assert.ok(tr.validateTranslateRequest({ targetLang: "fr", texts: ["hi"] }).error);
  assert.ok(tr.validateTranslateRequest({ targetLang: "ta", texts: "hi" }).error);
  const tooMany = Array.from({ length: tr.MAX_BATCH_ITEMS + 1 }, (_, i) => `item ${i}`);
  assert.ok(tr.validateTranslateRequest({ targetLang: "si", texts: tooMany }).error);
  const ok = tr.validateTranslateRequest({ targetLang: "ta", texts: ["Hello", "World"] });
  assert.equal(ok.error, undefined);
  assert.equal(ok.targetLang, "ta");
  assert.deepEqual(ok.texts, ["Hello", "World"]);
});

test("parseTranslationArray parses plain and fenced JSON arrays and rejects length mismatches", () => {
  assert.deepEqual(tr.parseTranslationArray('["வணக்கம்","உலகம்"]', 2), ["வணக்கம்", "உலகம்"]);
  assert.deepEqual(tr.parseTranslationArray('```json\n["හෙලෝ"]\n```', 1), ["හෙලෝ"]);
  assert.throws(() => tr.parseTranslationArray('["only-one"]', 2));
});

test("translateBatch deduplicates inputs, preserves whitespace, and caches results", async () => {
  tr.clearCache();
  let calls = 0;
  const mockTranslator = async (lang, texts) => {
    calls++;
    assert.equal(lang, "ta");
    return texts.map(t => `[ta:${t}]`);
  };

  const first = await tr.translateBatch("ta", ["  Learn SQL  ", "Learn SQL", ""], { translator: mockTranslator });
  assert.equal(calls, 1);
  assert.deepEqual(first, ["  [ta:Learn SQL]  ", "[ta:Learn SQL]", ""]);

  const second = await tr.translateBatch("ta", ["Learn SQL"], { translator: mockTranslator });
  assert.equal(calls, 1); // served from cache
  assert.deepEqual(second, ["[ta:Learn SQL]"]);
});

test("needsRemoteTranslation skips non-translatable tokens and dict entries, flags untranslated English", () => {
  assert.equal(i18n.needsRemoteTranslation("Dashboard", "ta"), false);
  assert.equal(i18n.needsRemoteTranslation("SkillPath", "si"), false);
  assert.equal(i18n.needsRemoteTranslation("2022ICTS055", "ta"), false);
  assert.equal(i18n.needsRemoteTranslation("nimal@vau.ac.lk", "si"), false);
  assert.equal(i18n.needsRemoteTranslation("வணக்கம்", "ta"), false);
  assert.equal(i18n.needsRemoteTranslation("A friendly question-and-answer check of IT basics.", "ta"), true);
  assert.equal(i18n.needsRemoteTranslation("A friendly question-and-answer check of IT basics.", "en"), false);
});

test("hasUnexpectedScript rejects stray foreign scripts and translateBatch avoids caching them", async () => {
  tr.clearCache();
  assert.equal(tr.hasUnexpectedScript("ta", "வடிவமைப்பு (Design)"), false);
  assert.equal(tr.hasUnexpectedScript("si", "ප්‍රමුඛතාවය (Priority)"), false);
  assert.equal(tr.hasUnexpectedScript("ta", "עיצוב (Design)"), true);
  assert.equal(tr.hasUnexpectedScript("si", "प्राथमिकता"), true);
  assert.equal(tr.hasUnexpectedScript("si", "IT කැර리어 ගවේෂණය"), true);

  let calls = 0;
  const badOnce = async () => {
    calls++;
    return calls === 1 ? ["עיצוב"] : ["வடிவமைப்பு"];
  };
  const first = await tr.translateBatch("ta", ["Design"], { translator: badOnce });
  assert.deepEqual(first, ["Design"]); // fell back to source, not corrupted text
  const second = await tr.translateBatch("ta", ["Design"], { translator: badOnce });
  assert.deepEqual(second, ["வடிவமைப்பு"]); // retried because corrupted result was not cached
  assert.equal(calls, 2);
});

test("buildBatches splits large lists cleanly", () => {
  const items = Array.from({ length: 80 }, (_, i) => `Sentence number ${i}`);
  const batches = i18n.buildBatches(items);
  assert.ok(batches.length >= 2);
  assert.equal(batches.reduce((n, b) => n + b.length, 0), 80);
});
