import { Link } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Gift, CheckCircle2, Quote, Package, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading, container, Rating } from "@/components/ui/Primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductImage, Avatar, avatarPalette } from "@/components/ui/ProductImage";
import { products, defaultVariant } from "@/data/products";
import { bundles, bundleItems, bundlePrice, bundleValue } from "@/data/bundles";
import { testimonials } from "@/data/reviews";
import { articles } from "@/data/articles";
import { petImages, lifestyle } from "@/data/images";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { money } from "@/utils/format";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { bestsellerTabs } from "./Hero";
import seasonalImg from "@/assets/seasonal.jpg";
import bundlesImg from "@/assets/bundles.jpg";

const bundlePct = (save: number, value: number) => Math.round((save / value) * 1000) / 10;

export function Bestsellers() {
  const [tab, setTab] = useState(0);
  const list = products
    .filter((p) => (p.tags.includes("Bestseller") || p.popularity >= 90) && bestsellerTabs[tab].match(p))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8);
  return (
    <section className={container + " py-14"}>
      <SectionHeading eyebrow="Customer favourites" title="Our bestsellers" subtitle="The products pet parents come back for, again and again." action={{ to: "/shop?sort=popular", label: "Shop all bestsellers" }} />
      <div className="mb-8 flex flex-wrap gap-2">
        {bestsellerTabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setTab(i)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition ${i === tab ? "bg-teal text-white shadow-sm" : "bg-white text-ink ring-1 ring-line hover:bg-mint hover:text-teal"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </motion.div>
    </section>
  );
}

function useCountdown(target: number) {
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);
  return left;
}

const saleEnds = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 6);
  d.setHours(23, 59, 59, 0);
  return d.getTime();
})();

export function Countdown({ to, light }: { to: number; light?: boolean }) {
  const left = useCountdown(to);
  const parts: [number, string][] = [
    [Math.floor(left / 86400000), "days"],
    [Math.floor(left / 3600000) % 24, "hrs"],
    [Math.floor(left / 60000) % 60, "min"],
    [Math.floor(left / 1000) % 60, "sec"],
  ];
  return (
    <div className="flex gap-2" role="timer" aria-label="Offer ends in">
      {parts.map(([v, l]) => (
        <div key={l} className={light ? "min-w-[60px] rounded-2xl bg-white/15 px-3 py-2 text-center backdrop-blur" : "min-w-[60px] rounded-2xl bg-white px-3 py-2 text-center shadow-card"}>
          <span className={cn2("block font-display text-xl font-black tabular", light ? "text-white" : "text-teal")}>{String(v).padStart(2, "0")}</span>
          <span className={cn2("text-[10px] font-bold uppercase tracking-wider", light ? "text-white/70" : "text-ink-soft")}>{l}</span>
        </div>
      ))}
    </div>
  );
}
const cn2 = (...c: string[]) => c.filter(Boolean).join(" ");

