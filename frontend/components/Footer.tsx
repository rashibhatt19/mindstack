import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer"><div className="footer-main wrap"><Link className="brand footer-brand" href="/"><span className="brand-mark">m.</span><span>mindstack</span></Link><p>A little space to think<br />a little bigger.</p><div className="footer-links"><Link href="/about">Our story</Link><Link href="/dashboard">Explore</Link><Link href="/login">Sign in</Link></div><span className="footer-spark" aria-hidden="true">✳</span></div><div className="footer-bottom wrap"><span>© 2026 MindStack</span><span>Made for the in-between moments.</span></div></footer>
  );
}
