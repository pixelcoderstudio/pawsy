import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { PawPrint, Minus, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Component, type ErrorInfo, type ReactNode as RN } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

export const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/60 transition focus:border-teal focus:ring-2 focus:ring-teal/15 focus:outline-none";

export function Field({
  label,
  error,
  hint,
  required,
  children,
  className,
}: {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      {label && (
        <span className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
          {required && <span className="text-coral-text"> *</span>}
        </span>
      )}
      {children}
      {error ? <span className="mt-1.5 block text-xs font-medium text-danger">{error}</span> : hint ? <span className="mt-1.5 block text-xs text-ink-soft">{hint}</span> : null}
    </label>
  );
}

export function Input({ className, invalid, ...rest }: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return <input className={cn(inputClass, invalid && "border-danger focus:border-danger focus:ring-danger/15", className)} {...rest} />;
}

export function Select({ className, invalid, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select className={cn(inputClass, "cursor-pointer appearance-none pr-10", invalid && "border-danger", className)} {...rest}>
        {children}
      </select>
      <svg className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export function Textarea({ className, invalid, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return <textarea className={cn(inputClass, "min-h-[120px] resize-y", invalid && "border-danger", className)} {...rest} />;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-8 w-8 text-sm" : "h-10 w-10";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn("flex cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-mint hover:text-teal disabled:cursor-not-allowed disabled:opacity-40", dim)}
      >
        <Minus size={14} />
      </button>
      <motion.span key={value} initial={{ scale: 0.8, opacity: 0.5 }} animate={{ scale: 1, opacity: 1 }} className={cn("w-9 text-center font-bold text-ink tabular", size === "sm" ? "text-sm" : "text-base")}>
        {value}
      </motion.span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn("flex cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-mint hover:text-teal disabled:cursor-not-allowed disabled:opacity-40", dim)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export function EmptyState({
  title,
  text,
  action,
  icon,
  className,
}: {
  title: string;
  text: string;
  action?: { to: string; label: string };
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-white px-6 py-14 text-center", className)}>
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal">{icon ?? <PawPrint size={34} />}</div>
      <h3 className="text-xl font-extrabold text-teal">{title}</h3>
      <p className="mt-2 max-w-sm text-ink-soft">{text}</p>
      {action && (
        <Link to={action.to} className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-coral px-6 py-3 text-sm font-bold text-white transition hover:bg-coral-dark">
          {action.label}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export class ErrorBoundary extends Component<{ children: RN }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Pawsy UI error:", error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal">
            <PawPrint size={36} />
          </div>
          <h1 className="text-2xl font-extrabold text-teal">Something went sideways</h1>
          <p className="mt-2 max-w-md text-ink-soft">An unexpected error occurred while rendering this page. Reloading usually fixes it — your bag and wishlist are safe.</p>
          <Button className="mt-6" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
