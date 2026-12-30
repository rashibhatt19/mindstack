import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar wrap" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="MindStack home"><span className="brand-mark">m.</span><span>mindstack</span></Link>
        <div className="nav-links">
          <Link href="/about">About</Link>
          <Link href="/dashboard">Explore</Link>
        </div>
        <Link className="nav-cta" href="/login">Get started <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
