import { Heart, ShoppingBag, Trash2, Tag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { products, productBySlug } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { container, Price, SectionHeading } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/ui/Forms";
import { money } from "@/utils/format";
import { useState } from "react";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveToCart } = useStore();
  const items = wishlist.map((id) => productBySlug(id)).filter((p): p is NonNullable<typeof p> => !!p);
  const suggestions = products.filter((p) => !wishlist.includes(p.id) && p.tags.includes("Bestseller")).slice(0, 4);
  return (
    <div className={container + " py-10 lg:py-14"}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Saved for later</span>
      <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">Your wishlist</h1>
      <p className="mt-2 text-ink-soft">{items.length === 0 ? "Nothing saved yet — tap the heart on any product to keep it here." : `${items.length} product${items.length > 1 ? "s" : ""} you love. Saved in this browser.`}</p>

      {items.length === 0 ? (
        <EmptyState className="mt-10" icon={<Heart size={34} />} title="Your wishlist is empty" text="When you find something your pet will adore, tap the heart to save it here for later." action={{ to: "/shop", label: "Discover products" }} />
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p.id} className="group flex gap-4 rounded-3xl bg-white p-4 shadow-card ring-1 ring-black/[0.03]">
              <ProductImage src={p.image} alt={p.name} className="h-28 w-28 shrink-0 rounded-2xl" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{p.brand}</p>
                <h3 className="mt-0.5 line-clamp-2 text-base font-extrabold leading-snug text-teal">{p.name}</h3>
                <Price product={p} className="mt-1" size="sm" />
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                  <Button size="sm" icon={<ShoppingBag size={13} />} onClick={() => moveToCart(p.id)}>Move to bag</Button>
                  <button onClick={() => toggleWishlist(p.id)} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-ink-soft hover:border-coral hover:bg-coral/10 hover:text-danger" aria-label="Remove from wishlist">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="mt-16">
        <SectionHeading eyebrow="You might also like" title="Popular right now" action={{ to: "/shop", label: "Shop all" }} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {suggestions.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function DiscountBox() {
  const { discountCode, applyDiscount, removeDiscount, discountAmount } = useStore();
  const [code, setCode] = useState("");
  return (
    <div className="rounded-2xl bg-cream p-4">
      {discountCode ? (
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-bold text-success">
            <Tag size={16} /> {discountCode} · −{money(discountAmount)}
          </span>
          <button onClick={removeDiscount} className="cursor-pointer text-xs font-semibold text-ink-soft underline hover:text-ink">Remove</button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyDiscount(code);
          }}
          className="flex gap-2"
        >
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Discount code" className="h-11 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-sm focus:border-teal focus:outline-none" />
          <Button type="submit" variant="secondary" size="sm">Apply</Button>
        </form>
      )}
      <p className="mt-2 text-xs text-ink-soft">
        Try <button className="font-bold text-teal underline" onClick={() => applyDiscount("PAWSY10")}>PAWSY10</button>, <button className="font-bold text-teal underline" onClick={() => applyDiscount("WELCOME15")}>WELCOME15</button> or <button className="font-bold text-teal underline" onClick={() => applyDiscount("FREESHIP")}>FREESHIP</button>.
      </p>
    </div>
  );
}


