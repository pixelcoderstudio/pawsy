import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Gift, Info, Repeat, ShoppingBag, Sparkles, CalendarDays, Percent } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { container, SectionHeading, Tag } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { bundles, bundleItems, bundlePrice, bundleValue, subscriptionFrequencies, subscriptionProducts } from "@/data/bundles";
import { productBySlug, defaultVariant } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { money } from "@/utils/format";
import { cn } from "@/utils/cn";
import bundlesImg from "@/assets/bundles.jpg";
import subscriptionImg from "@/assets/subscription.jpg";
import { BuildYourOwnBundle } from "@/components/bundles/BuildYourOwnBundle";

export default function BundlesPage() {
  const { addToCart, openCart, toast } = useStore();
  const [productSlug, setProductSlug] = useState(subscriptionProducts[0]);
  const [freq, setFreq] = useState(subscriptionFrequencies[1]);
  const [started, setStarted] = useState(false);
  const product = productBySlug(productSlug)!;
  const deliveryPrice = Math.round(product.price * (1 - freq.discount / 100) * 100) / 100;
  const perDay = deliveryPrice / (freq.weeks * 7);
  const perYear = deliveryPrice * (52 / freq.weeks);

  return (
    <div>
      <section className="relative overflow-hidden">
        <ProductImage src={bundlesImg} alt="Pawsy gift bundles" className="h-[300px] w-full sm:h-[360px]" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-transparent" />
        <div className={container + " absolute inset-0 flex flex-col justify-center"}>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Bundles & subscriptions</span>
          <h1 className="mt-3 max-w-lg text-4xl font-black text-teal sm:text-5xl">Everything they need, beautifully boxed</h1>
          <p className="mt-3 max-w-md text-ink-soft">Hand-picked kits for new puppies, cats, birds and grooming — plus a flexible food subscription you can tailor to your pet's rhythm.</p>
        </div>
      </section>

      <section className={container + " py-14"}>
        <SectionHeading eyebrow="Curated kits" title="Pre-made bundles" subtitle="Save up to $15 compared with buying each product separately. Every bundle arrives gift-ready." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {bundles.map((b, i) => {
            const items = bundleItems(b);
            return (
              <motion.article key={b.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03]">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ProductImage src={b.image} alt={b.name} className="h-full w-full" imgClassName="transition duration-700 group-hover:scale-105" />
                  {b.badge && <Tag className="absolute top-3 left-3 bg-butter text-teal">{b.badge}</Tag>}
                  <span className="absolute top-3 right-3 rounded-full bg-coral px-2.5 py-1 text-[11px] font-bold text-white">Save {money(b.save)}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl font-extrabold text-teal">{b.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-ink-soft">{b.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{b.description}</p>
                  <ul className="mt-4 space-y-2">
                    {items.map((p) => (
                      <li key={p.id} className="flex items-center gap-3 text-sm">
                        <ProductImage src={p.image} alt={p.name} className="h-11 w-11 shrink-0 rounded-xl" />
                        <span className="flex-1 truncate font-medium text-ink">{p.name}</span>
                        <span className="text-xs text-ink-soft">{money(p.price)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                    <div>
                      <p className="text-xs text-ink-soft">
                        Bundle value <span className="line-through">{money(bundleValue(b))}</span>
                      </p>
                      <p className="text-2xl font-black text-teal">{money(bundlePrice(b))}</p>
                    </div>
                    <Button
                      variant="secondary"
                      icon={<Gift size={16} />}
                      onClick={() => {
                        const pct = Math.round((b.save / bundleValue(b)) * 1000) / 10;
                        items.forEach((p) => addToCart(p.id, defaultVariant(p), 1, false, pct));
                        toast(`${b.name} added to your bag — you save ${money(b.save)}`);
                        openCart();
                      }}
                    >
                      Add bundle
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <BuildYourOwnBundle />

      <section className="bg-mint/50 py-16">
        <div className={container}>
          <SectionHeading eyebrow="Subscription demo" title="Never run out of their favorites" subtitle="Choose a food or treat, pick a delivery rhythm and see exactly what you'd pay. Pause, skip or cancel anytime — in theory." />
          <div className="mb-8 flex items-start gap-3 rounded-2xl bg-butter/60 p-4 text-sm text-teal">
            <Info size={20} className="mt-0.5 shrink-0" />
            <p>
              <strong>Front-end demonstration only.</strong> This subscription planner shows how pricing and delivery frequency would work. No real recurring payments are created, no card is charged, and nothing is scheduled.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
              <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-teal">
                <ShoppingBag size={20} /> 1. Choose a product
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {subscriptionProducts.map((slug) => {
                  const p = productBySlug(slug)!;
                  const active = slug === productSlug;
                  return (
                    <button key={slug} onClick={() => setProductSlug(slug)} className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition", active ? "border-teal bg-mint/50" : "border-line hover:border-teal/50")}>
                      <ProductImage src={p.image} alt={p.name} className="h-14 w-14 shrink-0 rounded-xl" />
                      <span className="min-w-0">
                        <span className="line-clamp-2 text-sm font-bold text-ink">{p.name}</span>
                        <span className="text-xs font-bold text-teal">{money(p.price)}</span>
                      </span>
                      {active && <Check size={16} className="ml-auto shrink-0 text-teal" />}
                    </button>
                  );
                })}
              </div>
              <h3 className="mt-7 flex items-center gap-2 font-display text-xl font-extrabold text-teal">
                <Repeat size={20} /> 2. Delivery frequency
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {subscriptionFrequencies.map((f) => {
                  const active = f.weeks === freq.weeks;
                  return (
                    <button key={f.weeks} onClick={() => setFreq(f)} className={cn("cursor-pointer rounded-2xl border-2 p-4 text-left transition", active ? "border-teal bg-mint/50 shadow-sm" : "border-line hover:border-teal/50")}>
                      <span className="block font-bold text-ink">{f.label}</span>
                      <span className="text-xs text-ink-soft">{f.hint}</span>
                      <span className={cn("mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold", active ? "bg-teal text-white" : "bg-sand text-ink")}>{f.discount}% off</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col overflow-hidden rounded-3xl bg-teal text-white shadow-lift">
              <img src={subscriptionImg} alt="Subscription canister" className="h-40 w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-butter">Your estimated plan</span>
                <h3 className="mt-1 text-xl font-extrabold">{product.name}</h3>
                <dl className="mt-4 space-y-2 text-sm">
                  {[
                    ["Regular price", money(product.price)],
                    ["Subscription discount", `−${freq.discount}%`],
                    ["Price per delivery", money(deliveryPrice)],
                    ["Deliveries per year", `${Math.round(52 / freq.weeks)}`],
                    ["Estimated per year", money(Math.round(perYear * 100) / 100)],
                    ["Estimated per day", `¢${(perDay * 100).toFixed(1)}`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-white/10 pb-2">
                      <dt className="text-white/75">{k}</dt>
                      <dd className="font-bold tabular">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 p-3 text-xs text-white/85">
                  <CalendarDays size={16} className="shrink-0 text-butter" />
                  Next demo delivery would be {new Date(Date.now() + freq.weeks * 7 * 86400000).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}.
                </div>
                <Button
                  className="mt-auto pt-0 mt-5"
                  variant="butter"
                  icon={started ? <Check size={16} /> : <Sparkles size={16} />}
                  onClick={() => {
                    setStarted(true);
                    addToCart(product.id, defaultVariant(product), 1, false);
                    toast("Demo subscription saved — nothing will be charged.", "info");
                  }}
                >
                  {started ? "Demo plan saved" : "Start subscription (demo)"}
                </Button>
                <p className="mt-2 text-center text-[11px] text-white/60">No payment, no recurring charge — this is a demonstration.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[["Pause anytime", "Skip a delivery whenever you like."], ["Save up to 15%", "Bigger gaps, bigger discounts."], ["Free shipping", "Always free on subscription orders."]].map(([t, s]) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
                <Percent size={20} className="text-coral-text" />
                <span>
                  <strong className="block text-sm text-ink">{t}</strong>
                  <span className="text-xs text-ink-soft">{s}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
