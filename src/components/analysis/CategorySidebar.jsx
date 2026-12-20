import {
  CATEGORIES,
  formatLabel,
  sortScores,
} from "@/utils/analysis";

export default function CategorySidebar({
  results,
  activeCategory,
  selectedValues,
  onCategoryChange,
}) {
  return (
    <aside
      className="demographics__sidebar"
      aria-label="Demographic categories"
    >
      {CATEGORIES.map((category) => {
        const highest = sortScores(
          results[category.id]
        )[0];

        const selected =
          selectedValues[category.id] ||
          highest?.label ||
          "";

        return (
          <button
            type="button"
            key={category.id}
            className={`demographics__category ${
              activeCategory === category.id
                ? "demographics__category--active"
                : ""
            }`}
            onClick={() =>
              onCategoryChange(category.id)
            }
            aria-pressed={
              activeCategory === category.id
            }
          >
            <span>
              {formatLabel(selected)}
            </span>

            <strong>{category.label.toUpperCase()}</strong>
          </button>
        );
      })}
    </aside>
  );
}