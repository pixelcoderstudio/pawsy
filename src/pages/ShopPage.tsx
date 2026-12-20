import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, LayoutGrid, List, X, Search, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { products } from "@/data/products";
import { categoryBySlug, categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { container } from "@/components/ui/Primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Overlay";
import { Select } from "@/components/ui/Forms";
import { cn } from "@/utils/cn";

const petMap: Record<string, string> = { dogs: "dog", cats: "cat", "small-pets": "small-pet", birds: "bird" };
const pricePresets = [
  { label: "Under $15", min: "", max: "15" },
  { label: "$15 – $35", min: "15", max: "35" },
  { label: "$35 – $75", min: "35", max: "75" },
  { label: "$75 +", min: "75", max: "" },
];
const allTags = ["Bestseller", "New", "Sale", "Vet Approved", "Eco", "Staff Pick"];
const PER_PAGE = 12;

type Params = ReturnType<typeof useSearchParams>[0];

function FilterPanel({ params, update }: { params: Params; update: (p: Record<string, string | null>) => void }) {
  const category = params.get("category") ?? "";
  const pet = params.get("pet") ?? "";
  const min = params.get("min") ?? "";
  const max = params.get("max") ?? "";
  const rating = params.get("rating") ?? "";
  const tag = params.get("tag") ?? "";
  const Check = ({ active }: { active: boolean }) => (
    <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition", active ? "border-teal bg-teal text-white" : "border-line bg-white")} aria-hidden="true">
      {active && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><path d="M20 6 9 17l-5-5" /></svg>}
    </span>
  );
  return (
    <div className="space-y-7">
      <div>
        <h4 className="mb-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-teal">Category</h4>
        <ul className="space-y-1">
          <li>
            <button onClick={() => update({ category: null })} className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[15px] transition hover:bg-mint/60">
              <Check active={!category} /> All products <span className="ml-auto text-xs text-ink-soft">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button onClick={() => update({ category: category === c.slug ? null : c.slug })} className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[15px] transition hover:bg-mint/60">
                <Check active={category === c.slug} /> {c.name} <span className="ml-auto text-xs text-ink-soft">{c.productCount}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-teal">Pet type</h4>
        <div className="flex flex-wrap gap-2">
          {[
            ["dog", "Dogs"],
            ["cat", "Cats"],
            ["small-pet", "Small Pets"],
            ["bird", "Birds"],
          ].map(([v, l]) => (
            <button key={v} onClick={() => update({ pet: pet === v ? null : v })} className={cn("cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", pet === v ? "border-teal bg-teal text-white" : "border-line bg-white text-ink hover:border-teal hover:text-teal")}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-teal">Price</h4>
        <div className="grid grid-cols-2 gap-2">
          {pricePresets.map((p) => {
            const active = min === p.min && max === p.max;
            return (
              <button key={p.label} onClick={() => update(active ? { min: null, max: null } : { min: p.min, max: p.max })} className={cn("cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold transition", active ? "border-teal bg-mint text-teal" : "border-line bg-white text-ink hover:border-teal")}>
                {p.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <input type="number" placeholder="Min" value={min} onChange={(e) => update({ min: e.target.value || null })} className="h-10 w-full rounded-xl border border-line px-3 focus:border-teal focus:outline-none" min={0} />
          <span className="text-ink-soft">–</span>
          <input type="number" placeholder="Max" value={max} onChange={(e) => update({ max: e.target.value || null })} className="h-10 w-full rounded-xl border border-line px-3 focus:border-teal focus:outline-none" min={0} />
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-teal">Rating</h4>
        <ul className="space-y-1">
          {[["4.5", "4.5 & up"], ["4", "4.0 & up"], ["3", "3.0 & up"]].map(([v, l]) => (
            <li key={v}>
              <button onClick={() => update({ rating: rating === v ? null : v })} className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px] transition hover:bg-mint/60">
                <Check active={rating === v} /> {l}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-teal">Labels</h4>
        <div className="flex flex-wrap gap-2">
          {allTags.map((t) => (
            <button key={t} onClick={() => update({ tag: tag === t ? null : t })} className={cn("cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", tag === t ? "border-teal bg-teal text-white" : "border-line bg-white text-ink hover:border-teal hover:text-teal")}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { wishlist } = useStore();

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v === null || v === "" ? next.delete(k) : next.set(k, v)));
    if (!("page" in patch)) next.delete("page");
    setParams(next);
  };
  const clearAll = () => setParams(new URLSearchParams());

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(t);
  }, [params]);

  const category = params.get("category");
  const cat = categoryBySlug(category);
  const pet = params.get("pet");
  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? "popular";
  const min = params.get("min");
  const max = params.get("max");
  const rating = params.get("rating");
  const tag = params.get("tag");
  const page = Math.max(1, parseInt(params.get("page") ?? "1", 10) || 1);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (cat) {
        if (petMap[cat.slug]) {
          if (!p.petType.includes(petMap[cat.slug] as never)) return false;
        } else if (p.category !== cat.slug) return false;
      }
      if (pet && !p.petType.includes(pet as never)) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.tagline} ${p.category} ${p.features.join(" ")}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      if (min && p.price < +min) return false;
      if (max && p.price > +max) return false;
      if (rating && p.rating < +rating) return false;
      if (tag && !p.tags.includes(tag as never)) return false;
      return true;
    });
    switch (sort) {
      case "newest":
        list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [cat, pet, q, sort, min, max, rating, tag]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const activeFilters = [category && { k: "category", label: cat?.name ?? category }, pet && { k: "pet", label: `Pet: ${pet}` }, q && { k: "q", label: `“${q}”` }, (min || max) && { k: "price", label: `${min ? `$${min}` : "$0"} – ${max ? `$${max}` : "∞"}` }, rating && { k: "rating", label: `${rating}★ & up` }, tag && { k: "tag", label: tag }].filter(Boolean) as { k: string; label: string }[];

  return (
    <div className={container + " py-8 lg:py-12"}>
      {cat ? (
        <section className="relative mb-10 overflow-hidden rounded-[32px] shadow-card">
          <ProductImage src={cat.image} alt={cat.name} className="h-[260px] w-full sm:h-[320px]" imgClassName="" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-deep/85 via-teal-deep/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-7 text-white sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-butter">Category · {cat.productCount} products</span>
            <h1 className="mt-3 max-w-lg text-4xl font-black sm:text-5xl">{cat.name}</h1>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85">{cat.description}</p>
          </div>
        </section>
      ) : (
        <section className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">The Pawsy collection</span>
          <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">{q ? `Results for “${q}”` : "Shop all products"}</h1>
          <p className="mt-3 max-w-xl text-ink-soft">Vet-reviewed food, toys, beds and care essentials for every kind of companion — curated with love, delivered to your door.</p>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[150px] max-h-[calc(100vh-170px)] overflow-y-auto rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-teal">
                <SlidersHorizontal size={18} /> Filters
              </h3>
              {activeFilters.length > 0 && (
                <button onClick={clearAll} className="cursor-pointer text-xs font-bold text-coral-text hover:underline">
                  Clear all
                </button>
              )}
            </div>
            <FilterPanel params={params} update={update} />
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card ring-1 ring-black/[0.03]">
            <button onClick={() => setFiltersOpen(true)} className="flex cursor-pointer items-center gap-2 rounded-full bg-mint px-4 py-2 text-sm font-bold text-teal lg:hidden">
              <SlidersHorizontal size={16} /> Filters {activeFilters.length > 0 && <span className="rounded-full bg-teal px-1.5 text-[11px] text-white">{activeFilters.length}</span>}
            </button>
            <p className="text-sm text-ink-soft">
              <strong className="text-ink">{filtered.length}</strong> {filtered.length === 1 ? "product" : "products"}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-44">
                <Select value={sort} onChange={(e) => update({ sort: e.target.value })} className="h-10 py-0 text-sm">
                  <option value="popular">Most popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </Select>
              </div>
              <div className="flex rounded-full bg-sand p-1">
                <button onClick={() => setLayout("grid")} aria-label="Grid view" className={cn("flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition", layout === "grid" ? "bg-white text-teal shadow-sm" : "text-ink-soft hover:text-ink")}>
                  <LayoutGrid size={16} />
                </button>
                <button onClick={() => setLayout("list")} aria-label="List view" className={cn("flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition", layout === "list" ? "bg-white text-teal shadow-sm" : "text-ink-soft hover:text-ink")}>
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <button key={f.k} onClick={() => update({ [f.k === "price" ? "min" : f.k]: null, ...(f.k === "price" ? { max: null } : {}) })} className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-teal transition hover:bg-mint-deep">
                  {f.label} <X size={12} />
                </button>
              ))}
              <button onClick={clearAll} className="cursor-pointer text-xs font-bold text-ink-soft underline hover:text-ink">
                Clear all
              </button>
            </div>
          )}

          {loading ? (
            <div className={cn("grid gap-4", layout === "grid" ? "grid-cols-2 md:grid-cols-3" : "grid-cols-1")}>
              {Array.from({ length: layout === "grid" ? 6 : 3 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03]">
                  <div className={cn("skeleton", layout === "grid" ? "aspect-[4/5]" : "aspect-[16/9]")} />
                  <div className="space-y-2 p-4">
                    <div className="skeleton h-3 w-1/3 rounded" />
                    <div className="skeleton h-5 w-3/4 rounded" />
                    <div className="skeleton h-4 w-1/2 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal">
                <Search size={30} />
              </div>
              <h3 className="text-2xl font-extrabold text-teal">No products match those filters</h3>
              <p className="mt-2 max-w-sm text-ink-soft">Try removing a filter or two — or browse everything we have for your pet.</p>
              <Button onClick={clearAll} className="mt-6">
                Clear all filters
              </Button>
            </div>
          ) : (
            <>
              {layout === "grid" ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {visible.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {visible.map((p, i) => (
                    <ProductCard key={p.id} product={p} layout="list" index={i} />
                  ))}
                </div>
              )}
              {pages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
                  <button onClick={() => update({ page: String(page - 1) })} disabled={page <= 1} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-card disabled:opacity-40 hover:bg-mint">
                    <ChevronLeft size={18} />
                  </button>
                  {Array.from({ length: pages }).map((_, i) => (
                    <button key={i} onClick={() => update({ page: String(i + 1) })} className={cn("h-10 w-10 cursor-pointer rounded-full text-sm font-bold transition", page === i + 1 ? "bg-teal text-white" : "bg-white text-ink shadow-card hover:bg-mint")}>
                      {i + 1}
                    </button>
                  ))}
                  <button onClick={() => update({ page: String(page + 1) })} disabled={page >= pages} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-card disabled:opacity-40 hover:bg-mint">
                    <ChevronRight size={18} />
                  </button>
                </nav>
              )}
            </>
          )}

          {wishlist.length > 0 && (
            <div className="mt-12 rounded-3xl bg-mint/50 p-6 text-center">
              <Heart size={20} className="mx-auto fill-coral text-coral-text" />
              <p className="mt-2 text-sm text-ink-soft">
                You have <strong className="text-ink">{wishlist.length}</strong> saved item{wishlist.length > 1 ? "s" : ""} in your wishlist.
              </p>
              <Button to="/wishlist" variant="outline" size="sm" className="mt-3">
                View wishlist
              </Button>
            </div>
          )}
        </div>
      </div>

      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} side="left" className="w-[320px] max-w-[88vw]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-teal">
            <SlidersHorizontal size={18} /> Filters
          </h3>
          <button onClick={() => setFiltersOpen(false)} className="cursor-pointer text-sm font-semibold text-ink-soft hover:text-ink">
            Done
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <FilterPanel params={params} update={update} />
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
          <Button variant="outline" onClick={clearAll}>
            Clear all
          </Button>
          <Button onClick={() => setFiltersOpen(false)}>Show results</Button>
        </div>
      </Drawer>
    </div>
  );
}
