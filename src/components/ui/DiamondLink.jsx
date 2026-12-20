import Link from "next/link";
import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
} from "react-icons/ai";

export default function DiamondLink({
  href,
  label,
  direction = "right",
}) {
  return (
    <Link
      href={href}
      className={`diamond-link diamond-link--${direction}`}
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
    </Link>
  );
}