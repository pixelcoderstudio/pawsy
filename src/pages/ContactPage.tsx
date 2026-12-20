import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, CheckCircle2, MessageSquare } from "lucide-react";
import { container } from "@/components/ui/Primitives";
import { Field, Input, Select, Textarea } from "@/components/ui/Forms";
import { Button } from "@/components/ui/Button";

const topics = ["Order help", "Product question", "Returns & refunds", "Subscription demo", "Wholesale & partnerships", "Press", "Something else"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Order help", order: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) er.message = "A few more words help us help you (10+ characters).";
    setErrors(er);
    if (!Object.keys(er).length) setSent(true);
  };

  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Contact us</span>
        <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">We're here for you and your pet</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">Questions about an order, a product or which food is right for your furry friend? Our team replies within an hour on weekdays.</p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [Mail, "Email", "hello@pawsy.example"],
          [Phone, "Phone", "(503) 555-0142"],
          [MapPin, "Visit us", "418 Willow Lane, Portland, OR"],
          [Clock, "Hours", "Mon–Fri 9am–6pm PT"],
        ].map(([I, t, s]) => {
          const Icon = I as typeof Mail;
          return (
            <div key={t as string} className="rounded-3xl bg-white p-6 text-center shadow-card ring-1 ring-black/[0.03]">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal"><Icon size={22} /></span>
              <p className="mt-3 text-sm font-bold text-ink">{t as string}</p>
              <p className="mt-1 text-sm text-ink-soft">{s as string}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-success"><CheckCircle2 size={40} /></span>
              <h2 className="mt-5 text-2xl font-extrabold text-teal">Message sent — thank you, {form.name.split(" ")[0]}!</h2>
              <p className="mt-2 text-ink-soft">We've received your {form.topic.toLowerCase()} enquiry and will reply to {form.email} within one working hour. (Demo — no message is actually sent.)</p>
              <Button variant="outline" className="mt-6" onClick={() => { setSent(false); setForm({ name: "", email: "", topic: "Order help", order: "", message: "" }); }}>Send another message</Button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <h2 className="text-2xl font-extrabold text-teal">Send us a message</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" required error={errors.name}><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} invalid={!!errors.name} autoComplete="name" /></Field>
                <Field label="Email" required error={errors.email}><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} invalid={!!errors.email} autoComplete="email" /></Field>
                <Field label="Topic"><Select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>{topics.map((t) => <option key={t}>{t}</option>)}</Select></Field>
                <Field label="Order number (optional)" hint="If your question is about an order"><Input value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} placeholder="PAW-10317" /></Field>
              </div>
              <Field label="How can we help?" required error={errors.message}>
                <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us a little about your pet and what you need…" invalid={!!errors.message} />
              </Field>
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-xs text-ink-soft"><MessageSquare size={13} /> We typically reply within 1 hour on weekdays.</p>
                <Button type="submit" icon={<Mail size={16} />}>Send message</Button>
              </div>
            </form>
          )}
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl bg-mint/60 p-6">
            <h3 className="font-display text-lg font-extrabold text-teal">Quick answers</h3>
            <p className="mt-2 text-sm text-ink-soft">Most questions about shipping, returns and products are answered in our FAQ.</p>
            <Button to="/faq" variant="secondary" size="sm" className="mt-3">Browse the FAQ</Button>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
            <h3 className="font-display text-lg font-extrabold text-teal">Track an order</h3>
            <p className="mt-2 text-sm text-ink-soft">See exactly where your parcel is with our live tracking timeline.</p>
            <Button to="/track-orders" variant="outline" size="sm" className="mt-3">Track your order</Button>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
            <h3 className="font-display text-lg font-extrabold text-teal">Pet care advice</h3>
            <p className="mt-2 text-sm text-ink-soft">Vet-reviewed guides on nutrition, training and grooming.</p>
            <Button to="/journal" variant="ghost" size="sm" className="mt-3">Read the journal</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
