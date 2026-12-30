import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-dot" /> YOUR IDEAS, IN GOOD COMPANY</span>
        <h1>Make room for<br />what <em>matters.</em></h1>
        <p>A quieter corner of the internet to collect what you learn, follow your curiosity, and turn good ideas into something real.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/login">Start your stack <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/about">A little more about us <span aria-hidden="true">→</span></Link></div>
        <div className="hero-note"><span className="avatar-stack"><i>J</i><i>M</i><i>A</i></span><span>For curious minds, everywhere.</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of ideas coming together">
        <div className="art-glow" /><div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="art-card art-card-back"><span className="art-card-label">FIELD NOTE 04</span><span className="art-squiggle">∿ ∿ ∿</span></div>
        <div className="art-card art-card-front"><span className="art-card-label">A THOUGHT TO KEEP</span><span className="art-quote">“Stay curious.<br />Connect the dots.”</span><span className="art-card-foot"><span className="mini-spark">✳</span> saved just now</span></div>
        <span className="art-sticker sticker-sun">✳</span><span className="art-sticker sticker-star">✦</span><span className="art-sticker sticker-dot">✺</span>
      </div>
    </section>
  );
}
