import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Heart, MapPin, PawPrint, LogOut, CheckCircle2, ChevronRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { container } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Forms";
import { Avatar } from "@/components/ui/ProductImage";
import { money, formatDate } from "@/utils/format";
import { statusLabels, statusOrder } from "@/data/orders";
import { cn } from "@/utils/cn";
import type { OrderStatus } from "@/data/types";

const badge: Record<OrderStatus, string> = {
  received: "bg-butter text-teal",
  preparing: "bg-[#e9e3f4] text-[#5b4a8a]",
  ready: "bg-mint text-teal",
  "on-the-way": "bg-coral/15 text-coral-text",
  delivered: "bg-[#dff3e4] text-[#2e8b6a]",
};

export function OrdersList({ limit }: { limit?: number }) {
  const { orders } = useStore();
  const list = limit ? orders.slice(0, limit) : orders;
  if (!list.length) return <p className="text-sm text-ink-soft">No orders yet.</p>;
  return (
    <ul className="space-y-3">
      {list.map((o) => (
        <li key={o.id} className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-black/[0.03]">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex -space-x-2">
              {o.items.slice(0, 3).map((it) => (
                <img key={it.productId} src={it.image} alt="" className="h-11 w-11 rounded-xl object-cover ring-2 ring-white" />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink">{o.id}</p>
              <p className="text-xs text-ink-soft">{formatDate(o.createdAt)} · {o.items.length} item{o.items.length > 1 ? "s" : ""} · {money(o.total)}</p>
            </div>
            <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", badge[o.status])}>{statusLabels[o.status]}</span>
            <Link to={`/track-orders?id=${o.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-teal hover:text-coral-text">
              Track <ChevronRight size={14} />
            </Link>
          </div>
          <div className="mt-3 flex gap-1.5">
            {statusOrder.map((s, i) => (
              <span key={s} className={cn("h-1.5 flex-1 rounded-full", i <= statusOrder.indexOf(o.status) ? "bg-coral" : "bg-line")} />
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AccountPage({ section = "profile" }: { section?: "profile" | "orders" | "addresses" }) {
  const { user, login, logout, updateProfile, wishlist, pets, orders } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [address, setAddress] = useState({ line1: "418 Willow Lane", line2: "Apt 3B", city: "Portland", state: "OR", zip: "97205", country: "United States" });
  const [addressSaved, setAddressSaved] = useState(false);

  if (!user) {
    return (
      <div className={container + " py-16"}>
        <div className="mx-auto grid max-w-4xl gap-8 rounded-[32px] bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-10 lg:grid-cols-2">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-teal"><User size={26} /></span>
            <h1 className="mt-5 text-3xl font-black text-teal">Welcome back</h1>
            <p className="mt-2 text-ink-soft">Sign in to see your orders, wishlist and pet profiles. This is a demo account — any email works and nothing is sent anywhere.</p>
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Enter a valid email address.");
                setError("");
                login(email, name || undefined);
              }}
            >
              <Field label="Email" required error={error}><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" invalid={!!error} /></Field>
              <Field label="Name (optional)" hint="Only used to greet you"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jamie Carter" /></Field>
              <Button type="submit" className="w-full" icon={<User size={16} />}>Sign in to demo account</Button>
            </form>
          </div>
          <div className="rounded-3xl bg-mint/60 p-6">
            <h2 className="font-display text-xl font-extrabold text-teal">What you'll find inside</h2>
            <ul className="mt-4 space-y-3">
              {[
                [Package, "Order history", "Every order with live tracking"],
                [Heart, "Wishlist", "Saved products, ready to move to your bag"],
                [PawPrint, "Pet profiles", "Personalised picks for every pet"],
                [MapPin, "Addresses", "Faster checkout next time"],
              ].map(([I, t, s]) => {
                const Icon = I as typeof User;
                return (
                  <li key={t as string} className="flex items-center gap-3 text-sm text-ink"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal"><Icon size={16} /></span><span><strong>{t as string}</strong> · {s as string}</span></li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "orders", label: `Orders (${orders.length})`, icon: Package },
    { id: "pets", label: `Pets (${pets.length})`, icon: PawPrint, to: "/pets" },
    { id: "wishlist", label: `Wishlist (${wishlist.length})`, icon: Heart, to: "/wishlist" },
    { id: "addresses", label: "Addresses", icon: MapPin },
  ];
  const active = section;

  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
        <Avatar name={user.name} size={64} color="#174E48" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Signed in</p>
          <h1 className="truncate text-2xl font-extrabold text-teal">Hello, {user.name.split(" ")[0]}!</h1>
          <p className="text-sm text-ink-soft">{user.email} · Demo account</p>
        </div>
        <Button variant="outline" size="sm" icon={<LogOut size={14} />} onClick={() => { logout(); navigate("/"); }}>Sign out</Button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {tabs.map((t) => {
            const isActive = t.id === active || (active === "orders" && t.id === "orders");
            const content = (
              <>
                <t.icon size={16} /> {t.label}
              </>
            );
            const cls = cn("flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition lg:rounded-xl", isActive ? "bg-teal text-white" : "bg-white text-ink shadow-card lg:bg-transparent lg:shadow-none lg:hover:bg-mint lg:hover:text-teal");
            return t.to ? (
              <Link key={t.id} to={t.to} className={cls}>{content}</Link>
            ) : (
              <Link key={t.id} to={t.id === "orders" ? "/account/orders" : t.id === "addresses" ? "/account/addresses" : "/account"} className={cls}>{content}</Link>
            );
          })}
        </nav>

        <div className="space-y-6">
          {active === "profile" && (
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
              <h2 className="text-2xl font-extrabold text-teal">Your profile</h2>
              <p className="mt-1 text-sm text-ink-soft">Update your details below. Stored only in this browser.</p>
              <form
                className="mt-6 grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const p = profile ?? { name: user.name, email: user.email };
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) return;
                  updateProfile(p);
                  setSaved(true);
                }}
              >
                <Field label="Full name"><Input value={(profile ?? user).name} onChange={(e) => { setProfile({ ...(profile ?? user), name: e.target.value }); setSaved(false); }} /></Field>
                <Field label="Email"><Input type="email" value={(profile ?? user).email} onChange={(e) => { setProfile({ ...(profile ?? user), email: e.target.value }); setSaved(false); }} /></Field>
                <div className="sm:col-span-2 flex items-center gap-4">
                  <Button type="submit" icon={saved ? <CheckCircle2 size={16} /> : undefined}>{saved ? "Saved" : "Save changes"}</Button>
                  {saved && <span className="text-sm font-semibold text-success">Profile updated</span>}
                </div>
              </form>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6 text-center">
                {[["Orders", orders.length], ["Pets", pets.length], ["Saved", wishlist.length]].map(([l, v]) => (
                  <div key={l as string} className="rounded-2xl bg-cream p-3">
                    <p className="font-display text-2xl font-black text-teal">{v}</p>
                    <p className="text-xs text-ink-soft">{l as string}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {active === "orders" && (
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
              <h2 className="text-2xl font-extrabold text-teal">Order history</h2>
              <p className="mt-1 text-sm text-ink-soft">Demo orders plus anything you place through this checkout.</p>
              <div className="mt-5">
                <OrdersList />
              </div>
              <Button to="/track-orders" variant="outline" size="sm" className="mt-5" icon={<ShoppingBag size={14} />}>Open tracking</Button>
            </div>
          )}
          {active === "addresses" && (
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
              <h2 className="text-2xl font-extrabold text-teal">Saved address</h2>
              <p className="mt-1 text-sm text-ink-soft">Used to pre-fill checkout in this demo.</p>
              <form
                className="mt-5 grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setAddressSaved(true);
                }}
              >
                <Field label="Street address" className="sm:col-span-2"><Input value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} /></Field>
                <Field label="Apartment (optional)" className="sm:col-span-2"><Input value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} /></Field>
                <Field label="City"><Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} /></Field>
                <Field label="State"><Input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} /></Field>
                <Field label="ZIP"><Input value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} /></Field>
                <Field label="Country"><Select value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })}>{["United States", "Canada", "United Kingdom"].map((c) => <option key={c}>{c}</option>)}</Select></Field>
                <div className="sm:col-span-2"><Button type="submit" icon={addressSaved ? <CheckCircle2 size={16} /> : undefined}>{addressSaved ? "Address saved" : "Save address"}</Button></div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
