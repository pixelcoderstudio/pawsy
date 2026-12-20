import { Truck, RotateCcw, Package, PackageCheck, Home, Globe, ShieldCheck, Clock } from "lucide-react";
import { container } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";

const rates = [
  { method: "Standard", time: "3–5 business days", price: "Free over $49 · otherwise $5.95" },
  { method: "Express", time: "1–2 business days (order by 2 pm ET)", price: "$9.95" },
  { method: "International", time: "7–10 business days", price: "Calculated at checkout" },
];

const steps = [
  { icon: Package, title: "1. Tell us", text: "Enter your order number on the returns page and choose the items you'd like to send back." },
  { icon: PackageCheck, title: "2. Pack it", text: "We'll email a prepaid shipping label. Pop the items in any sturdy box — original packaging is appreciated but not required." },
  { icon: Truck, title: "3. Send it", text: "Drop the parcel at any carrier location. Tracking is included so you can see it on its way back to us." },
  { icon: Home, title: "4. Get refunded", text: "Refunds are processed to your original payment method within 5 business days of arrival." },
];

export default function ShippingReturnsPage() {
  return (
    <div className={container + " py-10 lg:py-14"}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Help</span>
      <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">Shipping & returns</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">Simple, fair and designed around real life with pets. Here's everything you need to know about getting your order — and sending it back if you need to.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {[
          [Truck, "Fast dispatch", "Orders placed before 2 pm ET ship the same day from our Portland warehouse."],
          [ShieldCheck, "Happy Pet Promise", "If your pet doesn't love it, return it within 30 days — even opened — for a full refund."],
          [Globe, "Shipping to 4 regions", "US, Canada, UK and EU, with duties included at checkout for international orders."],
        ].map(([I, t, s]) => {
          const Icon = I as typeof Truck;
          return (
            <div key={t as string} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal"><Icon size={22} /></span>
              <h2 className="mt-4 text-lg font-extrabold text-teal">{t as string}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s as string}</p>
            </div>
          );
        })}
      </div>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-teal"><Clock size={22} /> Delivery times &amp; rates</h2>
          <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-line">
            <table className="w-full text-sm">
              <thead className="bg-cream text-left text-xs font-bold uppercase tracking-wider text-ink-soft">
                <tr>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Estimated arrival</th>
                  <th className="px-4 py-3">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rates.map((r) => (
                  <tr key={r.method}>
                    <td className="px-4 py-3 font-semibold text-ink">{r.method}</td>
                    <td className="px-4 py-3 text-ink-soft">{r.time}</td>
                    <td className="px-4 py-3 font-semibold text-teal">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-ink-soft">
            <li>· Free standard shipping applies automatically when your subtotal reaches $49 after discounts.</li>
            <li>· Express orders placed after 2 pm ET or on weekends dispatch the next business day.</li>
            <li>· You'll receive a tracking link by email as soon as your parcel leaves us.</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-teal"><RotateCcw size={22} /> How returns work</h2>
          <ol className="mt-5 space-y-5">
            {steps.map((s) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-butter text-teal"><s.icon size={20} /></span>
                <div>
                  <p className="font-bold text-ink">{s.title}</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/track-orders" variant="secondary">Track an order</Button>
            <Button to="/contact" variant="outline">Start a return</Button>
          </div>
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-mint/60 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-teal">The fine print</h2>
        <div className="mt-4 grid gap-6 text-sm leading-relaxed text-ink-soft sm:grid-cols-2">
          <div>
            <h3 className="font-bold text-ink">Opened food & treats</h3>
            <p className="mt-1">Unopened food can be returned within 30 days. If your pet turns their nose up at an opened product, contact us within 14 days and we'll refund or exchange it.</p>
            <h3 className="mt-4 font-bold text-ink">Personalised items</h3>
            <p className="mt-1">Engraved ID tags and made-to-order items can only be returned if faulty or not as described.</p>
          </div>
          <div>
            <h3 className="font-bold text-ink">Damaged or incorrect items</h3>
            <p className="mt-1">Tell us within 48 hours of delivery with a photo and we'll send a replacement or refund straight away — no need to return the item.</p>
            <h3 className="mt-4 font-bold text-ink">This is a demo store</h3>
            <p className="mt-1">Pawsy is a front-end demonstration. No real orders are shipped and no payments are processed.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
