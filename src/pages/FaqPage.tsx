import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ChevronDown, MessageSquare, Truck, RotateCcw, PawPrint, CreditCard } from "lucide-react";
import { faqGroups, allFaqs } from "@/data/reviews";
import { container } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Forms";
import { cn } from "@/utils/cn";

const icons: Record<string, typeof Truck> = { truck: Truck, refresh: RotateCcw, paw: PawPrint, card: CreditCard };

export default function FaqPage() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(faqGroups[0].items[0].q);
  const query = q.trim().toLowerCase();
  const groups = faqGroups
    .map((g) => ({ ...g, items: g.items.filter((i) => !query || `${i.q} ${i.a}`.toLowerCase().includes(query)) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Help centre</span>
        <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">Frequently asked questions</h1>
        <p className="mt-3 text-ink-soft">Everything about orders, shipping, returns, products and our demo features. Can't find it? We're one message away.</p>
        <div className="relative mx-auto mt-7 max-w-lg">
          <Search className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft" size={18} />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search all ${allFaqs.length} questions…`} className="h-12 pl-11" />
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Topics</p>
          <ul className="mt-3 space-y-1">
            {faqGroups.map((g) => (
              <li key={g.title}>
                <a href={`#faq-${g.title.replace(/\s+/g, "-").toLowerCase()}`} onClick={(e) => { e.preventDefault(); document.getElementById(`faq-${g.title.replace(/\s+/g, "-").toLowerCase()}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink hover:bg-mint hover:text-teal">
                  {(() => { const I = icons[g.icon] ?? PawPrint; return <I size={15} className="text-ink-soft" />; })()} {g.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl bg-mint/60 p-4">
            <p className="text-sm font-bold text-teal">Still stuck?</p>
            <p className="mt-1 text-xs text-ink-soft">Our team replies within an hour on weekdays.</p>
            <Button to="/contact" size="sm" variant="secondary" className="mt-3 w-full">Contact us</Button>
          </div>
        </nav>

        <div className="space-y-8">
          {groups.length === 0 && (
            <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center">
              <p className="text-lg font-bold text-teal">No answers match “{q}”</p>
              <button onClick={() => setQ("")} className="mt-2 cursor-pointer text-sm font-bold text-coral-text underline">Clear search</button>
            </div>
          )}
          {groups.map((g) => (
            <section key={g.title} id={`faq-${g.title.replace(/\s+/g, "-").toLowerCase()}`} className="scroll-mt-32">
              <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-teal">{(() => { const I = icons[g.icon] ?? PawPrint; return <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint"><I size={18} /></span>; })()}{g.title}</h2>
              <div className="mt-4 overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03]">
                {g.items.map((item) => {
                  const isOpen = open === item.q;
                  return (
                    <div key={item.q} className="border-b border-line last:border-b-0">
                      <button onClick={() => setOpen(isOpen ? null : item.q)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink hover:bg-cream" aria-expanded={isOpen}>
                        {item.q}
                        <ChevronDown size={18} className={cn("shrink-0 text-ink-soft transition-transform", isOpen && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-teal p-6 text-white sm:flex-row">
            <div className="flex items-center gap-3">
              <MessageSquare size={22} className="text-butter" />
              <p>Still have a question? We'd love to help.</p>
            </div>
            <Button to="/contact" variant="butter">Get in touch</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
