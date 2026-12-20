import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnnouncementBar, Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Toaster } from "@/components/ui/Toaster";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickView } from "@/components/product/ProductCard";

const titles: Record<string, string> = {
  "/": "Pawsy — Because Every Paw Deserves the Best",
  "/shop": "Shop All · Pawsy",
  "/bundles": "Bundles & Subscriptions · Pawsy",
  "/pets": "Pet Profiles · Pawsy",
  "/wishlist": "Your Wishlist · Pawsy",
  "/cart": "Your Bag · Pawsy",
  "/checkout": "Checkout · Pawsy",
  "/track-orders": "Track Your Order · Pawsy",
  "/journal": "Pet Care Journal · Pawsy",
  "/about": "About Pawsy",
  "/contact": "Contact Us · Pawsy",
  "/faq": "FAQ · Pawsy",
  "/shipping-returns": "Shipping & Returns · Pawsy",
  "/account": "Your Account · Pawsy",
  "/account/orders": "Order History · Pawsy",
  "/account/addresses": "Addresses · Pawsy",
  "/privacy": "Privacy Policy · Pawsy",
  "/terms": "Terms & Conditions · Pawsy",
};

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, search, hash]);
  return null;
}

function BackToTop() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (pathname.startsWith("/product")) return null;
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 left-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-teal text-white shadow-lift transition hover:bg-coral"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Layout() {
  const location = useLocation();
  useEffect(() => {
    document.title = titles[location.pathname] ?? "Pawsy";
  }, [location.pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease: "easeOut" }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      {location.pathname.startsWith("/product") ? <div className="pb-24 md:pb-0"><Footer /></div> : <Footer />}
      <CartDrawer />
      <QuickView />
      <Toaster />
      <BackToTop />
      <ScrollToTop />
    </div>
  );
}
