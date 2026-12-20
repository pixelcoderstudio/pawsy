import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingBag, Zap, Truck, RotateCcw, ShieldCheck, ChevronDown, CheckCircle2, Star, Package, Clock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products, productBySlug, priceFor, defaultVariant } from "@/data/products";
import { categoryBySlug } from "@/data/categories";
import { reviewPool } from "@/data/reviews";
import { useStore } from "@/context/StoreContext";
import { container, Rating, Price, ProductTags, SectionHeading } from "@/components/ui/Primitives";
import { ProductImage, Avatar } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { VariantPicker, ProductCard } from "@/components/product/ProductCard";
import { NotFoundPage } from "./NotFoundPage";
import { money, hashString } from "@/utils/format";
import { cn } from "@/utils/cn";
import subscriptionImg from "@/assets/subscription.jpg";

function Accordion({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-line">
      <button onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-display text-base font-bold text-teal">
        {title}
        <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="pb-4 text-sm leading-relaxed text-ink-soft">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductPage() {
  const { slug } = useParams();
  const product = productBySlug(slug ?? "");
  const navigate = useNavigate();
  const { addToCart, inWishlist, toggleWishlist, trackViewed, recentlyViewed, toast, activePet } = useStore();
  const [variant, setVariant] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [reviewAdded, setReviewAdded] = useState<{ name: string; rating: number; title: string; text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const reviewRef = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => setPastHero(window.scrollY > 640);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (product) document.title = `${product.name} · Pawsy`;
  }, [product]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 250);
    setVariant({});
    setQty(1);
    setActive(0);
    setReviewAdded(null);
    setShowForm(false);
    return () => clearTimeout(t);
  }, [slug]);

  useEffect(() => {
    if (product) trackViewed(product.id);
  }, [product, trackViewed]);

  if (!product) return <NotFoundPage />;

  const current = { ...defaultVariant(product), ...variant };
  const unit = priceFor(product, current);
  const cat = categoryBySlug(product.category);
  const liked = inWishlist(product.id);
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.petType.some((t) => product.petType.includes(t)))).sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const recent = recentlyViewed.map((id) => productBySlug(id)).filter((p): p is NonNullable<typeof p> => !!p && p.id !== product.id).slice(0, 4);
  const seed = hashString(product.id);
  const reviews = [reviewAdded, ...Array.from({ length: 6 }).map((_, i) => reviewPool[(seed + i * 3) % reviewPool.length])].filter(Boolean) as { name: string; rating: number; title: string; text: string; date?: string; verified?: boolean }[];
  const dist = [5, 4, 3, 2, 1].map((r) => ({ r, pct: Math.max(2, Math.round((r === 5 ? product.rating * 18 : r === 4 ? 22 : r === 3 ? 6 : 2) + ((seed + r) % 5))) }));

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <div className={container + " py-6 pb-28 md:pb-10 lg:py-10"}>
      <AnimatePresence>
        {pastHero && !loading && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur md:inset-x-auto md:bottom-5 md:left-5 md:rounded-full md:border md:pr-2 md:shadow-lift"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 md:mx-0 md:px-3 md:py-2">
              <ProductImage src={product.image} alt="" className="hidden h-11 w-11 shrink-0 rounded-xl sm:block" />
              <div className="min-w-0 flex-1 md:w-52 md:flex-none">
                <p className="truncate text-sm font-bold text-ink">{product.name}</p>
                <p className="text-xs font-bold text-teal">
                  {money(unit)}
                  {qty > 1 ? ` × ${qty}` : ""}
                </p>
              </div>
              <button onClick={() => toggleWishlist(product.id)} className="hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line sm:flex" aria-label="Toggle wishlist">
                <Heart size={18} className={cn(liked && "fill-coral text-coral-text")} />
              </button>
              <Button size="sm" className="h-11 px-5" icon={<ShoppingBag size={16} />} onClick={() => addToCart(product.id, current, qty)}>
                Add to cart
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-ink-soft" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-teal">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-teal">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-teal">{cat?.name}</Link>
        <span>/</span>
        <span className="line-clamp-1 text-ink">{product.name}</span>
      </nav>

      {loading ? (
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="skeleton aspect-square rounded-[32px]" />
          <div className="space-y-4 pt-4">
            <div className="skeleton h-4 w-1/4 rounded" />
            <div className="skeleton h-10 w-3/4 rounded" />
            <div className="skeleton h-6 w-1/3 rounded" />
            <div className="skeleton h-24 w-full rounded" />
            <div className="skeleton h-12 w-1/2 rounded-full" />
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="lg:sticky lg:top-[140px] lg:self-start">
              <div
                className="relative aspect-square cursor-zoom-in overflow-hidden rounded-[32px] bg-white shadow-card"
                onMouseMove={onMove}
                onMouseLeave={() => setZoom(null)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={product.gallery[active]}
                    src={product.gallery[active]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: zoom ? 1.9 : 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                    style={{ transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "center" }}
                    onError={(e) => (e.currentTarget.src = product.image)}
                  />
                </AnimatePresence>
                <ProductTags product={product} className="absolute top-4 left-4" />
                {zoom && <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-teal">Hover to zoom · release to reset</span>}
              </div>
              <div className="mt-4 flex gap-3">
                {product.gallery.map((g, i) => (
                  <button key={g + i} onClick={() => setActive(i)} className={cn("h-20 w-20 cursor-pointer overflow-hidden rounded-2xl ring-2 transition", i === active ? "ring-teal" : "ring-transparent hover:ring-line")} aria-label={`View image ${i + 1}`}>
                    <ProductImage src={g} alt="" className="h-full w-full" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <ProductTags product={product} />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{product.brand}</p>
              <h1 className="mt-1.5 text-3xl font-black leading-tight text-teal sm:text-4xl">{product.name}</h1>
              <p className="mt-2 text-lg text-ink-soft">{product.tagline}</p>
              {activePet && product.petType.includes(activePet.type) && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-teal">
                  <Sparkles size={13} className="text-coral-text" /> Suitable for {activePet.name} ({activePet.breed || activePet.type})
                </p>
              )}
              <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-soft">
                <Clock size={15} className="text-teal" />
                {(() => {
                  const now = new Date();
                  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 0, 0);
                  if (now < cutoff) {
                    const mins = Math.max(1, Math.round((cutoff.getTime() - now.getTime()) / 60000));
                    return (
                      <>
                        Order within <strong className="text-ink">{Math.floor(mins / 60)}h {mins % 60}m</strong> for same-day dispatch
                      </>
                    );
                  }
                  return <>Order now — dispatched first thing tomorrow</>;
                })()}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <Rating value={product.rating} showValue />
                <a href="#reviews" onClick={(e) => { e.preventDefault(); reviewRef.current?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm font-semibold text-teal underline-offset-4 hover:underline">
                  {product.reviewCount.toLocaleString()} reviews
                </a>
              </div>
              <Price product={{ ...product, price: unit }} className="mt-5" size="lg" />
              <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{product.description}</p>

              <div className="mt-6">
                <VariantPicker product={product} value={current} onChange={setVariant} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-line bg-white">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-mint hover:text-teal disabled:opacity-40" disabled={qty <= 1} aria-label="Decrease quantity">
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-bold text-ink tabular">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-mint hover:text-teal" aria-label="Increase quantity">
                    <Plus size={16} />
                  </button>
                </div>
                <Button size="lg" className="flex-1 sm:flex-none" icon={<ShoppingBag size={18} />} onClick={() => addToCart(product.id, current, qty)}>
                  Add to cart · {money(unit * qty)}
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  icon={<Zap size={18} />}
                  onClick={() => {
                    addToCart(product.id, current, qty, false);
                    navigate("/checkout");
                  }}
                >
                  Buy now
                </Button>
                <motion.button whileTap={{ scale: 0.85 }} onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist" className={cn("flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 transition", liked ? "border-coral bg-coral/10 text-coral-text" : "border-line bg-white text-ink hover:border-coral hover:text-coral-text")}>
                  <Heart size={20} className={cn(liked && "fill-coral")} />
                </motion.button>
              </div>

              <div className="mt-6 grid gap-3 rounded-2xl bg-mint/60 p-4 sm:grid-cols-3">
                {[
                  [Truck, "Free shipping", "On orders over $49"],
                  [RotateCcw, "30-day returns", "Happy Pet Promise"],
                  [ShieldCheck, "Vet-reviewed", product.tags.includes("Vet Approved") ? "Vet Approved" : "Carefully curated"],
                ].map(([Icon, t, s]) => {
                  const I = Icon as typeof Truck;
                  return (
                    <div key={t as string} className="flex items-center gap-2.5 text-sm">
                      <I size={20} className="shrink-0 text-teal" />
                      <span>
                        <strong className="block text-ink">{t as string}</strong>
                        <span className="text-xs text-ink-soft">{s as string}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className={cn("mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold", product.stock > 10 ? "bg-mint text-success" : "bg-butter text-teal")}>
                <Package size={14} /> {product.stock > 10 ? "In stock — ships today" : `Only ${product.stock} left in stock`}
              </p>

              <div className="mt-6">
                <Accordion title="Shipping & returns" defaultOpen>
                  Orders placed before 2 pm ET ship the same day. Standard delivery (3–5 business days) is free over $49, otherwise $5.95; express (1–2 business days) is $9.95. Not right for your pet? Return any item within 30 days for a full refund — even opened — under our Happy Pet Promise.
                </Accordion>
                <Accordion title="Ingredients & materials">
                  {product.features.join(" · ")}. Full details: {Object.entries(product.specs).map(([k, v]) => `${k}: ${v}`).join(", ")}.
                </Accordion>
                <Accordion title="Care instructions">
                  {product.category === "food-treats" ? "Store in a cool, dry place away from direct sunlight. Reseal after opening and use within 6 weeks. Always provide fresh water." : product.category === "toys-play" ? "Inspect regularly for damage and replace if worn. Clean with warm water and mild soap; air dry." : "Wipe clean with a damp cloth. Refer to the product label for specific washing instructions."}
                </Accordion>
              </div>
            </div>
          </div>

          <section className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading eyebrow="The details" title="Description" />
              <p className="text-[16px] leading-relaxed text-ink-soft">{product.description}</p>
              <ul className="mt-5 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[15px] text-ink">
                    <CheckCircle2 size={18} className="text-success" /> {f}
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-display text-2xl font-extrabold text-teal">Specifications</h3>
              <dl className="mt-4 divide-y divide-line overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/[0.03]">
                {Object.entries({ Brand: product.brand, Category: cat?.name ?? product.category, "Pet type": product.petType.map((p) => (p === "small-pet" ? "Small pets" : p[0].toUpperCase() + p.slice(1) + "s")).join(", "), SKU: product.slug.toUpperCase().slice(0, 10), ...product.specs }).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[140px_1fr] gap-4 px-5 py-3 text-sm">
                    <dt className="font-semibold text-ink-soft">{k}</dt>
                    <dd className="font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative overflow-hidden rounded-[32px] bg-mint p-6">
              <img src={subscriptionImg} alt="Never run out with Pawsy subscriptions" className="h-44 w-full rounded-2xl object-cover" loading="lazy" />
              <h3 className="mt-5 font-display text-2xl font-extrabold text-teal">Never run out again</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Set up a demo subscription for food and treats — choose your delivery frequency and see estimated pricing. Front-end demonstration only, no real payments.</p>
              <Button to="/bundles" variant="secondary" size="sm" className="mt-4">
                Explore subscriptions
              </Button>
            </div>
          </section>

          <section ref={reviewRef} id="reviews" className="mt-20 scroll-mt-32">
            <SectionHeading eyebrow="Customer reviews" title={`${product.reviewCount.toLocaleString()} reviews`} action={{ to: "/shop", label: "Shop more" }} />
            <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
              <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
                <div className="flex items-end gap-3">
                  <span className="font-display text-5xl font-black text-teal">{product.rating.toFixed(1)}</span>
                  <div className="pb-1">
                    <Rating value={product.rating} />
                    <p className="mt-1 text-xs text-ink-soft">Based on {product.reviewCount.toLocaleString()} verified reviews</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {dist.map(({ r, pct }) => (
                    <li key={r} className="flex items-center gap-2 text-xs text-ink-soft">
                      <span className="w-6">{r}★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                        <div className="h-full rounded-full bg-[#F3B23F]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-8 text-right">{pct}%</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="mt-5 w-full" onClick={() => setShowForm(!showForm)}>
                  {showForm ? "Close form" : "Write a review"}
                </Button>
                <AnimatePresence>
                  {showForm && (
                    <ReviewForm
                      onSubmit={(r) => {
                        setReviewAdded(r);
                        setShowForm(false);
                        toast("Thanks! Your review has been added (demo).");
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>
              <ul className="space-y-4">
                {reviews.map((r, i) => (
                  <motion.li key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-black/[0.03]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={r.name} color={["#174E48", "#FF806B", "#2E8B6A", "#D9A441", "#6C8EAD"][i % 5]} size={38} />
                        <div>
                          <p className="text-sm font-bold text-ink">{r.name}</p>
                          {r.date && <p className="text-xs text-ink-soft">{r.date}</p>}
                        </div>
                      </div>
                      {r.verified && <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-bold text-teal">Verified purchase</span>}
                    </div>
                    <Rating value={r.rating} size={13} className="mt-3" />
                    <p className="mt-1 font-semibold text-ink">{r.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{r.text}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-20">
              <SectionHeading eyebrow="Pairs well with" title="You may also like" action={{ to: `/shop?category=${product.category}`, label: "View category" }} />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
          {recent.length > 0 && (
            <section className="mt-16">
              <SectionHeading eyebrow="Recently viewed" title="Pick up where you left off" />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {recent.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function ReviewForm({ onSubmit }: { onSubmit: (r: { name: string; rating: number; title: string; text: string }) => void }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  return (
    <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-4 space-y-2 overflow-hidden border-t border-line pt-4" onSubmit={(e) => { e.preventDefault(); if (!name.trim() || !text.trim()) return setError("Please add your name and a few words."); onSubmit({ name: name.trim(), rating, title: title.trim() || "Great product", text: text.trim() }); }}>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <button type="button" key={s} onClick={() => setRating(s)} aria-label={`${s} stars`}>
            <Star size={18} className={cn("cursor-pointer transition", s <= rating ? "fill-[#F3B23F] text-[#F3B23F]" : "text-sand")} />
          </button>
        ))}
      </div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="h-10 w-full rounded-xl border border-line px-3 text-sm focus:border-teal focus:outline-none" />
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Review title" className="h-10 w-full rounded-xl border border-line px-3 text-sm focus:border-teal focus:outline-none" />
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="What did your pet think?" className="min-h-[80px] w-full rounded-xl border border-line px-3 py-2 text-sm focus:border-teal focus:outline-none" />
      {error && <p className="text-xs font-medium text-danger">{error}</p>}
      <Button type="submit" size="sm" className="w-full">Submit review</Button>
    </motion.form>
  );
}
