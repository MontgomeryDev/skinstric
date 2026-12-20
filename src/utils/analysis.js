export const CATEGORIES = [
  { id: "race", label: "Race" },
  { id: "age", label: "Age" },
  { id: "gender", label: "Sex" },
];

export function sortScores(category) {
  return Object.entries(category || {})
    .filter(
      ([label, score]) =>
        typeof score === "number" &&
        Number.isFinite(score) &&
        score >= 0 &&
        score <= 1
    )
    .map(([label, score]) => ({
      label,
      score,
    }))
    .sort((a, b) => b.score - a.score);
}

export function formatPercentage(score) {
  return `${(score * 100).toFixed(2)}%`;
}

export function formatLabel(label) {
  return label.replace(/\b\w/g, (letter) =>
    letter.toUpperCase()
  );
}