import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Lock, Truck, Zap, CreditCard, CheckCircle2, Package, MapPin, User, PackageCheck, AlertCircle } from "lucide-react";
import { useStore, EXPRESS_SHIPPING } from "@/context/StoreContext";
import { productBySlug } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { container } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { Field, Input, Select, EmptyState } from "@/components/ui/Forms";
import { statusLabels, statusOrder } from "@/data/orders";
import { money, formatDateLong } from "@/utils/format";
import type { Order } from "@/data/types";
import { cn } from "@/utils/cn";
import { PawConfetti } from "@/components/ui/PawConfetti";

const steps = [
  { label: "Contact", icon: User },
  { label: "Shipping", icon: MapPin },
  { label: "Delivery", icon: Truck },
  { label: "Payment", icon: CreditCard },
];

const fmtCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const fmtExp = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export default function CheckoutPage() {
  const { cart, cartLinePrice, subtotal, discountCode, discountAmount, tax, placeOrder, user } = useStore();
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState({ email: user?.email ?? "", phone: "" });
  const [address, setAddress] = useState({ name: user?.name ?? "", line1: "", line2: "", city: "", state: "", zip: "", country: "United States" });
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState<"card" | "paypal">("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);

  const shippingCost = cart.length === 0 ? 0 : delivery === "express" ? EXPRESS_SHIPPING : discountCode === "FREESHIP" || subtotal - discountAmount >= 49 ? 0 : 5.95;
  const total = Math.round((subtotal - discountAmount + shippingCost + tax) * 100) / 100;

  const validateStep = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) e.email = "Enter a valid email address.";
      if (contact.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number for delivery updates.";
    }
    if (step === 1) {
      if (!address.name.trim()) e.name = "Full name is required.";
      if (!address.line1.trim()) e.line1 = "Street address is required.";
      if (!address.city.trim()) e.city = "City is required.";
      if (!address.state.trim()) e.state = "State is required.";
      if (!/^\d{4,10}$/.test(address.zip.replace(/\s/g, ""))) e.zip = "Enter a valid postal code.";
    }
    if (step === 3 && payment === "card") {
      if (card.number.replace(/\s/g, "").length !== 16) e.number = "Enter a 16-digit card number.";
      if (!card.name.trim()) e.name = "Name on card is required.";
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) e.expiry = "Use MM/YY.";
      if (!/^\d{3,4}$/.test(card.cvv)) e.cvv = "3 or 4 digits.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(3, s + 1));
  };

  const place = () => {
    if (!validateStep()) return;
    setPlacing(true);
    setTimeout(() => {
      const order = placeOrder({
        items: cart.map((i) => {
          const p = productBySlug(i.productId)!;
          return { productId: i.productId, name: p.name, image: p.image, variant: i.variant, quantity: i.quantity, unitPrice: cartLinePrice(i) / i.quantity };
        }),
        subtotal,
        shipping: shippingCost,
        discount: discountAmount,
        discountCode: discountCode ?? undefined,
        tax,
        total,
        contact,
        address,
        delivery,
        payment,
        last4: payment === "card" ? card.number.replace(/\s/g, "").slice(-4) : undefined,
      });
      setPlacing(false);
      setPlaced(order);
    }, 1400);
  };

  if (placed) {
    return (
      <div className={container + " py-16"}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-[32px] bg-white p-8 text-center shadow-lift sm:p-12">
          <PawConfetti />
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }} className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-mint text-success">
            <CheckCircle2 size={48} />
          </motion.div>
          <h1 className="mt-6 text-3xl font-black text-teal sm:text-4xl">Thank you, {placed.address.name.split(" ")[0]}!</h1>
          <p className="mt-3 text-ink-soft">
            Your order <strong className="text-teal">{placed.id}</strong> is confirmed. We've sent a confirmation to <strong className="text-ink">{placed.contact.email}</strong> (demo — no email is actually sent).
          </p>
          <div className="mt-8 rounded-3xl bg-cream p-5 text-left">
            <h3 className="font-display text-lg font-extrabold text-teal">What happens next</h3>
            <ol className="mt-4 space-y-3">
              {statusOrder.map((s, i) => {
                const done = i === 0;
                return (
                  <li key={s} className="flex items-center gap-3 text-sm">
                    <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full", done ? "bg-success text-white" : "bg-white text-ink-soft ring-1 ring-line")}>{done ? <Check size={14} /> : i + 1}</span>
                    <span className={done ? "font-bold text-ink" : "text-ink-soft"}>{statusLabels[s]}</span>
                    {i === 4 && <span className="ml-auto text-xs text-ink-soft">Est. {formatDateLong(new Date(Date.now() + (placed.delivery === "express" ? 2 : 4) * 86400000).toISOString())}</span>}
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={`/track-orders?id=${placed.id}`} icon={<PackageCheck size={16} />}>Track your order</Button>
            <Button to="/shop" variant="outline">Continue shopping</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className={container + " py-16"}>
        <EmptyState icon={<Package size={34} />} title="Nothing to check out yet" text="Your bag is empty. Add a few things your pet will love and come back when you're ready." action={{ to: "/shop", label: "Browse products" }} />
      </div>
    );
  }

  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="mb-10 flex items-center justify-center">
        <ol className="flex w-full max-w-2xl items-center">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const done = i < step;
            const active = i === step;
            return (
              <li key={s.label} className={cn("flex items-center", i < steps.length - 1 && "flex-1")}>
                <button onClick={() => i < step && setStep(i)} className={cn("flex cursor-pointer items-center gap-2", i >= step && "cursor-default")}>
                  <span className={cn("flex h-10 w-10 items-center justify-center rounded-full transition", done ? "bg-success text-white" : active ? "bg-coral text-white shadow-[0_8px_20px_-8px_rgba(255,128,107,0.8)]" : "bg-white text-ink-soft ring-1 ring-line")}>{done ? <Check size={18} /> : <Icon size={18} />}</span>
                  <span className={cn("hidden text-sm font-bold sm:block", active ? "text-ink" : "text-ink-soft")}>{s.label}</span>
                </button>
                {i < steps.length - 1 && <span className={cn("mx-3 h-0.5 flex-1 rounded-full", done ? "bg-success" : "bg-line")} />}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
              {step === 0 && (
                <form onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-5" noValidate>
                  <h2 className="text-2xl font-extrabold text-teal">Contact information</h2>
                  <p className="text-sm text-ink-soft">We'll use this to send order updates and delivery notifications.</p>
                  <Field label="Email address" required error={errors.email}>
                    <Input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" invalid={!!errors.email} autoComplete="email" />
                  </Field>
                  <Field label="Phone number" required error={errors.phone}>
                    <Input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="(503) 555-0142" invalid={!!errors.phone} autoComplete="tel" />
                  </Field>
                  {user && <p className="rounded-xl bg-mint/60 px-3 py-2 text-xs text-teal">Signed in as {user.name} · {user.email}</p>}
                  <button type="submit" className="hidden" aria-hidden="true" />
                </form>
              )}
              {step === 1 && (
                <form onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-5" noValidate>
                  <h2 className="text-2xl font-extrabold text-teal">Shipping address</h2>
                  <Field label="Full name" required error={errors.name}>
                    <Input value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} invalid={!!errors.name} autoComplete="name" />
                  </Field>
                  <Field label="Street address" required error={errors.line1}>
                    <Input value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} placeholder="418 Willow Lane" invalid={!!errors.line1} autoComplete="address-line1" />
                  </Field>
                  <Field label="Apartment, suite, etc. (optional)">
                    <Input value={address.line2 ?? ""} onChange={(e) => setAddress({ ...address, line2: e.target.value })} autoComplete="address-line2" />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="City" required error={errors.city}>
                      <Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} invalid={!!errors.city} autoComplete="address-level2" />
                    </Field>
                    <Field label="State" required error={errors.state}>
                      <Input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} invalid={!!errors.state} autoComplete="address-level1" />
                    </Field>
                    <Field label="ZIP code" required error={errors.zip}>
                      <Input value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} invalid={!!errors.zip} autoComplete="postal-code" />
                    </Field>
                  </div>
                  <Field label="Country">
                    <Select value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })}>
                      {["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Netherlands"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </Select>
                  </Field>
                  <button type="submit" className="hidden" aria-hidden="true" />
                </form>
              )}
              {step === 2 && (
                <form onSubmit={(e) => { e.preventDefault(); next(); }} className="space-y-5">
                  <h2 className="text-2xl font-extrabold text-teal">Delivery method</h2>
                  <p className="text-sm text-ink-soft">Choose how quickly you'd like your order to arrive.</p>
                  {[
                    { v: "standard" as const, icon: Truck, title: "Standard delivery", desc: "3–5 business days", price: shippingCost === 0 && delivery !== "express" ? "Free" : "$5.95" },
                    { v: "express" as const, icon: Zap, title: "Express delivery", desc: "1–2 business days · order by 2 pm ET", price: `$${EXPRESS_SHIPPING.toFixed(2)}` },
                  ].map((o) => (
                    <button key={o.v} type="button" onClick={() => setDelivery(o.v)} className={cn("flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 text-left transition", delivery === o.v ? "border-teal bg-mint/50" : "border-line hover:border-teal/50")}>
                      <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl", delivery === o.v ? "bg-teal text-white" : "bg-sand text-teal")}>
                        <o.icon size={20} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-bold text-ink">{o.title}</span>
                        <span className="text-sm text-ink-soft">{o.desc}</span>
                      </span>
                      <span className="font-bold text-teal">{o.price}</span>
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2", delivery === o.v ? "border-teal bg-teal" : "border-line")}>{delivery === o.v && <Check size={12} className="text-white" />}</span>
                    </button>
                  ))}
                </form>
              )}
              {step === 3 && (
                <form onSubmit={(e) => { e.preventDefault(); place(); }} className="space-y-5" noValidate>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-teal">Payment</h2>
                      <p className="text-sm text-ink-soft">Choose a payment method.</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-butter px-3 py-1 text-xs font-bold text-teal"><AlertCircle size={13} /> Demo payment — nothing is charged</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { v: "card" as const, label: "Credit / debit card", icon: CreditCard },
                      { v: "paypal" as const, label: "PayPal", icon: Lock },
                    ].map((o) => (
                      <button key={o.v} type="button" onClick={() => setPayment(o.v)} className={cn("flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 py-3.5 text-sm font-bold transition", payment === o.v ? "border-teal bg-mint/50 text-teal" : "border-line bg-white text-ink hover:border-teal/50")}>
                        <o.icon size={18} /> {o.label}
                      </button>
                    ))}
                  </div>
                  {payment === "card" ? (
                    <>
                      <Field label="Card number" required error={errors.number}>
                        <Input inputMode="numeric" value={fmtCard(card.number)} onChange={(e) => setCard({ ...card, number: e.target.value })} placeholder="4242 4242 4242 4242" invalid={!!errors.number} autoComplete="cc-number" />
                      </Field>
                      <Field label="Name on card" required error={errors.name}>
                        <Input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder="Jamie Carter" invalid={!!errors.name} autoComplete="cc-name" />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Expiry (MM/YY)" required error={errors.expiry}>
                          <Input inputMode="numeric" value={fmtExp(card.expiry)} onChange={(e) => setCard({ ...card, expiry: e.target.value })} placeholder="12/28" invalid={!!errors.expiry} autoComplete="cc-exp" />
                        </Field>
                        <Field label="CVC" required error={errors.cvv}>
                          <Input inputMode="numeric" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} placeholder="123" invalid={!!errors.cvv} autoComplete="cc-csc" />
                        </Field>
                      </div>
                      <p className="text-xs text-ink-soft">Use any 16-digit number — this is a demonstration and no transaction takes place.</p>
                    </>
                  ) : (
                    <div className="rounded-2xl bg-mint/50 p-5 text-sm text-ink">You'll be “redirected” to PayPal after placing your order. In this demo, we'll simply mark the order as paid with PayPal.</div>
                  )}
                  <Button type="submit" size="lg" className="w-full" loading={placing} icon={<Lock size={16} />}>
                    {placing ? "Processing…" : `Place order · ${money(total)}`}
                  </Button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
          {step < 3 && (
            <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
              {step > 0 ? (
                <Button variant="ghost" onClick={() => setStep(step - 1)} icon={<ChevronLeft size={16} />}>Back</Button>
              ) : (
                <Link to="/cart" className="text-sm font-bold text-ink-soft hover:text-ink">← Return to bag</Link>
              )}
              <Button onClick={next} iconRight={<ChevronRight size={16} />}>
                Continue to {steps[step + 1].label}
              </Button>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-[140px] lg:self-start">
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
            <h3 className="font-display text-lg font-extrabold text-teal">Order summary</h3>
            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {cart.map((i) => {
                const p = productBySlug(i.productId)!;
                return (
                  <li key={i.lineId} className="flex items-center gap-3">
                    <div className="relative">
                      <ProductImage src={p.image} alt={p.name} className="h-14 w-14 rounded-xl" />
                      <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal px-1 text-[10px] font-bold text-white">{i.quantity}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                      <p className="truncate text-xs text-ink-soft">{Object.values(i.variant).join(" · ") || p.tagline}</p>
                    </div>
                    <span className="text-sm font-bold text-ink tabular">{money(cartLinePrice(i))}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd className="font-semibold tabular">{money(subtotal)}</dd></div>
              {discountCode && <div className="flex justify-between text-success"><dt>Discount ({discountCode})</dt><dd className="font-semibold tabular">−{money(discountAmount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-ink-soft">Shipping</dt><dd className="font-semibold tabular">{shippingCost === 0 ? "Free" : money(shippingCost)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Tax (8%)</dt><dd className="font-semibold tabular">{money(tax)}</dd></div>
              <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-bold text-ink">Total</dt><dd className="font-black text-teal tabular">{money(total)}</dd></div>
            </dl>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-soft"><Lock size={13} /> Secure demo checkout — no real payment is processed.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
