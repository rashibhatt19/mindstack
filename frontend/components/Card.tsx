import Link from "next/link";

type CardProps = { category: string; title: string; description: string; readTime: string; tone: "peach" | "lavender" | "sage" };

export default function Card({ category, title, description, readTime, tone }: CardProps) {
  return (
    <Link className={`idea-card ${tone}`} href="/dashboard">
      <div className="card-top"><span className="card-category">{category}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
      <h3>{title}</h3><p>{description}</p>
      <div className="card-bottom"><span className="card-icon" aria-hidden="true">{tone === "peach" ? "◒" : tone === "lavender" ? "✳" : "⌁"}</span><span>{readTime}</span><span className="card-read">Explore <span aria-hidden="true">→</span></span></div>
    </Link>
  );
}
