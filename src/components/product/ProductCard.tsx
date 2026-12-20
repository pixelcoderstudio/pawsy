import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Zap } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { defaultVariant } from "@/data/products";
import type { Product } from "@/data/types";
import { cn } from "@/utils/cn";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating, Price, ProductTags, Tag, tagClasses } from "@/components/ui/Primitives";

export function VariantPicker({
  product,
  value,
  onChange,
  compact,
}: {
  product: Product;
  value: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
  compact?: boolean;
}) {
  return (
    <div className="space-y-3">
      {product.variants?.map((v) => (
        <div key={v.name}>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-semibold text-ink">{v.name}</span>
            <span className="text-ink-soft">{value[v.name]}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {v.options.map((o) => {
              const active = value[v.name] === o;
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => onChange({ ...value, [v.name]: o })}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 text-sm font-semibold transition",
                    compact ? "py-1.5" : "py-2",
                    active ? "border-teal bg-teal text-white shadow-sm" : "border-line bg-white text-ink hover:border-teal hover:text-teal",
                  )}
                >
                  {o}
                  {v.priceDelta?.[o] ? <span className={cn("ml-1 text-xs", active ? "text-butter" : "text-ink-soft")}>+${v.priceDelta[o]}</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function QuickView() {
  const { quickView: product, closeQuickView, addToCart, inWishlist, toggleWishlist } = useStore();
  const navigate = useNavigate();
  const [variant, setVariant] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const current = product ? { ...defaultVariant(product), ...variant } : {};
  const price = product
    ? product.variants?.reduce((sum, v) => {
        const d = v.priceDelta?.[current[v.name]];
        return d ? sum + d : sum;
      }, product.price) ?? product.price
    : 0;

  if (!product) return null;

  return (
    <div className="grid gap-0 sm:grid-cols-2">
      <ProductImage src={product.image} alt={product.name} className="aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[420px]" priority />
      <div className="p-6 sm:p-7">
        <ProductTags product={product} />
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{product.brand}</p>
        <h3 className="mt-1.5 pr-8 font-display text-2xl font-extrabold leading-tight text-teal">{product.name}</h3>
        <div className="mt-2 flex items-center gap-3">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <Price product={{ ...product, price }} className="mt-3" size="lg" />
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{product.description}</p>
        <div className="mt-5">
          <VariantPicker product={product} value={current} onChange={setVariant} />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <div className="rounded-full border border-line bg-white px-2 py-1 text-sm font-bold text-ink tabular">Qty {qty}</div>
          <div className="flex gap-1">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-7 w-7 cursor-pointer rounded-full bg-sand text-ink hover:bg-mint">−</button>
            <button onClick={() => setQty(qty + 1)} className="h-7 w-7 cursor-pointer rounded-full bg-sand text-ink hover:bg-mint">+</button>
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <button
            onClick={() => {
              addToCart(product.id, current, qty);
            }}
            className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-coral font-bold text-white transition hover:bg-coral-dark"
          >
            <ShoppingBag size={18} /> Add to bag
          </button>
          <button
            onClick={() => {
              addToCart(product.id, current, qty, false);
              closeQuickView();
              navigate("/checkout");
            }}
            className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-teal font-bold text-white transition hover:bg-teal-dark"
          >
            <Zap size={18} /> Buy now
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <button onClick={() => toggleWishlist(product.id)} className="flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-coral-text">
            <Heart size={16} className={cn(inWishlist(product.id) && "fill-coral text-coral-text")} /> {inWishlist(product.id) ? "Saved" : "Save to wishlist"}
          </button>
          <button
            onClick={() => {
              closeQuickView();
              navigate(`/product/${product.slug}`);
            }}
            className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-teal hover:text-coral-text"
          >
            <Eye size={16} /> Full details
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductCard({ product, layout = "grid", index = 0 }: { product: Product; layout?: "grid" | "list"; index?: number }) {
  const { addToCart, openQuickView, inWishlist, toggleWishlist } = useStore();
  const liked = inWishlist(product.id);

  if (layout === "list") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index, 8) * 0.04 }}
        className="group grid gap-5 rounded-3xl bg-white p-4 shadow-card ring-1 ring-black/[0.03] transition hover:shadow-lift sm:grid-cols-[220px_1fr] sm:p-5"
      >
        <Link to={`/product/${product.slug}`} className="relative overflow-hidden rounded-2xl">
          <ProductImage src={product.image} alt={product.name} className="aspect-square" imgClassName="transition duration-500 group-hover:scale-105" />
          <ProductTags product={product} className="absolute top-3 left-3" />
        </Link>
        <div className="flex flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{product.brand}</p>
          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-1 text-xl font-extrabold text-teal hover:text-coral-text">{product.name}</h3>
          </Link>
          <div className="mt-1.5 flex items-center gap-3">
            <Rating value={product.rating} count={product.reviewCount} />
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{product.description}</p>
          <Price product={product} className="mt-3" />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button onClick={() => (product.variants?.length ? openQuickView(product) : addToCart(product.id, defaultVariant(product), 1, false))} className="flex h-10 cursor-pointer items-center gap-2 rounded-full bg-coral px-5 text-sm font-bold text-white hover:bg-coral-dark">
              <ShoppingBag size={16} /> {product.variants?.length ? "Choose options" : "Add to bag"}
            </button>
            <button onClick={() => openQuickView(product)} className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-teal hover:bg-mint">
              <Eye size={16} /> Quick view
            </button>
            <button onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line hover:bg-mint">
              <Heart size={16} className={cn("transition", liked && "fill-coral text-coral-text")} />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.4 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03] transition-shadow duration-300 hover:shadow-lift"
    >
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <ProductImage src={product.image} alt={product.name} className="h-full w-full" imgClassName="transition duration-500 ease-out group-hover:scale-[1.06]" />
        <ProductTags product={product} className="absolute top-3 left-3" />
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:bg-white"
        >
          <Heart size={16} className={cn("transition", liked && "fill-coral text-coral-text")} />
        </motion.button>
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              openQuickView(product);
            }}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white/95 text-sm font-bold text-teal shadow-lift hover:bg-white"
          >
            <Eye size={16} /> Quick view
          </button>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">{product.brand}</p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 font-display text-[17px] font-bold leading-snug text-teal hover:text-coral-text">{product.name}</h3>
        </Link>
        <Rating value={product.rating} count={product.reviewCount} size={13} className="mt-1.5" />
        <div className="mt-auto flex items-end justify-between pt-3">
          <Price product={product} size="sm" />
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => (product.variants?.length ? openQuickView(product) : addToCart(product.id, defaultVariant(product), 1, false))}
            aria-label={product.variants?.length ? "Choose options" : "Add to bag"}
            title={product.variants?.length ? "Choose options" : "Add to bag"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-mint text-teal transition hover:bg-teal hover:text-white"
          >
            <ShoppingBag size={15} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export { Tag, tagClasses };
