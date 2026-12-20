import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Package, PackageCheck, PackageOpen, Truck, Home, Search, MapPin, CreditCard, Mail, Phone, Clock, FastForward } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { container } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Forms";
import { statusLabels, statusOrder, estimatedDelivery } from "@/data/orders";
import type { OrderStatus } from "@/data/types";
import { money, formatDateLong } from "@/utils/format";
import { cn } from "@/utils/cn";

const stepIcons: Record<OrderStatus, typeof Check> = {
  received: PackageCheck,
  preparing: PackageOpen,
  ready: Package,
  "on-the-way": Truck,
  delivered: Home,
};

const statusBadge: Record<OrderStatus, string> = {
  received: "bg-butter text-teal",
  preparing: "bg-[#e9e3f4] text-[#5b4a8a]",
  ready: "bg-mint text-teal",
  "on-the-way": "bg-coral/15 text-coral-text",
  delivered: "bg-[#dff3e4] text-[#2e8b6a]",
};

export default function OrderTrackingPage() {
  const { orders, advanceOrder } = useStore();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const selectedId = params.get("id");
  const order = orders.find((o) => o.id === selectedId) ?? orders[0] ?? null;
  const idx = order ? statusOrder.indexOf(order.status) : -1;
  const eta = order ? estimatedDelivery(order) : null;

  const lookup = () => {
    const found = orders.find((o) => o.id.toLowerCase() === query.trim().toLowerCase());
    if (found) {
      setParams({ id: found.id });
      setError("");
    } else setError(`We couldn't find an order "${query.trim()}". Try one of the orders below.`);
  };

  return (
    <div className={container + " py-10 lg:py-14"}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Order tracking</span>
      <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">Track your order</h1>
      <p className="mt-2 max-w-xl text-ink-soft">Follow every step from our warehouse to your doorstep. Enter an order number or pick from your recent orders.</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft" size={18} />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && lookup()} placeholder="Enter your order number, e.g. PAW-10317" className="pl-11" />
        </div>
        <Button onClick={lookup} icon={<Search size={16} />}>Track order</Button>
      </div>
      {error && <p className="mt-2 text-sm font-medium text-danger">{error}</p>}

      {orders.length > 0 && (
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {orders.map((o) => (
            <button key={o.id} onClick={() => setParams({ id: o.id })} className={cn("flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left transition", order?.id === o.id ? "border-teal shadow-card" : "border-line hover:border-teal/50")}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-teal">
                {(() => { const I = stepIcons[o.status]; return <I size={18} />; })()}
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{o.id}</span>
                <span className="block text-xs text-ink-soft">{new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {money(o.total)}</span>
              </span>
              <span className={cn("ml-2 rounded-full px-2.5 py-1 text-[11px] font-bold", statusBadge[o.status])}>{statusLabels[o.status]}</span>
            </button>
          ))}
        </div>
      )}

      {order && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Order {order.id}</p>
                <h2 className="mt-1 text-2xl font-extrabold text-teal">{statusLabels[order.status]}</h2>
                <p className="mt-1 text-sm text-ink-soft">Placed {formatDateLong(order.createdAt)}</p>
              </div>
              <div className="rounded-2xl bg-mint/60 px-4 py-3 text-right">
                <p className="flex items-center gap-1 text-xs text-ink-soft"><Clock size={13} /> {eta ? "Estimated delivery" : "Delivered"}</p>
                <p className="font-bold text-teal">{eta ? formatDateLong(eta) : formatDateLong(order.history[order.history.length - 1].at)}</p>
              </div>
            </div>

            <ol className="mt-10 grid grid-cols-5 gap-2">
              {statusOrder.map((s, i) => {
                const Icon = stepIcons[s];
                const done = i <= idx;
                const current = i === idx;
                const at = order.history.find((h) => h.status === s)?.at;
                return (
                  <li key={s} className="relative flex flex-col items-center text-center">
                    {i > 0 && <span className={cn("absolute top-6 right-1/2 h-1 w-full -translate-y-1/2 rounded-full", i <= idx ? "bg-coral" : "bg-line")} />}
                    <motion.span initial={false} animate={done ? { scale: [1, 1.12, 1] } : {}} transition={{ duration: 0.5 }} className={cn("relative z-10 flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-white", done ? "bg-coral text-white" : "bg-sand text-ink-soft")}>
                      {done ? <Check size={20} /> : <Icon size={20} />}
                    </motion.span>
                    <span className={cn("mt-3 text-xs font-bold sm:text-sm", current ? "text-ink" : "text-ink-soft")}>{statusLabels[s]}</span>
                    <span className="mt-0.5 hidden text-[11px] text-ink-soft sm:block">{at ? new Date(at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Pending"}</span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-cream p-4">
              <p className="text-sm text-ink-soft">
                {order.status === "delivered" ? "This order has been delivered. We hope your pet loves it!" : `Current step: ${statusLabels[order.status].toLowerCase()}. We'll email ${order.contact.email} when it moves on.`}
              </p>
              <Button variant="secondary" size="sm" icon={<FastForward size={14} />} disabled={order.status === "delivered"} onClick={() => advanceOrder(order.id)}>
                {order.status === "delivered" ? "Order complete" : "Advance status (demo)"}
              </Button>
            </div>

            <h3 className="mt-10 font-display text-xl font-extrabold text-teal">Items in this order</h3>
            <ul className="mt-4 divide-y divide-line">
              {order.items.map((it) => (
                <li key={it.productId + it.variant} className="flex items-center gap-4 py-3">
                  <ProductImage src={it.image} alt={it.name} className="h-16 w-16 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{it.name}</p>
                    <p className="text-xs text-ink-soft">
                      {Object.values(it.variant).join(" · ") || "Standard"} · Qty {it.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-teal tabular">{money(it.unitPrice * it.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd className="tabular">{money(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between text-success"><dt>Discount {order.discountCode && `(${order.discountCode})`}</dt><dd className="tabular">−{money(order.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-ink-soft">Shipping</dt><dd className="tabular">{order.shipping === 0 ? "Free" : money(order.shipping)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Tax</dt><dd className="tabular">{money(order.tax)}</dd></div>
              <div className="flex justify-between border-t border-line pt-2 text-base"><dt className="font-bold text-ink">Total</dt><dd className="font-black text-teal tabular">{money(order.total)}</dd></div>
            </dl>
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-teal"><MapPin size={18} /> Deliver to</h3>
              <p className="mt-3 text-sm text-ink">
                <strong>{order.address.name}</strong>
                <br />
                {order.address.line1}
                {order.address.line2 && <><br />{order.address.line2}</>}
                <br />
                {order.address.city}, {order.address.state} {order.address.zip}
                <br />
                {order.address.country}
              </p>
              <p className="mt-3 text-sm text-ink-soft">{order.delivery === "express" ? "Express delivery (1–2 business days)" : "Standard delivery (3–5 business days)"}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-teal"><CreditCard size={18} /> Payment</h3>
              <p className="mt-3 text-sm text-ink">{order.payment === "card" ? `Card ending in ${order.last4}` : "PayPal"}</p>
              <p className="text-xs text-ink-soft">Demo order — no real payment was taken.</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink"><Mail size={14} className="text-ink-soft" /> {order.contact.email}</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-ink"><Phone size={14} className="text-ink-soft" /> {order.contact.phone}</p>
            </div>
            <div className="rounded-3xl bg-mint/60 p-6">
              <h3 className="font-display text-lg font-extrabold text-teal">Need help?</h3>
              <p className="mt-2 text-sm text-ink-soft">Questions about your delivery? Our team replies within an hour on weekdays.</p>
              <Button to="/contact" variant="outline" size="sm" className="mt-3">Contact support</Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
