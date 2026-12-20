import { Link, useSearchParams } from "react-router-dom";
import { articleCategories, articles } from "@/data/articles";
import { container } from "@/components/ui/Primitives";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { ProductImage } from "@/components/ui/ProductImage";
import { Avatar } from "@/components/ui/ProductImage";
import { Clock } from "lucide-react";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/format";
import { misc } from "@/data/images";

export default function JournalPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const list = articles.filter((a) => (!category || a.category === category) && a.slug !== featured.slug);
  const catCount = (c: string) => articles.filter((a) => a.category === c).length;

  return (
    <div>
      <section className="paw-pattern bg-mint/40">
        <div className={container + " grid items-center gap-8 py-14 lg:grid-cols-[1fr_1fr] lg:py-20"}>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">The Pet Care Journal</span>
            <h1 className="mt-3 text-4xl font-black text-teal sm:text-5xl lg:text-6xl">Advice worth reading, from people who live with pets</h1>
            <p className="mt-4 max-w-lg text-lg text-ink-soft">Vet-reviewed guides on nutrition, training, grooming and the small joys of life with animals.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["", ...articleCategories].map((c) => (
                <button key={c} onClick={() => setParams(c ? { category: c } : {})} className={cn("cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition", (category ?? "") === c ? "bg-teal text-white" : "bg-white text-ink shadow-card hover:bg-butter")}>
                  {c || "All articles"} <span className="ml-1 text-xs opacity-60">{c ? catCount(c) : articles.length}</span>
                </button>
              ))}
            </div>
          </div>
          <Link to={`/journal/${featured.slug}`} className="group relative block overflow-hidden rounded-[32px] shadow-lift">
            <ProductImage src={featured.image} alt={featured.title} className="aspect-[4/3] w-full" imgClassName="transition duration-700 group-hover:scale-105" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/90 via-teal-deep/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <span className="rounded-full bg-butter px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal">Featured · {featured.category}</span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{featured.title}</h2>
              <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
                <Avatar name={featured.author.name} size={26} color="#FF806B" /> {featured.author.name} · <Clock size={13} /> {featured.readTime} min read
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className={container + " py-14"}>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-teal">{category ? `${category} articles` : "Latest articles"}</h2>
            <p className="mt-1 text-ink-soft">{list.length} {list.length === 1 ? "article" : "articles"}</p>
          </div>
          <img src={misc.catInBag} alt="" className="hidden h-20 w-28 rounded-2xl object-cover lg:block" loading="lazy" />
        </div>
        {list.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line bg-white p-12 text-center">
            <p className="text-lg font-bold text-teal">No articles in this category yet</p>
            <button onClick={() => setParams({})} className="mt-3 cursor-pointer text-sm font-bold text-coral-text underline">View all articles</button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        )}
        <p className="mt-8 text-xs text-ink-soft">Latest update: {formatDate(articles[0].date)} · New articles every Tuesday</p>
      </section>
    </div>
  );
}
