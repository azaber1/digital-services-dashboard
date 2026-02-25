// Simple rules-based "AI" scoring engine.
// In a real SSA system, this could call out to an ML model, SageMaker endpoint,
// or an internal AI service. The interface here makes it easy to swap out later.

export function scoreCase(claim) {
  let score = 0;

  // Longer wait times get higher priority
  const submittedDate = new Date(claim.submittedAt);
  const daysOpen = (Date.now() - submittedDate.getTime()) / (1000 * 60 * 60 * 24);
  if (daysOpen > 30) score += 0.3;
  else if (daysOpen > 14) score += 0.2;
  else if (daysOpen > 7) score += 0.1;

  // Benefit types with higher impact
  if (claim.benefitType === 'Disability') score += 0.3;
  if (claim.benefitType === 'Survivor') score += 0.2;

  // Manual flags
  if (Array.isArray(claim.flags)) {
    if (claim.flags.includes('High impact')) score += 0.2;
    if (claim.flags.includes('Vulnerable claimant')) score += 0.2;
  }

  return Math.min(1, Number(score.toFixed(2)));
}

export function prioritizeCases(cases) {
  return cases
    .map((c) => ({
      ...c,
      priorityScore: c.priorityScore ?? scoreCase(c)
    }))
    .sort((a, b) => b.priorityScore - a.priorityScore);
}

