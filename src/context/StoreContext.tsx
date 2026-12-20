import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { priceFor, productBySlug, products } from "@/data/products";
import { sampleOrders } from "@/data/orders";
import type { CartItem, DietaryTag, Order, Pet, Product } from "@/data/types";
import { uid } from "@/utils/format";

export const FREE_SHIPPING_THRESHOLD = 49;
export const STANDARD_SHIPPING = 5.95;
export const EXPRESS_SHIPPING = 9.95;
export const TAX_RATE = 0.08;

export const DISCOUNT_CODES = {
  PAWSY10: { type: "percent", value: 10, label: "10% off your order" },
  WELCOME15: { type: "percent", value: 15, label: "15% off your first order" },
  FREESHIP: { type: "shipping", value: 0, label: "Free shipping" },
} as const;
export type DiscountCode = keyof typeof DISCOUNT_CODES;

const KEYS = {
  cart: "pawsy:cart",
  wishlist: "pawsy:wishlist",
  pets: "pawsy:pets",
  activePet: "pawsy:activePet",
  orders: "pawsy:orders",
  recent: "pawsy:recent",
  user: "pawsy:user",
  discount: "pawsy:discount",
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function persist(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

const round = (n: number) => Math.round(n * 100) / 100;

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}

interface User {
  name: string;
  email: string;
}

interface StoreValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountCode: DiscountCode | null;
  discountAmount: number;
  shipping: number;
  tax: number;
  total: number;
  addToCart: (productId: string, variant?: Record<string, string>, quantity?: number, open?: boolean, discountPct?: number) => void;
  removeFromCart: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  changeVariant: (lineId: string, variant: Record<string, string>) => void;
  clearCart: () => void;
  applyDiscount: (code: string) => boolean;
  removeDiscount: () => void;
  cartLinePrice: (item: CartItem) => number;

  wishlist: string[];
  toggleWishlist: (productId: string) => boolean;
  inWishlist: (productId: string) => boolean;
  moveToCart: (productId: string) => void;

  pets: Pet[];
  activePetId: string | null;
  activePet: Pet | null;
  addPet: (pet: Omit<Pet, "id">) => void;
  updatePet: (pet: Pet) => void;
  removePet: (id: string) => void;
  setActivePet: (id: string | null) => void;
  recommendForPet: (pet: Pet | null, count?: number) => Product[];

  orders: Order[];
  placeOrder: (input: Omit<Order, "id" | "createdAt" | "status" | "history">) => Order;
  advanceOrder: (id: string) => void;

  recentlyViewed: string[];
  trackViewed: (productId: string) => void;

  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateProfile: (user: User) => void;

  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quickView: Product | null;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;

  toasts: Toast[];
  toast: (message: string, type?: Toast["type"]) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => load(KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => load(KEYS.wishlist, []));
  const [pets, setPets] = useState<Pet[]>(() => load(KEYS.pets, []));
  const [activePetId, setActivePetId] = useState<string | null>(() => load(KEYS.activePet, null));
  const [orders, setOrders] = useState<Order[]>(() => load(KEYS.orders, sampleOrders));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => load(KEYS.recent, []));
  const [user, setUser] = useState<User | null>(() => load(KEYS.user, null));
  const [discountCode, setDiscountCode] = useState<DiscountCode | null>(() => load(KEYS.discount, null));
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => persist(KEYS.cart, cart), [cart]);
  useEffect(() => persist(KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => persist(KEYS.pets, pets), [pets]);
  useEffect(() => persist(KEYS.activePet, activePetId), [activePetId]);
  useEffect(() => persist(KEYS.orders, orders), [orders]);
  useEffect(() => persist(KEYS.recent, recentlyViewed), [recentlyViewed]);
  useEffect(() => persist(KEYS.user, user), [user]);
  useEffect(() => persist(KEYS.discount, discountCode), [discountCode]);

  const toast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = uid();
    setToasts((t) => [...t.slice(-2), { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  const dismissToast = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const cartLinePrice = useCallback((item: CartItem) => {
    const p = productBySlug(item.productId);
    return p ? round(priceFor(p, item.variant) * (1 - (item.discountPct ?? 0) / 100)) * item.quantity : 0;
  }, []);

  const subtotal = useMemo(() => round(cart.reduce((s, i) => s + cartLinePrice(i), 0)), [cart, cartLinePrice]);
  const discountAmount = useMemo(() => {
    if (!discountCode) return 0;
    const d = DISCOUNT_CODES[discountCode];
    return d.type === "percent" ? round((subtotal * d.value) / 100) : 0;
  }, [discountCode, subtotal]);
  const shipping = useMemo(() => {
    if (cart.length === 0) return 0;
    if (discountCode === "FREESHIP") return 0;
    return subtotal - discountAmount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  }, [cart.length, discountCode, discountAmount, subtotal]);
  const tax = useMemo(() => round((subtotal - discountAmount) * TAX_RATE), [subtotal, discountAmount]);
  const total = round(subtotal - discountAmount + shipping + tax);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addToCart = useCallback(
    (productId: string, variant: Record<string, string> = {}, quantity = 1, open = true, discountPct?: number) => {
      const product = productBySlug(productId);
      if (!product) return;
      setCart((prev) => {
        const existing = prev.find(
          (i) => i.productId === productId && JSON.stringify(i.variant) === JSON.stringify(variant) && (i.discountPct ?? 0) === (discountPct ?? 0),
        );
        if (existing) {
          return prev.map((i) => (i.lineId === existing.lineId ? { ...i, quantity: Math.min(i.quantity + quantity, 99) } : i));
        }
        return [...prev, { lineId: uid(), productId, variant, quantity, discountPct }];
      });
      toast(`${product.name.split(" ").slice(0, 4).join(" ")}… added to your bag`);
      if (open) {
        setQuickView(null);
        setCartOpen(true);
      }
    },
    [toast],
  );

  const removeFromCart = useCallback((lineId: string) => setCart((p) => p.filter((i) => i.lineId !== lineId)), []);
  const updateQuantity = useCallback(
    (lineId: string, quantity: number) =>
      setCart((p) => p.map((i) => (i.lineId === lineId ? { ...i, quantity: Math.max(1, Math.min(99, quantity)) } : i))),
    [],
  );
  const changeVariant = useCallback((lineId: string, variant: Record<string, string>) =>
    setCart((p) => p.map((i) => (i.lineId === lineId ? { ...i, variant } : i))),
  []);
  const clearCart = useCallback(() => {
    setCart([]);
    setDiscountCode(null);
  }, []);

  const applyDiscount = useCallback(
    (code: string): boolean => {
      const key = code.trim().toUpperCase() as DiscountCode;
      if (DISCOUNT_CODES[key]) {
        setDiscountCode(key);
        toast(`Code ${key} applied — ${DISCOUNT_CODES[key].label}`, "success");
        return true;
      }
      toast("That code isn't valid. Try PAWSY10 or WELCOME15.", "error");
      return false;
    },
    [toast],
  );
  const removeDiscount = useCallback(() => setDiscountCode(null), []);

  const toggleWishlist = useCallback(
    (productId: string): boolean => {
      const product = productBySlug(productId);
      const exists = wishlist.includes(productId);
      setWishlist((w) => (exists ? w.filter((id) => id !== productId) : [...w, productId]));
      toast(exists ? `${product?.name ?? "Item"} removed from wishlist` : `${product?.name ?? "Item"} saved to wishlist`, exists ? "info" : "success");
      return !exists;
    },
    [wishlist, toast],
  );
  const inWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);
  const moveToCart = useCallback(
    (productId: string) => {
      const product = productBySlug(productId);
      if (!product) return;
      const dv: Record<string, string> = {};
      product.variants?.forEach((v) => (dv[v.name] = v.options[0]));
      addToCart(productId, dv, 1, false);
      setWishlist((w) => w.filter((id) => id !== productId));
      setCartOpen(true);
    },
    [addToCart],
  );

  const addPet = useCallback(
    (pet: Omit<Pet, "id">) => {
      const id = uid();
      setPets((p) => [...p, { ...pet, id }]);
      setActivePetId(id);
      toast(`${pet.name}'s profile is ready`);
    },
    [toast],
  );
  const updatePet = useCallback((pet: Pet) => setPets((p) => p.map((x) => (x.id === pet.id ? pet : x))), []);
  const removePet = useCallback(
    (id: string) => {
      setPets((p) => p.filter((x) => x.id !== id));
      setActivePetId((cur) => (cur === id ? null : cur));
      toast("Pet profile removed", "info");
    },
    [toast],
  );

  const recommendForPet = useCallback((pet: Pet | null, count = 8) => {
    if (!pet) return products.filter((p) => p.tags.includes("Bestseller")).slice(0, count);
    const scored = products
      .filter((p) => p.petType.includes(pet.type))
      .map((p) => {
        let score = p.popularity;
        if (pet.favoriteCategory && p.category === pet.favoriteCategory) score += 40;
        if (pet.dietary.length && p.dietary?.some((d) => pet.dietary.includes(d))) score += 30;
        if (pet.ageYears >= 7 && p.dietary?.includes("senior")) score += 25;
        if (pet.ageYears === 0 && (p.dietary?.includes("puppy") || p.dietary?.includes("kitten"))) score += 25;
        return { p, score };
      })
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, count).map((s) => s.p);
  }, []);

  const placeOrder = useCallback(
    (input: Omit<Order, "id" | "createdAt" | "status" | "history">) => {
      const now = new Date().toISOString();
      const order: Order = { ...input, id: `PAW-${Math.floor(10000 + Math.random() * 89999)}`, createdAt: now, status: "received", history: [{ status: "received", at: now }] };
      setOrders((o) => [order, ...o]);
      setCart([]);
      setDiscountCode(null);
      return order;
    },
    [],
  );

  const advanceOrder = useCallback(
    (id: string) =>
      setOrders((o) =>
        o.map((order) => {
          if (order.id !== id || order.status === "delivered") return order;
          const idx = ["received", "preparing", "ready", "on-the-way", "delivered"].indexOf(order.status);
          const next = (["received", "preparing", "ready", "on-the-way", "delivered"] as const)[idx + 1];
          return { ...order, status: next, history: [...order.history, { status: next, at: new Date().toISOString() }] };
        }),
      ),
    [],
  );

  const trackViewed = useCallback(
    (productId: string) => setRecentlyViewed((r) => [productId, ...r.filter((id) => id !== productId)].slice(0, 8)),
    [],
  );

  const login = useCallback(
    (email: string, name?: string) => {
      const derived = name || email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      setUser({ name: derived, email });
      toast(`Welcome back, ${derived.split(" ")[0]}!`);
    },
    [toast],
  );
  const logout = useCallback(() => {
    setUser(null);
    toast("You've been signed out", "info");
  }, [toast]);
  const updateProfile = useCallback((u: User) => {
    setUser(u);
  }, []);

  const activePet = useMemo(() => pets.find((p) => p.id === activePetId) ?? pets[0] ?? null, [pets, activePetId]);

  const value: StoreValue = {
    cart,
    cartCount,
    subtotal,
    discountCode,
    discountAmount,
    shipping,
    tax,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    changeVariant,
    clearCart,
    applyDiscount,
    removeDiscount,
    cartLinePrice,
    wishlist,
    toggleWishlist,
    inWishlist,
    moveToCart,
    pets,
    activePetId,
    activePet,
    addPet,
    updatePet,
    removePet,
    setActivePet: setActivePetId,
    recommendForPet,
    orders,
    placeOrder,
    advanceOrder,
    recentlyViewed,
    trackViewed,
    user,
    login,
    logout,
    updateProfile,
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    quickView,
    openQuickView: (p) => setQuickView(p),
    closeQuickView: () => setQuickView(null),
    toasts,
    toast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export const dietaryOptions: { value: DietaryTag; label: string }[] = [
  { value: "grain-free", label: "Grain-free" },
  { value: "high-protein", label: "High-protein" },
  { value: "limited-ingredient", label: "Limited ingredient" },
  { value: "chicken-free", label: "Chicken-free" },
  { value: "fish-free", label: "Fish-free" },
  { value: "natural", label: "Natural only" },
];
