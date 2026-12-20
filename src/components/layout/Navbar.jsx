import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__left">
        <Link href="/" className="navbar__logo">
          SKINSTRIC
        </Link>

        <span className="navbar__section">[ INTRO ]</span>
      </div>
    </header>
  );
}