import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const ideas = [
  { category: "LEARN SOMETHING", title: "The art of paying attention", description: "Small practices for noticing more, remembering better, and being where your feet are.", readTime: "6 min read", tone: "peach" as const },
  { category: "FOLLOW A THREAD", title: "What connects everything?", description: "A field guide to finding the surprising links between the things you already love.", readTime: "8 min read", tone: "lavender" as const },
  { category: "MAKE A THING", title: "Start before you’re ready", description: "A gentle nudge for getting your half-formed ideas out of your head and into the world.", readTime: "4 min read", tone: "sage" as const },
];

export default function Home() {
  return <><Navbar /><main><div className="wrap"><Hero /><section className="discover" aria-labelledby="discover-title"><div className="section-heading"><div><span className="eyebrow section-eyebrow">A GOOD PLACE TO BEGIN</span><h2 id="discover-title">Follow what <em>pulls you in.</em></h2></div><p>Curated sparks for your next curious afternoon.</p></div><div className="card-grid">{ideas.map((idea) => <Card key={idea.title} {...idea} />)}</div></section><section className="closing-note"><span className="closing-mark">✳</span><p>“The mind is not a vessel to be filled,<br />but a fire to be kindled.”</p><span>— Plutarch</span></section></div></main><Footer /></>;
}
