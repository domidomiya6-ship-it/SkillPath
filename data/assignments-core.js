/* SkillPath Stage 2B-1 – assignment rules. Sample, formative self-check only. */
(function (w) {
  const bands = [
    { name: "Beginner", min: 0, max: 39 },
    { name: "Basic", min: 40, max: 64 },
    { name: "Intermediate", min: 65, max: 84 },
    { name: "Advanced", min: 85, max: 100 }
  ];
  function evaluate(values) {
    const valid = values.map(Number).filter(v => Number.isFinite(v) && v >= 0 && v <= 2);
    if (!valid.length) return null;
    const pct = Math.round(valid.reduce((a, b) => a + b, 0) / (valid.length * 2) * 100);
    return { pct, level: bands.find(b => pct >= b.min && pct <= b.max).name, completed: valid.length, total: values.length };
  }
  w.SkillPathAssignmentsCore = {
    storageKey: "skillpath-assignments-stage2b1-v1",
    bands,
    evaluate,
    ratingLabels: ["Not yet demonstrated", "Partly demonstrated", "Clearly demonstrated"],
    explanation: "These are provisional sample self-check bands for learning reflection. They are not professional assessments, validated skill scores, recruitment results or automatic grades. A student compares their own evidence with each criterion."
  };
})(window);