export function SeasonalBanner() {
  return (
    <section className={container + " py-6"}>
      <div className="grid overflow-hidden rounded-[32px] bg-butter shadow-card lg:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-teal/70">
            <Sparkles size={14} className="text-coral-text" /> Limited time · While stocks last
          </span>
          <h2 className="mt-3 text-3xl font-black text-teal sm:text-4xl">Cozy season essentials</h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-soft">
            Warm orthopedic beds, chunky knit blankets and grooming kits for chilly walks — up to 25% off this season's most-loved picks.
          </p>
          <div className="mt-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Offer ends in</p>
            <Countdown to={saleEnds} />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/shop?category=beds-furniture" variant="secondary" iconRight={<ArrowRight size={16} />}>
              Shop cozy picks
            </Button>
            <Button to="/bundles" variant="ghost">
              Explore gift bundles
            </Button>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-teal/15 pt-6">
            {[
              ["25%", "off selected beds"],
              ["$49+", "free shipping"],
              ["30 days", "happy pet returns"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-2xl font-black text-teal">{v}</p>
                <p className="text-xs text-ink-soft">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[260px] lg:min-h-[560px]">
          <img src={seasonalImg} alt="Cozy autumn pet essentials: knit blanket, rope toy, brush and treats" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function ShopByPet() {
  const pets = (["dog", "cat", "small-pet", "bird"] as const).map((t) => {
    const cat = categories.find((c) => c.slug === (t === "dog" ? "dogs" : t === "cat" ? "cats" : t === "small-pet" ? "small-pets" : "birds"))!;
    return { type: t, label: cat.name, count: cat.productCount, image: petImages[t], to: `/shop?category=${cat.slug}` };
  });
  return (
    <section className={container + " py-14"}>
      <SectionHeading eyebrow="Made for every companion" title="Shop by pet" subtitle="Every species has its own needs. Find food, toys and care designed for yours." />
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
        {pets.map((p, i) => (
          <motion.div key={p.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="w-[240px] shrink-0 snap-start sm:w-[260px] lg:w-auto">
            <Link to={p.to} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
              <ProductImage src={p.image} alt={p.label} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-110" hd />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-butter">{p.count} products</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold">{p.label}</h3>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-white/90 opacity-0 transition group-hover:opacity-100">
                  Shop now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function NewArrivals() {
  const list = products
    .filter((p) => p.tags.includes("New"))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);
  return (
    <section className={container + " py-14"}>
      <SectionHeading eyebrow="Fresh off the shelf" title="New arrivals" subtitle="The latest additions to our curated shelves — tried, tested and approved." action={{ to: "/shop?sort=newest", label: "See what's new" }} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

export function BundleSection() {
  const { addToCart, openCart, toast } = useStore();
  return (
    <section className="mt-6 bg-mint/50 py-16">
      <div className={container}>
        <SectionHeading eyebrow="Bundles & kits" title="Everything they need, in one box" subtitle="Save up to $15 with our hand-picked bundles — or build your own and save up to 15%." action={{ to: "/bundles", label: "All bundles & subscriptions" }} />
        <div className="grid gap-5 md:grid-cols-3">
          {bundles.slice(0, 3).map((b, i) => (
            <motion.div key={b.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <ProductImage src={b.image} alt={b.name} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-105" />
                {b.badge && <span className="absolute top-3 left-3 rounded-full bg-butter px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal">{b.badge}</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold text-teal">{b.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{b.tagline}</p>
                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-teal">
                  <Package size={14} /> {b.items.length} products · <span className="text-coral-text">Save {money(b.save)}</span>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <span className="text-xl font-black text-teal">{money(bundlePrice(b))}</span>
                    <span className="ml-1.5 text-sm text-ink-soft line-through">{money(bundleValue(b))}</span>
                  </div>
                  <button
                    onClick={() => {
                      const pct = bundlePct(b.save, bundleValue(b));
                      bundleItems(b).forEach((p) => addToCart(p.id, defaultVariant(p), 1, false, pct));
                      toast(`${b.name} added to your bag — you save ${money(b.save)}`);
                      openCart();
                    }}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-teal px-4 text-sm font-bold text-white transition hover:bg-teal-dark"
                  >
                    <Gift size={16} /> Add bundle
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03] md:grid-cols-[1fr_auto]">
          <div className="flex items-center gap-4 p-5">
            <img src={bundlesImg} alt="Pawsy gift bundle" className="hidden h-24 w-32 rounded-2xl object-cover sm:block" loading="lazy" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-coral-text">Gift-ready</p>
              <h3 className="text-lg font-extrabold text-teal">Every bundle arrives in our signature kraft box with a hand-written note.</h3>
            </div>
          </div>
          <div className="flex items-center p-5 md:pl-0">
            <Button to="/bundles#build" variant="outline" iconRight={<ArrowRight size={16} />}>
              Build your own bundle
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PetTeaser() {
  const { pets, activePet, recommendForPet } = useStore();
  const recs = recommendForPet(activePet, 4);
  return (
    <section className={container + " py-14"}>
      {pets.length === 0 ? (
        <div className="grid items-center gap-8 overflow-hidden rounded-[32px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal">
              <Heart size={14} className="fill-coral text-coral-text" /> Pet profiles
            </span>
            <h2 className="mt-4 text-3xl font-black text-teal sm:text-4xl">Recommendations as unique as your pet</h2>
            <p className="mt-3 text-[17px] text-ink-soft">Tell us about your pet — their type, breed, age, favorite things and dietary needs — and we'll curate picks just for them. Stored privately in your browser.</p>
            <ul className="mt-5 space-y-2 text-sm text-ink">
              {["Smart picks based on age, breed and diet", "Multiple pets, each with their own profile", "Quick re-ordering of their favorites"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-success" /> {f}
                </li>
              ))}
            </ul>
            <Button to="/pets" className="mt-7" iconRight={<ArrowRight size={16} />}>
              Create a pet profile
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {recs.map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="group overflow-hidden rounded-2xl bg-cream ring-1 ring-black/[0.03]">
                <ProductImage src={p.image} alt={p.name} className="aspect-square" imgClassName="transition group-hover:scale-105" />
                <p className="p-2.5 text-xs font-bold leading-tight text-ink">{p.name}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <SectionHeading eyebrow="Personalised for your pack" title={`Picked for ${activePet?.name}`} subtitle={`Based on ${activePet?.name}'s profile — ${activePet?.breed || activePet?.type}, ${activePet?.ageYears ?? 0} years old. Adjust anytime in Pet Profiles.`} action={{ to: "/pets", label: "Manage profiles" }} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {recs.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function Testimonials() {
  const [per, setPer] = useState(3);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const on = () => setPer(window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const pages = Math.max(1, Math.ceil(testimonials.length / per));
  useEffect(() => {
    if (page > pages - 1) setPage(0);
  }, [pages, page]);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setPage((p) => (p + 1) % pages), 6500);
    return () => clearInterval(t);
  }, [paused, pages]);
  const items = testimonials.slice(page * per, page * per + per);

  return (
    <section className="mt-6 bg-teal py-16">
      <div className={container} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading light eyebrow="Loved by pet parents" title="What our customers say" subtitle="Real stories from dogs, cats, rabbits and birds — and the people who adore them." className="mb-0" />
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => (p - 1 + pages) % pages)} aria-label="Previous reviews" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-teal">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-1.5">
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i)} aria-label={`Go to reviews page ${i + 1}`} className={`h-2 rounded-full transition-all ${i === page ? "w-6 bg-butter" : "w-2 bg-white/40 hover:bg-white/70"}`} />
              ))}
            </div>
            <button onClick={() => setPage((p) => (p + 1) % pages)} aria-label="Next reviews" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-teal">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div key={page} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.35 }} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((t, i) => (
                <figure key={t.name} className="relative flex flex-col rounded-3xl bg-white p-6 shadow-lift">
                  <Quote size={28} className="absolute top-5 right-5 text-butter" />
                  <Rating value={t.rating} size={15} />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">“{t.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <Avatar name={t.name} color={avatarPalette[(page * per + i) % avatarPalette.length]} size={42} />
                    <div>
                      <p className="text-sm font-bold text-ink">{t.name}</p>
                      <p className="text-xs text-ink-soft">
                        {t.location} · {t.pet}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <Rating value={4.9} size={14} /> <strong className="text-white">4.9 average</strong> from 12,400+ reviews
          </div>
          <span className="hidden h-4 w-px bg-white/30 sm:block" />
          <span>96% would recommend us to a friend</span>
        </div>
      </div>
    </section>
  );
}

export function PackGallery() {
  const tiles = [
    { src: lifestyle.sofa, alt: "A woman playing with her dog on the sofa", big: true },
    { src: lifestyle.reading, alt: "Reading with a Saluki" },
    { src: lifestyle.pug, alt: "A pug in the kitchen" },
    { src: lifestyle.stroking, alt: "Stroking a dog on the bed" },
    { src: lifestyle.working, alt: "Working from home with two dogs" },
    { src: lifestyle.husky, alt: "Petting a husky on the floor" },
    { src: lifestyle.hug, alt: "Hugging a dog on the couch" },
    { src: lifestyle.feedingPuppy, alt: "Feeding a beagle puppy" },
  ];
  return (
    <section className={container + " py-14"}>
      <SectionHeading eyebrow="#pawsypack" title="Life with pets, as lived by our pack" subtitle="Tag @pawsy to be featured. Every month we send a goody box to our favourite photo." action={{ to: "/journal", label: "Read their stories" }} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className={t.big ? "group relative col-span-2 row-span-2 overflow-hidden rounded-3xl" : "group relative aspect-square overflow-hidden rounded-3xl"}>
            <ProductImage src={t.src} alt={t.alt} className={t.big ? "h-full min-h-[260px] w-full" : "h-full w-full"} imgClassName="transition duration-700 group-hover:scale-105" />
            {t.big && (
              <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/70 to-transparent" />
            )}
            {t.big && (
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-butter">@jamie.and.biscuit</p>
                <p className="font-display text-lg font-extrabold">"Sunday mornings are for belly rubs."</p>
              </div>
            )}
          </motion.div>
        ))}
        <Link to="/pets" className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-3xl bg-butter p-4 text-center transition hover:bg-butter-deep">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-teal shadow-card transition group-hover:bg-teal group-hover:text-white">
            <Camera size={20} />
          </span>
          <span className="font-display text-sm font-extrabold text-teal">Share your pet with #pawsypack</span>
        </Link>
      </div>
    </section>
  );
}

export function JournalPreview() {
  const picks = [articles.find((a) => a.featured && a.category === "Dog Care")!, articles.find((a) => a.category === "Nutrition")!, articles.find((a) => a.category === "Cat Care" && a.featured)!];
  return (
    <section className={container + " py-14"}>
      <SectionHeading eyebrow="Pet care journal" title="Advice worth reading" subtitle="Practical, vet-reviewed guidance on nutrition, training, grooming and life with pets." action={{ to: "/journal", label: "Visit the journal" }} />
      <div className="grid gap-5 md:grid-cols-3">
        {picks.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address.");
    setError("");
    setDone(true);
  };
  return (
    <section className={container + " py-6"}>
      <div className="relative overflow-hidden rounded-[32px] bg-mint px-6 py-12 text-center sm:px-12">
        <div className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-white/60 blur-2xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-butter/70 blur-2xl" />
        <div className="relative mx-auto max-w-xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Join the pack</span>
          <h2 className="mt-2 text-3xl font-black text-teal sm:text-4xl">Good things land in your inbox</h2>
          <p className="mt-3 text-ink-soft">Care tips from our vets, early access to new arrivals and 15% off your first order with code <strong className="text-teal">WELCOME15</strong>.</p>
          {done ? (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-7 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-success shadow-card">
              <CheckCircle2 size={18} /> You're in! Check your inbox for a welcome treat.
            </motion.div>
          ) : (
            <form onSubmit={submit} className="mt-7 flex flex-col gap-2 sm:flex-row" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-full border border-white bg-white px-5 text-[15px] text-ink outline-none placeholder:text-ink-soft/60 focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
              <Button type="submit" variant="secondary" className="h-12">
                Subscribe
              </Button>
            </form>
          )}
          {error && <p className="mt-2 text-sm font-medium text-danger">{error}</p>}
          <p className="mt-3 text-xs text-ink-soft">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}
