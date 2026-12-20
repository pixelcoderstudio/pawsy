import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Gift, Lock, ShoppingBag, Minus } from "lucide-react";
import { products, productBySlug, defaultVariant } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { container, SectionHeading } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { money } from "@/utils/format";
import { cn } from "@/utils/cn";
import type { PetType } from "@/data/types";

const tiers = [
  { min: 3, pct: 10, label: "3 products" },
  { min: 4, pct: 12, label: "4 products" },
  { min: 5, pct: 15, label: "5+ products" },
];

export function BuildYourOwnBundle() {
  const { addToCart, openCart, toast } = useStore();
  const [selected, setSelected] = useState<string[]>([]);
  const [pet, setPet] = useState<"all" | PetType>("all");
  const list = products.filter((p) => pet === "all" || p.petType.includes(pet)).slice(0, 12);
  const chosen = selected.map((id) => productBySlug(id)).filter((p): p is NonNullable<typeof p> => !!p);
  const pct = selected.length >= 5 ? 15 : selected.length >= 4 ? 12 : selected.length >= 3 ? 10 : 0;
  const value = chosen.reduce((s, p) => s + p.price, 0);
  const saving = Math.round((value * pct) / 100 * 100) / 100;
  const nextTier = tiers.find((t) => t.min > selected.length);

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const add = () => {
    if (selected.length < 3) {
      toast("Pick at least 3 products to unlock a bundle discount", "error");
      return;
    }
    chosen.forEach((p) => addToCart(p.id, defaultVariant(p), 1, false, pct));
    toast(`Custom bundle added to your bag — you save ${money(saving)}`);
    setSelected([]);
    openCart();
  };

  return (
    <section id="build" className={container + " scroll-mt-32 py-16"}>
      <SectionHeading eyebrow="Build your own" title="Mix, match and save up to 15%" subtitle="Pick any three or more products and we'll box them up as a bundle — with a discount that grows with every item you add." />
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {([
              ["all", "All"],
              ["dog", "Dogs"],
              ["cat", "Cats"],
              ["small-pet", "Small pets"],
              ["bird", "Birds"],
            ] as const).map(([v, l]) => (
              <button key={v} onClick={() => setPet(v)} className={cn("cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition", pet === v ? "bg-teal text-white" : "bg-white text-ink ring-1 ring-line hover:bg-mint hover:text-teal")}>
                {l}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {list.map((p) => {
              const active = selected.includes(p.id);
              return (
                <button key={p.id} onClick={() => toggle(p.id)} aria-pressed={active} className={cn("group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left ring-2 transition", active ? "ring-teal shadow-card" : "ring-line hover:ring-teal/50")}>
                  <ProductImage src={p.image} alt={p.name} className="aspect-[4/3]" imgClassName="transition duration-500 group-hover:scale-105" />
                  <span className="flex flex-1 flex-col p-3">
                    <span className="line-clamp-2 text-sm font-bold leading-tight text-ink">{p.name}</span>
                    <span className="mt-1 text-xs font-bold text-teal">{money(p.price)}</span>
                  </span>
                  <span className={cn("absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full transition", active ? "bg-teal text-white" : "bg-white/90 text-transparent")}>
                    <Check size={15} strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="lg:sticky lg:top-[140px] lg:self-start">
          <div className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03]">
            <div className="bg-teal p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-butter">Your bundle</p>
              <div className="mt-2 flex items-end justify-between">
                <h3 className="text-2xl font-black">{selected.length} {selected.length === 1 ? "product" : "products"}</h3>
                <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">{pct > 0 ? `−${pct}%` : "No discount yet"}</span>
              </div>
            </div>
            <ul className="space-y-2 p-5">
              {tiers.map((t) => {
                const reached = selected.length >= t.min;
                const isNext = nextTier?.min === t.min;
                return (
                  <li key={t.min} className={cn("flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm", reached ? "bg-mint/60 text-ink" : "bg-cream text-ink-soft")}>
                    <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full", reached ? "bg-success text-white" : "bg-white text-ink-soft")}>{reached ? <Check size={14} strokeWidth={3} /> : <Lock size={13} />}</span>
                    <span className="flex-1">
                      <strong>{t.label}</strong> · save {t.pct}%
                    </span>
                    {isNext && <span className="rounded-full bg-butter px-2 py-0.5 text-[10px] font-bold text-teal">Next</span>}
                  </li>
                );
              })}
            </ul>
            <div className="min-h-[56px] space-y-2 border-t border-line px-5 py-4">
              {chosen.length === 0 ? (
                <p className="py-2 text-sm text-ink-soft">Tap products on the left to start building your bundle.</p>
              ) : (
                <AnimateList items={chosen.map((p) => ({ id: p.id, name: p.name, price: p.price }))} onRemove={(id) => toggle(id)} />
              )}
            </div>
            <div className="border-t border-line p-5">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between"><dt className="text-ink-soft">Bundle value</dt><dd className="font-semibold tabular">{money(value)}</dd></div>
                <div className={cn("flex justify-between", pct ? "text-success" : "text-ink-soft")}><dt>You save{pct ? ` (${pct}%)` : ""}</dt><dd className="font-bold tabular">{pct ? `−${money(saving)}` : "—"}</dd></div>
                <div className="flex justify-between border-t border-line pt-2 text-base"><dt className="font-bold text-ink">Bundle price</dt><dd className="font-black text-teal tabular">{money(Math.round((value - saving) * 100) / 100)}</dd></div>
              </dl>
              <Button className="mt-4 w-full" icon={<Gift size={16} />} onClick={add} disabled={selected.length === 0}>
                {selected.length < 3 ? `Add ${3 - selected.length} more to unlock` : "Add bundle to bag"}
              </Button>
              <p className="mt-2 flex items-center justify-center gap-1 text-xs text-ink-soft"><ShoppingBag size={12} /> Savings apply per item in your bag.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function AnimateList({ items, onRemove }: { items: { id: string; name: string; price: number }[]; onRemove: (id: string) => void }) {
  return (
    <ul className="space-y-1.5">
      {items.map((it) => (
        <motion.li key={it.id} layout initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2 text-sm">
          <span className="min-w-0 flex-1 truncate font-medium text-ink">{it.name}</span>
          <span className="text-xs font-bold text-teal">{money(it.price)}</span>
          <button onClick={() => onRemove(it.id)} aria-label={`Remove ${it.name}`} className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-ink-soft hover:bg-coral/10 hover:text-danger"><Minus size={12} /></button>
        </motion.li>
      ))}
    </ul>
  );
}
