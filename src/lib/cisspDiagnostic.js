// CISSP diagnostic pre-test scoring and routing (pure, tested).
//
// 62 questions: one per official ISC2 objective (12/6/10/3/6/5/15/5). The report is not a pass/fail: it ranks
// domains and objectives by weakness and routes the learner to the lesson
// that teaches each missed objective, weakest first. An objective counts
// as weak when any question mapped to it was missed; domains are ranked
// by percentage correct, then by domain weight (heavier first).

export const DIAGNOSTIC_QUESTION_COUNT = 62;
// Per-domain counts follow outline objective counts (Domain 4 has 3).
export const DIAGNOSTIC_PER_DOMAIN = { 1: 12, 2: 6, 3: 10, 4: 3, 5: 6, 6: 5, 7: 15, 8: 5 };

/**
 * Score a finished diagnostic.
 * questions: server shape ({ id, domain, objectiveId, lessonId, correct, card, options })
 * answers: { [questionId]: chosenOptionIndex }
 * domains: [{ id, title, weight }]
 * objectiveTitles: { [objectiveId]: title } (from the objective map)
 */
export function scoreDiagnostic(questions, answers, domains, objectiveTitles = {}) {
  const perDomain = {};
  for (const d of domains) {
    perDomain[d.id] = { domain: d.id, title: d.title, weight: d.weight, total: 0, correct: 0, pct: 0 };
  }
  const perObjective = {};
  const missed = [];
  let correct = 0;
  for (const q of questions) {
    const pd = perDomain[q.domain] ?? (perDomain[q.domain] = {
      domain: q.domain, title: `Domain ${q.domain}`, weight: 0, total: 0, correct: 0, pct: 0,
    });
    pd.total += 1;
    const po = perObjective[q.objectiveId] ?? (perObjective[q.objectiveId] = {
      objectiveId: q.objectiveId,
      title: objectiveTitles[q.objectiveId] || q.objectiveId,
      domain: q.domain,
      lessonId: q.lessonId,
      total: 0,
      correct: 0,
      pct: 0,
    });
    po.total += 1;
    if (answers[q.id] === q.correct) {
      correct += 1;
      pd.correct += 1;
      po.correct += 1;
    } else {
      missed.push(q);
    }
  }
  for (const pd of Object.values(perDomain)) {
    pd.pct = pd.total ? Math.round((pd.correct / pd.total) * 100) : 0;
  }
  for (const po of Object.values(perObjective)) {
    po.pct = po.total ? Math.round((po.correct / po.total) * 100) : 0;
  }
  const rankedDomains = Object.values(perDomain)
    .sort((a, b) => a.pct - b.pct || b.weight - a.weight || a.domain - b.domain);
  const weakObjectives = Object.values(perObjective)
    .filter((po) => po.correct < po.total)
    .sort((a, b) => (perDomain[a.domain]?.pct ?? 0) - (perDomain[b.domain]?.pct ?? 0) || a.pct - b.pct || a.domain - b.domain || a.objectiveId.localeCompare(b.objectiveId));
  // One routed lesson per weak objective, de-duplicated in weakest-first
  // order, so the study plan is a short ordered list, not 62 links.
  const studyPlan = [];
  const seenLessons = new Set();
  for (const po of weakObjectives) {
    if (!po.lessonId || seenLessons.has(po.lessonId)) continue;
    seenLessons.add(po.lessonId);
    studyPlan.push({
      lessonId: po.lessonId,
      domain: po.domain,
      objectives: weakObjectives.filter((w) => w.lessonId === po.lessonId).map((w) => w.objectiveId),
    });
  }
  return {
    total: questions.length,
    correct,
    pct: questions.length ? Math.round((correct / questions.length) * 100) : 0,
    perDomain,
    rankedDomains,
    weakObjectives,
    studyPlan,
    missed,
  };
}

/** Objective id -> title map from the server objective map (current outline). */
export function objectiveTitlesFromMap(objectiveMap) {
  const titles = {};
  for (const d of objectiveMap?.domains || []) {
    for (const o of d.objectives || []) titles[o.id] = o.title;
  }
  return titles;
}
