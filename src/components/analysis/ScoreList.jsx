import {
  formatLabel,
  formatPercentage,
} from "@/utils/analysis";

export default function ScoreList({
  category,
  scores,
  selectedLabel,
  onSelect,
}) {
  return (
    <div className="score-list">
      <div className="score-list__heading">
        <span>{category.toUpperCase()}</span>
        <span>CONFIDENCE</span>
      </div>

      {scores.map((item) => (
        <button
          type="button"
          key={item.label}
          className={`score-list__item ${
            selectedLabel === item.label
              ? "score-list__item--active"
              : ""
          }`}
          onClick={() => onSelect(item.label)}
          aria-pressed={
            selectedLabel === item.label
          }
        >
          <span>
            {formatLabel(item.label)}
          </span>

          <span>
            {formatPercentage(item.score)}
          </span>
        </button>
      ))}
    </div>
  );
}