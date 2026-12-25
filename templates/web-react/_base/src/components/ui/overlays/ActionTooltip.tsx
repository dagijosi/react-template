import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";

export interface ActionTooltipProps {
  label: string;
  children: ReactNode;
  placement?: "top" | "bottom";
  className?: string;
}

export function ActionTooltip({
  label,
  children,
  placement = "top",
  className,
}: ActionTooltipProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; side: "top" | "bottom" }>({
    top: -9999,
    left: -9999,
    side: placement,
  });

  const measure = useCallback(() => {
    const el = triggerRef.current;
    const tip = tipRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const vv = window.visualViewport;
    const vw = vv?.width ?? window.innerWidth;
    const vh = vv?.height ?? window.innerHeight;
    const vTop = vv?.offsetTop ?? 0;
    const vLeft = vv?.offsetLeft ?? 0;

    const tipW = tip?.offsetWidth ?? 80;
    const tipH = tip?.offsetHeight ?? 28;
    const gap = 8;

    let side = placement;
    if (placement === "top" && rect.top - tipH - gap < vTop + 6) {
      side = "bottom";
    } else if (placement === "bottom" && rect.bottom + tipH + gap > vTop + vh - 6) {
      side = "top";
    }

    const top = side === "top" ? rect.top - tipH - gap : rect.bottom + gap;
    let left = rect.left + rect.width / 2 - tipW / 2;
    left = Math.max(vLeft + 8, Math.min(left, vLeft + vw - tipW - 8));

    setPos({ top, left, side });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open) return;
    measure();
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [open, measure]);

  useEffect(() => {
    return () => {
      if (touchTimer.current) clearTimeout(touchTimer.current);
    };
  }, []);

  const handleTouchStart = () => {
    setOpen(true);
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setOpen(false), 1800);
  };

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onTouchStart={handleTouchStart}
      >
        {children}
      </span>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={tipRef}
                role="tooltip"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  top: pos.top,
                  left: pos.left,
                  zIndex: 80,
                  transformOrigin: pos.side === "top" ? "bottom center" : "top center",
                }}
                className={cn(
                  "pointer-events-none whitespace-nowrap rounded-lg border border-theme-border bg-theme-text px-2 py-1 text-xs font-medium text-theme-background shadow-md",
                  className
                )}
              >
                {label}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
