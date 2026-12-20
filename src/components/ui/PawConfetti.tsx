import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";

const colors = ["#FF806B", "#FFE6A3", "#DDF3E8", "#174E48", "#F3B23F", "#2E8B6A"];

/** A short burst of paw prints falling from the top of the viewport. */
export function PawConfetti({ count = 18 }: { count?: number }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 4800);
    return () => clearTimeout(t);
  }, []);
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: (i / count) * 100 + (Math.random() * 8 - 4),
        delay: Math.random() * 0.7,
        size: 12 + Math.random() * 16,
        rot: Math.random() * 360,
        drift: Math.random() * 80 - 40,
        dur: 2.4 + Math.random() * 1.2,
        color: colors[i % colors.length],
      })),
    [count],
  );
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -40, x: `${p.x}vw`, opacity: 0, rotate: p.rot }}
          animate={{ y: "110vh", x: `calc(${p.x}vw + ${p.drift}px)`, opacity: [0, 1, 1, 0], rotate: p.rot + 200 }}
          transition={{ duration: p.dur, delay: p.delay, ease: "easeIn" }}
          className="absolute top-0 left-0"
          style={{ color: p.color }}
        >
          <PawPrint size={p.size} className="fill-current" />
        </motion.span>
      ))}
    </div>
  );
}
