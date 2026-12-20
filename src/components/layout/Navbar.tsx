import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  PawPrint,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Dog,
  Cat,
  Rabbit,
  Bird,
  Bone,
  Sparkles,
  BedDouble,
  Scissors,
  Tag as TagIcon,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { useStore } from "@/context/StoreContext";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { money } from "@/utils/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { Drawer } from "@/components/ui/Overlay";
import seasonalImg from "@/assets/seasonal.jpg";

const catIcons: Record<string, typeof Dog> = {
  dog: Dog,
  cat: Cat,
  "small-pet": Rabbit,
  bird: Bird,
  food: Bone,
  toy: Sparkles,
  bed: BedDouble,
  grooming: Scissors,
  collar: TagIcon,
};

const aboutLinks = [
  { to: "/about", label: "About Pawsy" },
  { to: "/about#story", label: "Our Story" },
  { to: "/contact", label: "Contact Us" },
  { to: "/faq", label: "FAQ" },
  { to: "/shipping-returns", label: "Shipping & Returns" },
  { to: "/track-orders", label: "Track an Order" },
];

export function Logo({ light, className, onClick }: { light?: boolean; className?: string; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className={cn("group inline-flex items-center gap-2", className)} aria-label="Pawsy home">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-coral text-white shadow-[0_6px_16px_-6px_rgba(255,128,107,0.7)] transition-transform group-hover:-rotate-6">
        <PawPrint size={22} strokeWidth={2.4} />
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-[26px] font-black tracking-tight", light ? "text-white" : "text-teal")}>Pawsy</span>
        <span className={cn("block text-[10px] font-semibold uppercase tracking-[0.18em]", light ? "text-white/60" : "text-ink-soft")}>Every paw deserves the best</span>
      </span>
    </Link>
  );
}

