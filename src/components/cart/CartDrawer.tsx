import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, ArrowRight, Truck } from "lucide-react";
import { useStore, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from "@/context/StoreContext";
import { productBySlug } from "@/data/products";
import { money } from "@/utils/format";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Overlay";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuantityStepper } from "@/components/ui/Forms";

export function FreeShippingMeter({ className }: { className?: string }) {
  const { subtotal } = useStore();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className={className}>
      <div className="flex items-center gap-2 text-sm">
        <Truck size={18} className="text-teal" />
        {remaining > 0 ? (
          <span className="text-ink-soft">
            You're <strong className="text-ink">{money(remaining)}</strong> away from free shipping
          </span>
        ) : (
          <span className="font-semibold text-success">You've unlocked free shipping!</span>
        )}
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-mint-deep to-success" animate={{ width: `${pct}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, closeCart, cartCount, subtotal, shipping, updateQuantity, removeFromCart, changeVariant, cartLinePrice } = useStore();
  const navigate = useNavigate();
  return (
    <Drawer open={cartOpen} onClose={closeCart}>
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-teal">
          <ShoppingBag size={20} /> Your bag <span className="text-sm font-semibold text-ink-soft">({cartCount} items)</span>
        </h3>
        <button onClick={closeCart} className="text-sm font-semibold text-ink-soft hover:text-ink cursor-pointer">
          Close
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-mint text-teal">
            <ShoppingBag size={36} />
          </div>
          <h4 className="mt-6 text-xl font-extrabold text-teal">Your bag is empty</h4>
          <p className="mt-2 max-w-xs text-ink-soft">Fill it with something your best friend will love — treats count as essentials.</p>
          <Button to="/shop" className="mt-6" onClick={closeCart}>
            Start shopping
          </Button>
        </div>
      ) : (
        <>
          <div className="px-5 pt-4">
            <FreeShippingMeter />
          </div>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
            <AnimatePresence initial={false}>
              {cart.map((item) => {
                const p = productBySlug(item.productId);
                if (!p) return null;
                return (
                  <motion.li
                    key={item.lineId}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="flex gap-4 py-4"
                  >
                    <Link to={`/product/${p.slug}`} onClick={closeCart}>
                      <ProductImage src={p.image} alt={p.name} className="h-20 w-20 shrink-0 rounded-2xl" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link to={`/product/${p.slug}`} onClick={closeCart} className="line-clamp-2 text-sm font-bold text-ink hover:text-teal">
                          {p.name}
                        </Link>
                        <button onClick={() => removeFromCart(item.lineId)} className="cursor-pointer text-ink-soft transition hover:text-danger" aria-label="Remove">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {p.variants?.map((v) => (
                        <div key={v.name} className="mt-1.5 flex items-center gap-1.5 text-xs">
                          <span className="text-ink-soft">{v.name}:</span>
                          <select
                            value={item.variant[v.name] ?? ""}
                            onChange={(e) => changeVariant(item.lineId, { ...item.variant, [v.name]: e.target.value })}
                            className="cursor-pointer rounded-md border border-line bg-white px-1.5 py-0.5 text-xs font-semibold text-ink focus:outline-none"
                          >
                            {v.options.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                      <div className="mt-2 flex items-center justify-between">
                        <QuantityStepper size="sm" value={item.quantity} onChange={(q) => updateQuantity(item.lineId, q)} />
                        <span className="text-right">
                          {item.discountPct ? <span className="block text-[10px] font-bold text-coral-text">Bundle −{item.discountPct}%</span> : null}
                          <span className="block font-bold text-teal tabular">{money(cartLinePrice(item))}</span>
                        </span>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <div className="border-t border-line bg-white px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-soft">Subtotal</span>
                <span className="font-semibold text-ink tabular">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Shipping</span>
                <span className="font-semibold text-ink tabular">{shipping === 0 ? "Free" : money(STANDARD_SHIPPING)}</span>
              </div>
              <p className="text-xs text-ink-soft">Discount codes and taxes are calculated at checkout.</p>
            </div>
            <div className="mt-4 grid gap-2">
              <Button
                onClick={() => {
                  closeCart();
                  navigate("/checkout");
                }}
                iconRight={<ArrowRight size={16} />}
              >
                Checkout
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  closeCart();
                  navigate("/cart");
                }}
              >
                View bag
              </Button>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
}
