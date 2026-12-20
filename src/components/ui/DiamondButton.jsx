import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
} from "react-icons/ai";

export default function DiamondButton({
  label,
  direction = "right",
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`diamond-link diamond-link--${direction}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="diamond-link__icon">
        {direction === "left" ? (
          <AiOutlineArrowLeft />
        ) : (
          <AiOutlineArrowRight />
        )}
      </span>

      <span className="diamond-link__label">
        {label}
      </span>
    </button>
  );
}