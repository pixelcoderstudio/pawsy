import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Toaster() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift ring-1 ring-black/5"
          >
            <span className="shrink-0">
              {t.type === "success" && <CheckCircle2 className="text-success" size={20} />}
              {t.type === "info" && <Info className="text-teal" size={20} />}
              {t.type === "error" && <XCircle className="text-danger" size={20} />}
            </span>
            <p className="flex-1 text-sm font-medium text-ink">{t.message}</p>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="cursor-pointer text-ink-soft hover:text-ink">
              <XCircle size={16} className="opacity-60" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
