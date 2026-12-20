import { Link } from "react-router-dom";
import { ArrowLeft, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { container } from "@/components/ui/Primitives";
import { ProductImage } from "@/components/ui/ProductImage";
import { misc } from "@/data/images";

export function NotFoundPage() {
  return (
    <div className={container + " flex flex-col items-center py-20 text-center"}>
      <div className="relative">
        <ProductImage src={misc.kittens} alt="Curious kittens" className="h-44 w-44 rounded-full shadow-lift sm:h-56 sm:w-56" />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-coral px-4 py-1.5 font-display text-sm font-black text-white shadow-card">404</span>
      </div>
      <h1 className="mt-8 text-3xl font-black text-teal sm:text-4xl">This page chased a squirrel</h1>
      <p className="mt-3 max-w-md text-ink-soft">The page you're looking for doesn't exist or has moved. Let's get you back to something your pet will love.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to="/" icon={<Home size={16} />}>Back home</Button>
        <Button to="/shop" variant="outline" icon={<Search size={16} />}>Browse the shop</Button>
      </div>
      <Link to="/contact" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink-soft hover:text-teal">
        <ArrowLeft size={14} /> Report a broken link
      </Link>
    </div>
  );
}
