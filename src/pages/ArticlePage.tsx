import { Link, useParams } from "react-router-dom";
import { Clock, Share2, ArrowLeft, ArrowRight, Bookmark } from "lucide-react";
import { useState } from "react";
import { articleBySlug, relatedArticles } from "@/data/articles";
import { container } from "@/components/ui/Primitives";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { ProductImage, Avatar } from "@/components/ui/ProductImage";
import { NotFoundPage } from "./NotFoundPage";
import { formatDate } from "@/utils/format";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";

const shopLinks: Record<string, string> = {
  "Dog Care": "/shop?category=dogs",
  "Cat Care": "/shop?category=cats",
  Nutrition: "/shop?category=food-treats",
  Grooming: "/shop?category=grooming",
  Training: "/shop?category=toys-play",
  "Pet Lifestyle": "/shop?category=beds-furniture",
};

export default function ArticlePage() {
  const { slug } = useParams();
  const article = articleBySlug(slug ?? "");
  const { toast } = useStore();
  const [saved, setSaved] = useState(false);
  if (!article) return <NotFoundPage />;
  const related = relatedArticles(article, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("Link copied to clipboard");
    } catch {
      toast("Copy the address from your browser's address bar", "info");
    }
  };

  return (
    <article className={container + " py-8 lg:py-12"}>
      <Link to="/journal" className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft hover:text-teal">
        <ArrowLeft size={14} /> Back to journal
      </Link>
      <header className="mx-auto mt-6 max-w-3xl text-center">
        <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal">{article.category}</span>
        <h1 className="mt-4 text-3xl font-black leading-tight text-teal sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-lg text-ink-soft">{article.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-ink-soft">
          <span className="flex items-center gap-2">
            <Avatar name={article.author.name} size={36} color="#174E48" />
            <span className="text-left">
              <strong className="block text-ink">{article.author.name}</strong>
              {article.author.role}
            </span>
          </span>
          <span>·</span>
          <span>{formatDate(article.date)}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1"><Clock size={14} /> {article.readTime} min read</span>
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[32px] shadow-lift">
        <ProductImage src={article.image} alt={article.title} className="aspect-[16/8] w-full" priority />
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[1fr_220px]">
        <div className="max-w-2xl">
          {article.content.map((b, i) => {
            if (b.type === "h2") return <h2 key={i} id={`h-${article.content.slice(0, i).filter((x) => x.type === "h2").length}`} className="mt-10 text-2xl font-extrabold text-teal sm:text-3xl">{b.text}</h2>;
            if (b.type === "ul") return (
              <ul key={i} className="mt-5 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-[16px] leading-relaxed text-ink">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-coral" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
            if (b.type === "quote") return (
              <blockquote key={i} className="mt-8 rounded-3xl bg-butter/60 p-6 font-display text-xl font-bold leading-snug text-teal">“{b.text}”</blockquote>
            );
            return <p key={i} className="mt-5 text-[17px] leading-relaxed text-ink">{b.text}</p>;
          })}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex items-center gap-3">
              <Avatar name={article.author.name} size={44} color="#FF806B" />
              <div>
                <p className="text-sm font-bold text-ink">Written by {article.author.name}</p>
                <p className="text-xs text-ink-soft">{article.author.role} · The Pawsy editorial team</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" icon={<Share2 size={14} />} onClick={share}>Share</Button>
              <Button variant="ghost" size="sm" icon={<Bookmark size={14} />} onClick={() => { setSaved(!saved); toast(saved ? "Removed from your reading list" : "Saved to your reading list"); }}>{saved ? "Saved" : "Save"}</Button>
            </div>
          </div>
        </div>
        <aside className="lg:sticky lg:top-[140px] lg:self-start">
          <div className="rounded-3xl bg-mint/60 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">Shop this topic</p>
            <p className="mt-2 text-sm text-ink-soft">Everything you need to put this advice into practice, curated by our vets.</p>
            <Link to={shopLinks[article.category] ?? "/shop"} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-sm font-bold text-white hover:bg-teal-dark">
              Shop {article.category.toLowerCase()} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">In this article</p>
            <ul className="mt-3 space-y-2 text-sm">
              {article.content.filter((b) => b.type === "h2").map((b, i) => (
                <li key={i}>
                  <a href={`#h-${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(`h-${i}`)?.scrollIntoView({ behavior: "smooth" }); }} className="text-ink-soft hover:text-teal">{b.type === "h2" ? b.text : ""}</a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-2xl font-extrabold text-teal">Related articles</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </article>
  );
}
