/* ==========================================================================
   Transparent Frontend-Only Decision Insight Engine
   Evaluates selected options against user priorities using sample scores
   and presents clear, non-guaranteed explanatory guidance.
   ========================================================================== */

const PRIORITY_PHRASES = {
  budget: 'lower estimated cost and stronger value per rupee',
  quality: 'higher overall quality and polish indicators',
  performance: 'stronger performance and capability profile',
  placement: 'stronger placement and career-outcome track record',
  salary: 'more competitive compensation indicators',
  features: 'broader feature coverage and included perks',
  convenience: 'better day-to-day ease, balance, or flexibility',
};

export function evaluateDecisionInsights(items, selectedPriorities, category) {
  if (!items || items.length < 2) {
    return null;
  }

  const activePriorities =
    selectedPriorities && selectedPriorities.length > 0
      ? selectedPriorities
      : category.priorities.slice(0, 2).map((p) => p.id);

  const ranked = items
    .map((item) => {
      const scores = item.scores || {};
      let total = 0;
      const breakdown = activePriorities.map((pid) => {
        const value = typeof scores[pid] === 'number' ? scores[pid] : 75;
        total += value;
        const meta = category.priorities.find((p) => p.id === pid);
        return { id: pid, label: meta ? meta.label : pid, value };
      });
      const average = Math.round(total / activePriorities.length);
      return {
        item,
        average,
        breakdown,
      };
    })
    .sort((a, b) => b.average - a.average);

  const leader = ranked[0];
  const runnerUp = ranked[1];
  const gap = leader.average - runnerUp.average;

  const strongestPriority = [...leader.breakdown].sort((a, b) => b.value - a.value)[0];
  const weakestPriority = [...leader.breakdown].sort((a, b) => a.value - b.value)[0];

  const priorityNames = activePriorities
    .map((pid) => category.priorities.find((p) => p.id === pid)?.label || pid)
    .join(', ');

  let toneSummary;
  if (gap <= 2) {
    toneSummary = `This is a very close match based on your priorities (${priorityNames}). ${leader.item.name} edges slightly ahead of ${runnerUp.item.name}, so reviewing qualitative notes and personal fit is especially worthwhile.`;
  } else {
    const phrase = PRIORITY_PHRASES[strongestPriority.id] || 'stronger alignment with your criteria';
    toneSummary = `Based on the sample data and your focus on ${priorityNames}, ${leader.item.name} appears well-suited because it stands out for ${phrase}.`;
  }

  const tradeoffNote =
    weakestPriority && runnerUp.breakdown.find((b) => b.id === weakestPriority.id)?.value > weakestPriority.value
      ? `Trade-off to note: ${runnerUp.item.name} may appeal more if ${weakestPriority.label.toLowerCase()} becomes your deciding factor.`
      : `${runnerUp.item.name} remains a credible alternative worth keeping in view if specific non-scored preferences matter most to you.`;

  return {
    leader,
    runnerUp,
    ranked,
    gap,
    priorityNames,
    toneSummary,
    tradeoffNote,
    strongestPriority,
  };
}
