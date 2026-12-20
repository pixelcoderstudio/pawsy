import { useEffect, useRef, useState } from "react";
import { PawPrint } from "lucide-react";
import { cn } from "@/utils/cn";
import { hdFor } from "@/data/images";

export function ProductImage({
  src,
  alt,
  className,
  imgClassName,
  priority,
  hd,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Lazily upgrade to a higher-resolution remote image when online. */
  hd?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [hdSrc, setHdSrc] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
    setHdSrc(null);
  }, [src]);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  useEffect(() => {
    if (!hd || typeof Image === "undefined") return;
    const target = hdFor(src);
    if (!target) return;
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (alive) setHdSrc(target);
    };
    img.src = target;
    return () => {
      alive = false;
    };
  }, [hd, src]);

  const display = hdSrc ?? src;

  return (
    <div className={cn("relative overflow-hidden", !loaded && !failed ? "skeleton" : "bg-sand", className)}>
      {failed || !src ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-mint via-cream to-butter p-4 text-center text-teal">
          <PawPrint className="h-10 w-10 opacity-60" />
          <span className="text-xs font-bold uppercase tracking-wider opacity-70">{alt}</span>
        </div>
      ) : (
        <img
          ref={ref}
          src={display}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (hdSrc) setHdSrc(null);
            else setFailed(true);
          }}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", imgClassName)}
        />
      )}
    </div>
  );
}

export function Avatar({ name, color = "teal", size = 40, className }: { name: string; color?: string; size?: number; className?: string }) {
  const parts = name.split(" ").filter(Boolean);
  const init = (parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "");
  return (
    <div
      className={cn("flex shrink-0 items-center justify-center rounded-full font-extrabold text-white", className)}
      style={{ width: size, height: size, background: color, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      {init.toUpperCase()}
    </div>
  );
}

export const avatarPalette = ["#174E48", "#FF806B", "#2E8B6A", "#D9A441", "#6C8EAD", "#B86B85"];
