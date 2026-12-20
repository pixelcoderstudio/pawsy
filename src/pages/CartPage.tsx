import { ShoppingBag, Trash2, Lock, RotateCcw, ArrowRight, CreditCard, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { productBySlug, products } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { container, SectionHeading } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductCard } from "@/components/product/ProductCard";
import { QuantityStepper, EmptyState } from "@/components/ui/Forms";
import { FreeShippingMeter } from "@/components/cart/CartDrawer";
import { DiscountBox } from "./WishlistPage";
import { money } from "@/utils/format";
import { AnimatePresence, motion } from "framer-motion";

export default function CartPage() {
  const { cart, cartLinePrice, updateQuantity, removeFromCart, changeVariant, subtotal, shipping, tax, total, discountCode, discountAmount, clearCart } = useStore();
  const suggestions = products.filter((p) => !cart.some((c) => c.productId === p.id) && p.popularity > 85).slice(0, 4);

  return (
    <div className={container + " py-10 lg:py-14"}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Almost there</span>
      <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">Your shopping bag</h1>

      {cart.length === 0 ? (
        <EmptyState className="mt-10" icon={<ShoppingBag size={34} />} title="Your bag is empty" text="Fill it with something your best friend will love — treats absolutely count as essentials." action={{ to: "/shop", label: "Start shopping" }} />
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-ink-soft">
                <strong className="text-ink">{cart.length}</strong> {cart.length === 1 ? "item" : "items"} in your bag
              </p>
              <button onClick={clearCart} className="cursor-pointer text-sm font-semibold text-ink-soft hover:text-danger">
                Clear bag
              </button>
            </div>
            <ul className="space-y-4">
              <AnimatePresence initial={false}>
                {cart.map((item) => {
                  const p = productBySlug(item.productId);
                  if (!p) return null;
                  return (
                    <motion.li key={item.lineId} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }} className="grid gap-5 rounded-3xl bg-white p-4 shadow-card ring-1 ring-black/[0.03] sm:grid-cols-[140px_1fr_auto] sm:p-5">
                      <Link to={`/product/${p.slug}`}>
                        <ProductImage src={p.image} alt={p.name} className="aspect-square w-full rounded-2xl sm:w-[140px]" />
                      </Link>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{p.brand}</p>
                        <Link to={`/product/${p.slug}`} className="block text-lg font-extrabold leading-snug text-teal hover:text-coral-text">
                          {p.name}
                        </Link>
                        <div className="mt-3 space-y-2">
                          {p.variants?.map((v) => (
                            <div key={v.name} className="flex items-center gap-2 text-sm">
                              <span className="w-14 text-ink-soft">{v.name}</span>
                              <div className="w-40">
                                <select value={item.variant[v.name] ?? ""} onChange={(e) => changeVariant(item.lineId, { ...item.variant, [v.name]: e.target.value })} className="h-9 w-full cursor-pointer rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink focus:border-teal focus:outline-none">
                                  {v.options.map((o) => (
                                    <option key={o}>
                                      {o}
                                      {v.priceDelta?.[o] ? ` (+$${v.priceDelta[o]})` : ""}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <QuantityStepper value={item.quantity} onChange={(q) => updateQuantity(item.lineId, q)} />
                          <button onClick={() => removeFromCart(item.lineId)} className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-ink-soft hover:text-danger">
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                      <div className="text-right sm:pt-1">
                        {item.discountPct ? <p className="text-[10px] font-bold text-coral-text">Bundle −{item.discountPct}%</p> : null}
                        <p className="text-xl font-black text-teal tabular">{money(cartLinePrice(item))}</p>
                        {item.quantity > 1 && <p className="text-xs text-ink-soft">{money(cartLinePrice(item) / item.quantity)} each</p>}
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            <Link to="/shop" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-coral-text">
              ← Continue shopping
            </Link>
          </div>

          <aside className="lg:sticky lg:top-[140px] lg:self-start">
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
              <h2 className="font-display text-xl font-extrabold text-teal">Order summary</h2>
              <FreeShippingMeter className="mt-4" />
              <div className="mt-5">
                <DiscountBox />
              </div>
              <dl className="mt-5 space-y-2.5 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="font-semibold tabular">{money(subtotal)}</dd>
                </div>
                {discountCode && (
                  <div className="flex justify-between text-success">
                    <dt>Discount ({discountCode})</dt>
                    <dd className="font-semibold tabular">−{money(discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Shipping (standard)</dt>
                  <dd className="font-semibold tabular">{shipping === 0 ? "Free" : money(shipping)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Estimated tax (8%)</dt>
                  <dd className="font-semibold tabular">{money(tax)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-lg">
                  <dt className="font-bold text-ink">Estimated total</dt>
                  <dd className="font-black text-teal tabular">{money(total)}</dd>
                </div>
              </dl>
              <Button to="/checkout" size="lg" className="mt-5 w-full" iconRight={<ArrowRight size={16} />}>
                Proceed to checkout
              </Button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-soft">
                <Lock size={13} /> Secure demo checkout · <CreditCard size={13} /> No real payment
              </p>
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-mint/60 px-3 py-2 text-xs font-bold text-teal">
                <PawPrint size={14} /> You'll earn <strong className="text-ink">{Math.floor(total)} Paw Points</strong> with this order
              </p>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-ink-soft">
                <RotateCcw size={13} /> 30-day Happy Pet returns
              </p>
            </div>
          </aside>
        </div>
      )}

      {cart.length > 0 && (
        <section className="mt-16">
          <SectionHeading eyebrow="Complete the care" title="You may also like" action={{ to: "/shop", label: "Shop all" }} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {suggestions.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
