import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, PawPrint, Star } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { ProductTag } from "@/data/types";
import { money } from "@/utils/format";
import type { Product } from "@/data/types";

export const tagClasses: Record<ProductTag, string> = {
  Bestseller: "bg-butter text-teal",
  New: "bg-mint text-teal",
  Sale: "bg-coral text-white",
  "Vet Approved": "bg-teal text-white",
  Eco: "bg-[#dff3e4] text-[#2e8b6a]",
  "Staff Pick": "bg-ink text-white",
};

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider", className)}>
      {children}
    </span>
  );
}

export function ProductTags({ product, className }: { product: Product; className?: string }) {
  const tags = product.tags.slice(0, 2);
  if (!tags.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.map((t) => (
        <Tag key={t} className={tagClasses[t]}>
          {t}
        </Tag>
      ))}
    </div>
  );
}

export function Rating({ value, count, size = 14, className, showValue }: { value: number; count?: number; size?: number; className?: string; showValue?: boolean }) {
  const pct = `${(Math.max(0, Math.min(5, value)) / 5) * 100}%`;
  return (
    <div className={cn("flex items-center gap-1.5 text-sm", className)}>
      <div className="relative inline-flex leading-none" aria-label={`${value} out of 5 stars`}>
        <div className="flex gap-0.5 text-sand">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={size} className="fill-current" strokeWidth={0} />
          ))}
        </div>
        <div className="absolute inset-0 overflow-hidden" style={{ width: pct }}>
          <div className="flex gap-0.5 text-[#F3B23F]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={size} className="fill-current" strokeWidth={0} />
            ))}
          </div>
        </div>
      </div>
      {showValue && <span className="font-semibold text-ink">{value.toFixed(1)}</span>}
      {typeof count === "number" && <span className="text-ink-soft">({count.toLocaleString()})</span>}
    </div>
  );
}

export function Price({ product, className, size = "md" }: { product: Product; className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "text-base", md: "text-lg", lg: "text-2xl" };
  const pct = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className={cn("font-extrabold text-teal tabular", sizes[size])}>{money(product.price)}</span>
      {product.originalPrice && <span className="text-sm text-ink-soft line-through tabular">{money(product.originalPrice)}</span>}
      {pct > 0 && <span className="rounded-full bg-coral/10 px-2 py-0.5 text-xs font-bold text-coral-text">Save {pct}%</span>}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  centered,
  className,
  light,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: { to: string; label: string };
  centered?: boolean;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", centered && "items-center text-center", className)}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className={cn("max-w-2xl", centered && "mx-auto")}
      >
        {eyebrow && (
          <span className={cn("inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em]", light ? "text-butter" : "text-coral-text")}>
            <PawPrint size={14} />
            {eyebrow}
          </span>
        )}
        <h2 className={cn("mt-3 text-3xl font-extrabold sm:text-4xl", light ? "text-white" : "text-teal")}>{title}</h2>
        {subtitle && <p className={cn("mt-3 text-[17px] leading-relaxed", light ? "text-white/75" : "text-ink-soft")}>{subtitle}</p>}
      </motion.div>
      {action && (
        <Link
          to={action.to}
          className={cn(
            "group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold",
            light ? "text-white hover:text-butter" : "text-teal hover:text-coral-text",
          )}
        >
          {action.label}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
