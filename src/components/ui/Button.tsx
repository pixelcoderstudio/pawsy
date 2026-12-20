import { motion, type HTMLMotionProps } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "dark" | "white" | "butter";
type Size = "sm" | "md" | "lg" | "icon";

interface Props extends Omit<HTMLMotionProps<"button">, "type" | "ref"> {
  variant?: Variant;
  size?: Size;
  to?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
  type?: "button" | "submit";
  loading?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "bg-coral text-white hover:bg-coral-dark shadow-[0_10px_24px_-10px_rgba(255,128,107,0.7)] hover:shadow-[0_14px_28px_-10px_rgba(255,128,107,0.8)] hover:-translate-y-0.5",
  secondary: "bg-teal text-white hover:bg-teal-dark",
  outline: "border-2 border-teal text-teal hover:bg-teal hover:text-white",
  ghost: "text-teal hover:bg-mint",
  dark: "bg-ink text-white hover:bg-teal-deep",
  white: "bg-white text-teal shadow-card hover:shadow-lift hover:-translate-y-0.5",
  butter: "bg-butter text-teal hover:bg-butter-deep",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-[52px] px-8 text-base",
  icon: "h-10 w-10",
};

export function Button({
  variant = "primary",
  size = "md",
  to,
  icon,
  iconRight,
  loading,
  className,
  children,
  type = "button",
  ...rest
}: Props) {
  const classes = cn(
    "inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 focus-visible:ring-2 focus-visible:ring-teal/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        icon
      )}
      {children}
      {iconRight}
    </>
  );
  if (to) {
    const { variant: _v, size: _s, icon: _i, iconRight: _ir, loading: _l, type: _t, ...linkRest } = rest as Props;
    void _v; void _s; void _i; void _ir; void _l; void _t;
    return (
      <Link to={to} className={classes} {...(linkRest as Record<string, unknown>)}>
        {content}
      </Link>
    );
  }
  return (
    <motion.button whileTap={{ scale: 0.97 }} type={type} className={classes} {...rest}>
      {content}
    </motion.button>
  );
}
