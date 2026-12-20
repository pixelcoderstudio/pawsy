import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import type { Article } from "@/data/articles";
import { formatDate } from "@/utils/format";
import { ProductImage, Avatar } from "@/components/ui/ProductImage";

const categoryTone: Record<string, string> = {
  "Dog Care": "bg-butter text-teal",
  "Cat Care": "bg-mint text-teal",
  Nutrition: "bg-coral/15 text-coral-text",
  Grooming: "bg-sand text-teal",
  Training: "bg-teal text-white",
  "Pet Lifestyle": "bg-[#e9e3f4] text-[#5b4a8a]",
};

export function ArticleCard({ article, large }: { article: Article; large?: boolean }) {
  return (
    <Link to={`/journal/${article.slug}`} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <ProductImage src={article.image} alt={article.title} className={large ? "aspect-[16/9]" : "aspect-[16/10]"} imgClassName="transition duration-700 group-hover:scale-105" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-full px-2.5 py-1 font-bold ${categoryTone[article.category] ?? "bg-mint text-teal"}`}>{article.category}</span>
          <span className="inline-flex items-center gap-1 text-ink-soft">
            <Clock size={12} /> {article.readTime} min read
          </span>
        </div>
        <h3 className={`mt-3 font-extrabold leading-snug text-teal group-hover:text-coral-text ${large ? "text-2xl" : "text-lg"}`}>{article.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
        <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-ink-soft">
          <Avatar name={article.author.name} size={28} color="#174E48" />
          <span className="font-semibold text-ink">{article.author.name}</span>
          <span>· {formatDate(article.date)}</span>
        </div>
      </div>
    </Link>
  );
}
