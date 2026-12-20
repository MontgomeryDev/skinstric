import { formatPercentage } from "@/utils/analysis";

export default function ConfidenceRing({ score }) {
  return (
    <div
      className="confidence-ring"
      style={{
        "--confidence": `${score * 100}%`,
      }}
      role="img"
      aria-label={`Simulated confidence: ${formatPercentage(score)}`}
    >
      <div className="confidence-ring__inner">
        <span>{formatPercentage(score)}</span>
      </div>
    </div>
  );
}