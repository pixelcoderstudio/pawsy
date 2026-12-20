import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Truck, ArrowRight, RotateCcw, Award, ChevronRight, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Rating, container } from "@/components/ui/Primitives";
import { Avatar, avatarPalette, ProductImage } from "@/components/ui/ProductImage";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import heroImg from "@/assets/hero.jpg";

const MotionLink = motion.create(Link);

export function Hero() {
  return (
    <section className="paw-pattern relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-butter/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-mint/70 blur-3xl" />
      <div className={container + " relative grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20"}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal shadow-card">
            <Sparkles size={14} className="text-coral-text" /> Cozy season is here
          </span>
          <h1 className="mt-5 text-[44px] font-black leading-[1.02] text-teal sm:text-6xl lg:text-[56px] xl:text-[72px]">
            Happier Pets.
            <br />
            <span className="text-coral">Happier Homes.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Thoughtfully curated food, toys and care essentials for the pets who make a house a home. Vet-approved, pet-tested and delivered with love.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/shop" size="lg" iconRight={<ArrowRight size={18} />}>
              Shop now
            </Button>
            <Button to="/#categories" variant="outline" size="lg">
              Explore collections
            </Button>
          </div>
          <div className="mt-9 flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {["Amelia Hart", "Daniel Okafor", "Sofia Marchetti", "James Whitfield"].map((n, i) => (
                <Avatar key={n} name={n} color={avatarPalette[i]} size={38} className="ring-2 ring-cream" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <Rating value={4.9} size={14} />
                <span className="ml-1 text-sm font-bold text-ink">4.9/5</span>
              </div>
              <p className="text-sm text-ink-soft">from 12,400+ happy pet parents</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[40px] bg-gradient-to-br from-mint via-cream to-butter opacity-70" />
          <div className="overflow-hidden rounded-[32px] shadow-lift">
            <img src={heroImg} alt="A happy golden retriever and orange tabby cat on a cream sofa" className="aspect-[4/3] w-full object-cover" />
          </div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="float-slow absolute -left-3 top-6 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-lift sm:-left-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-teal">
              <ShieldCheck size={18} />
            </span>
            <span className="text-sm leading-tight">
              <strong className="block text-ink">Vet-approved</strong>
              <span className="text-xs text-ink-soft">200+ products reviewed</span>
            </span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="float-slower absolute -right-3 bottom-8 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-lift sm:-right-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-butter text-teal">
              <Truck size={18} />
            </span>
            <span className="text-sm leading-tight">
              <strong className="block text-ink">Free shipping</strong>
              <span className="text-xs text-ink-soft">on orders over $49</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = ["Because every paw deserves the best", "Free shipping over $49", "Vet-approved products", "30-day happy pet returns", "New cozy season essentials"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden bg-teal py-3.5 text-white">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-bold uppercase tracking-[0.18em]">
            {t} <PawPrint size={14} className="text-butter" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function TrustBar() {
  const items = [
    { icon: Truck, title: "Free shipping", text: "On orders over $49" },
    { icon: RotateCcw, title: "Happy pet returns", text: "30 days, no questions" },
    { icon: ShieldCheck, title: "Vet-approved", text: "Reviewed by our vet board" },
    { icon: Award, title: "Curated with care", text: "Only products we'd buy" },
  ];
  return (
    <div className={container + " relative z-10 -mt-px py-8"}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-black/[0.03]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-teal">
              <it.icon size={20} />
            </span>
            <span>
              <strong className="block text-sm text-ink">{it.title}</strong>
              <span className="block text-xs text-ink-soft">{it.text}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function CategoryGrid() {
  return (
    <section id="categories" className={container + " scroll-mt-32 py-10"}>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Featured categories</span>
          <h2 className="mt-2 text-3xl font-extrabold text-teal sm:text-4xl">Shop by category</h2>
        </div>
        <Link to="/shop" className="group hidden items-center gap-1 text-sm font-bold text-teal hover:text-coral-text sm:inline-flex">
          View all <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((c, i) => (
          <MotionLink
            key={c.slug}
            to={`/shop?category=${c.slug}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.45 }}
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card"
          >
            <ProductImage src={c.image} alt={c.name} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/80 via-teal-deep/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3.5 text-white sm:p-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-butter">{c.productCount} products</p>
                <h3 className="font-display text-base font-extrabold sm:text-lg">{c.name}</h3>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-coral">
                <ChevronRight size={16} />
              </span>
            </div>
          </MotionLink>
        ))}
        <Link
          to="/shop"
          className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl bg-butter p-4 shadow-card transition hover:bg-butter-deep"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-teal">56 products</span>
          <div>
            <h3 className="font-display text-xl font-extrabold text-teal">Shop everything</h3>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-teal px-3.5 py-2 text-xs font-bold text-white transition group-hover:bg-coral">
              Browse all <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

const bestsellerTabs = [
  { label: "All", match: () => true },
  { label: "Dogs", match: (p: (typeof products)[number]) => p.petType.includes("dog") },
  { label: "Cats", match: (p: (typeof products)[number]) => p.petType.includes("cat") },
  { label: "Food & Treats", match: (p: (typeof products)[number]) => p.category === "food-treats" },
  { label: "Toys & Play", match: (p: (typeof products)[number]) => p.category === "toys-play" },
];
export { bestsellerTabs };
