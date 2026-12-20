import { Link } from "react-router-dom";
import { PawPrint, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Navbar";

const SocialIcon = ({ kind }: { kind: "ig" | "fb" | "yt" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {kind === "ig" && (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    )}
    {kind === "fb" && (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    )}
    {kind === "yt" && (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    )}
  </svg>
);

const columns = [
  {
    title: "Shop",
    links: [
      { to: "/shop", label: "All products" },
      { to: "/shop?category=dogs", label: "Dogs" },
      { to: "/shop?category=cats", label: "Cats" },
      { to: "/shop?category=small-pets", label: "Small Pets" },
      { to: "/shop?category=birds", label: "Birds" },
      { to: "/bundles", label: "Bundles & Subscriptions" },
    ],
  },
  {
    title: "Help",
    links: [
      { to: "/faq", label: "FAQ" },
      { to: "/shipping-returns", label: "Shipping & Returns" },
      { to: "/track-orders", label: "Track your order" },
      { to: "/contact", label: "Contact us" },
      { to: "/account/orders", label: "Order history" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Pawsy" },
      { to: "/about#story", label: "Our Story" },
      { to: "/journal", label: "Pet Care Journal" },
      { to: "/pets", label: "Pet Profiles" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/account", label: "Sign in / Account" },
      { to: "/wishlist", label: "Wishlist" },
      { to: "/cart", label: "Shopping bag" },
      { to: "/checkout", label: "Checkout" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="paw-pattern-light relative mt-24 bg-teal text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/75">
              Thoughtfully curated food, toys and care essentials for dogs, cats, small pets and birds. Vet-approved, pet-tested, and delivered with love.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/80">
              <a href="mailto:hello@pawsy.example" className="flex items-center gap-2 hover:text-butter">
                <Mail size={16} /> hello@pawsy.example
              </a>
              <a href="tel:+15035550142" className="flex items-center gap-2 hover:text-butter">
                <Phone size={16} /> (503) 555-0142
              </a>
              <span className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" /> 418 Willow Lane, Portland, OR
              </span>
            </div>
            <div className="mt-6 flex gap-2">
              {(["ig", "fb", "yt"] as const).map((k) => (
                <a key={k} href="#" onClick={(e) => e.preventDefault()} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-coral hover:text-white" aria-label="Social link">
                  <SocialIcon kind={k} />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-butter">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-[15px] text-white/80 transition hover:text-white hover:underline hover:underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"].map((p) => (
              <span key={p} className="rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-teal">
                {p}
              </span>
            ))}
            <span className="ml-2 text-xs text-white/60">Secure demo checkout — no real payments</span>
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} Pawsy. All rights reserved.</p>
        </div>

        <div className="mt-8 rounded-3xl bg-white/5 p-6 text-center ring-1 ring-white/10">
          <div className="flex items-center justify-center gap-2 text-butter">
            <PawPrint size={18} />
            <span className="font-display text-lg font-extrabold">Pawsy — Because Every Paw Deserves the Best.</span>
          </div>
          <p className="mt-2 text-sm text-white/60">Designed by PixelCoderStudio at Megamart.</p>
        </div>
      </div>
    </footer>
  );
}