export function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  const messages = [
    { text: "Free shipping on orders over $49", to: "/shipping-returns", cta: "See details" },
    { text: "Cozy season is here — up to 25% off beds & blankets", to: "/shop?category=beds-furniture", cta: "Shop the sale" },
    { text: "Save 10% with code PAWSY10 at checkout", to: "/cart", cta: "Start shopping" },
  ];
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % messages.length), 6000);
    return () => clearInterval(t);
  }, []);
  const m = messages[idx];
  return (
    <div className="bg-teal-deep text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-[13px] sm:px-6 lg:px-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={idx} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
            <PawPrint size={14} className="hidden text-butter sm:inline" />
            <span className="font-medium">{m.text}</span>
            <Link to={m.to} className="font-bold underline decoration-butter decoration-2 underline-offset-4 hover:text-butter">
              {m.cta}
            </Link>
          </motion.div>
        </AnimatePresence>
        <div className="ml-3 hidden items-center gap-1.5 sm:flex">
          {messages.map((_, i) => (
            <button
              key={i}
              aria-label={`Message ${i + 1}`}
              onClick={() => setIdx(i)}
              className={cn("h-1.5 rounded-full transition-all", i === idx ? "w-4 bg-butter" : "w-1.5 bg-white/40 hover:bg-white/70")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const { cartCount, wishlist, openCart } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<null | "shop" | "about">(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const results = query.trim()
    ? products.filter((p) => `${p.name} ${p.brand} ${p.tagline} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 5)
    : [];

  const isActive = (to: string) => location.pathname + location.search === to;

  return (
    <header className="sticky top-0 z-50">
      <div className={cn("border-b bg-white/90 backdrop-blur-md transition-shadow", scrolled ? "border-line shadow-soft" : "border-transparent")}>
        <nav className={cn("mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8")}>
          <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-teal hover:bg-mint lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <Logo className="shrink-0" />

          <ul className="hidden items-center gap-1 lg:flex">
            {[
              { label: "Shop", dropdown: "shop" as const },
              { label: "Dogs", to: "/shop?category=dogs" },
              { label: "Cats", to: "/shop?category=cats" },
              { label: "Small Pets", to: "/shop?category=small-pets" },
              { label: "About", dropdown: "about" as const },
              { label: "Journal", to: "/journal" },
            ].map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => "dropdown" in item && setDropdown(item.dropdown ?? null)}
                onMouseLeave={() => setDropdown(null)}
              >
                {"to" in item && item.to ? (
                  <NavLink
                    to={item.to}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[15px] font-semibold transition hover:text-coral-text",
                      isActive(item.to) ? "text-teal after:absolute after:-bottom-0.5 after:left-3.5 after:right-3.5 after:h-0.5 after:rounded-full after:bg-coral" : "text-ink",
                    )}
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <button
                    className={cn("flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-semibold transition hover:text-coral-text", dropdown === item.dropdown ? "text-teal" : "text-ink")}
                    onClick={() => setDropdown(item.dropdown ?? null)}
                  >
                    {item.label}
                    <ChevronDown size={15} className={cn("transition-transform", dropdown === item.dropdown && "rotate-180")} />
                  </button>
                )}
                <AnimatePresence>
                  {item.dropdown === "shop" && dropdown === "shop" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 w-[560px] -translate-x-1/3 pt-3"
                    >
                      <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-5 shadow-lift ring-1 ring-black/5">
                        <div className="space-y-1">
                          {categories.slice(4).map((c) => {
                            const Icon = catIcons[c.icon];
                            return (
                              <Link key={c.slug} to={`/shop?category=${c.slug}`} onClick={() => setDropdown(null)} className="group flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-mint/70">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-teal transition group-hover:bg-teal group-hover:text-white">
                                  <Icon size={18} />
                                </span>
                                <span>
                                  <span className="block text-sm font-bold text-ink">{c.name}</span>
                                  <span className="block text-xs text-ink-soft">{c.productCount} products</span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="flex flex-col gap-2">
                          <Link to="/shop" onClick={() => setDropdown(null)} className="group relative flex-1 overflow-hidden rounded-2xl">
                            <img src={seasonalImg} alt="Seasonal essentials" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/80 to-transparent" />
                            <div className="relative flex h-full min-h-[150px] flex-col justify-end p-4 text-white">
                              <span className="text-xs font-bold uppercase tracking-wider text-butter">Shop all</span>
                              <span className="mt-1 text-lg font-extrabold">Browse the full catalog</span>
                              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold">
                                Explore <ArrowRight size={14} />
                              </span>
                            </div>
                          </Link>
                          <div className="grid grid-cols-2 gap-2">
                            <Link to="/bundles" onClick={() => setDropdown(null)} className="rounded-2xl bg-butter p-3 text-sm font-bold text-teal transition hover:bg-butter-deep">
                              Bundles & kits
                            </Link>
                            <Link to="/pets" onClick={() => setDropdown(null)} className="rounded-2xl bg-mint p-3 text-sm font-bold text-teal transition hover:bg-mint-deep">
                              Pet profiles
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  {item.dropdown === "about" && dropdown === "about" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 w-56 pt-3"
                    >
                      <div className="space-y-0.5 rounded-3xl bg-white p-2.5 shadow-lift ring-1 ring-black/5">
                        {aboutLinks.map((l) => (
                          <Link key={l.to} to={l.to} onClick={() => setDropdown(null)} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-ink transition hover:bg-mint/70 hover:text-teal">
                            {l.label}
                            <ChevronRight size={14} className="opacity-50" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setSearchOpen((s) => !s);
                setDropdown(null);
              }}
              className={cn("flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition hover:bg-mint hover:text-teal", searchOpen ? "bg-mint text-teal" : "text-ink")}
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link to="/account" className="hidden h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-mint hover:text-teal sm:flex" aria-label="Account">
              <User size={20} />
            </Link>
            <Link to="/wishlist" className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-mint hover:text-teal" aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <motion.span key={wishlist.length} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </motion.span>
              )}
            </Link>
            <button onClick={openCart} className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-mint hover:text-teal" aria-label="Open bag">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden border-t border-line bg-white">
              <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream px-4 focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/15">
                  <Search className="text-ink-soft" size={18} />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && query.trim()) {
                        navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                        setSearchOpen(false);
                      }
                      if (e.key === "Escape") setSearchOpen(false);
                    }}
                    placeholder="Search food, toys, beds, grooming…"
                    className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-soft/60"
                  />
                  <button onClick={() => setSearchOpen(false)} className="cursor-pointer text-ink-soft hover:text-ink" aria-label="Close search">
                    <X size={18} />
                  </button>
                </div>
                {query.trim() && (
                  <div className="mt-3">
                    {results.length ? (
                      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                        {results.map((p) => (
                          <Link
                            key={p.id}
                            to={`/product/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-mint/60"
                          >
                            <ProductImage src={p.image} alt={p.name} className="h-14 w-14 shrink-0 rounded-xl" />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
                              <span className="block text-xs font-bold text-teal">{money(p.price)}</span>
                            </span>
                          </Link>
                        ))}
                        <Link to={`/shop?q=${encodeURIComponent(query.trim())}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-2 rounded-2xl p-2 text-sm font-bold text-coral-text hover:bg-mint/60">
                          View all results <ArrowRight size={14} />
                        </Link>
                      </div>
                    ) : (
                      <p className="py-3 text-sm text-ink-soft">No matches for “{query}”. Try “dog food”, “cat toy” or “brush”.</p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} side="left">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo onClick={() => setMobileOpen(false)} />
          <button onClick={() => setMobileOpen(false)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-mint" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-3">
          {[
            { label: "Shop", children: [{ to: "/shop", label: "All products" }, ...categories.map((c) => ({ to: `/shop?category=${c.slug}`, label: c.name })), { to: "/bundles", label: "Bundles & subscriptions" }] },
            { label: "Dogs", to: "/shop?category=dogs" },
            { label: "Cats", to: "/shop?category=cats" },
            { label: "Small Pets", to: "/shop?category=small-pets" },
            { label: "Birds", to: "/shop?category=birds" },
            { label: "About", children: aboutLinks },
            { label: "Journal", to: "/journal" },
            { label: "Pet Profiles", to: "/pets" },
          ].map((item) =>
            item.children ? (
              <div key={item.label} className="border-b border-line">
                <button onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)} className="flex w-full cursor-pointer items-center justify-between px-3 py-3.5 text-left font-display text-lg font-bold text-teal">
                  {item.label}
                  <ChevronDown size={18} className={cn("transition-transform", mobileSection === item.label && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {mobileSection === item.label && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="space-y-0.5 pb-3 pl-3">
                        {item.children.map((c) => (
                          <Link key={c.to + c.label} to={c.to} onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink hover:bg-mint/60 hover:text-teal">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={item.label} to={item.to ?? "/"} onClick={() => setMobileOpen(false)} className="block border-b border-line px-3 py-3.5 font-display text-lg font-bold text-teal">
                {item.label}
              </Link>
            ),
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
          <Link to="/account" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-mint px-4 py-3 text-sm font-bold text-teal">
            <User size={16} /> Account
          </Link>
          <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-butter px-4 py-3 text-sm font-bold text-teal">
            <Heart size={16} /> Wishlist
          </Link>
        </div>
      </Drawer>
    </header>
  );
}
