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

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface ActionTooltipProps {
  label: string;
  children: ReactNode;
  placement?: TooltipPlacement;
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
  const [pos, setPos] = useState<{ top: number; left: number; side: TooltipPlacement }>({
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
    const tipH = tip?.offsetHeight ?? 26;
    const gap = 8;

    let side: TooltipPlacement = placement;

    if (placement === "top" && rect.top - tipH - gap < vTop + 6) side = "bottom";
    else if (placement === "bottom" && rect.bottom + tipH + gap > vTop + vh - 6) side = "top";
    else if (placement === "right" && rect.right + tipW + gap > vLeft + vw - 6) side = "left";
    else if (placement === "left" && rect.left - tipW - gap < vLeft + 6) side = "right";

    let top = 0;
    let left = 0;

    if (side === "right") {
      top = rect.top + rect.height / 2 - tipH / 2;
      left = rect.right + gap;
    } else if (side === "left") {
      top = rect.top + rect.height / 2 - tipH / 2;
      left = rect.left - tipW - gap;
    } else if (side === "top") {
      top = rect.top - tipH - gap;
      left = rect.left + rect.width / 2 - tipW / 2;
    } else {
      top = rect.bottom + gap;
      left = rect.left + rect.width / 2 - tipW / 2;
    }

    top = Math.max(vTop + 8, Math.min(top, vTop + vh - tipH - 8));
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

  const originMap: Record<TooltipPlacement, string> = {
    top: "bottom center",
    bottom: "top center",
    left: "right center",
    right: "left center",
  };

  const offsetInit =
    pos.side === "right"
      ? { x: -3, y: 0 }
      : pos.side === "left"
        ? { x: 3, y: 0 }
        : pos.side === "top"
          ? { x: 0, y: 2 }
          : { x: 0, y: -2 };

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
                initial={{ opacity: 0, scale: 0.95, ...offsetInit }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                  transition: { duration: 0.12, ease: [0.32, 0, 0.67, 0] },
                }}
                style={{
                  position: "fixed",
                  top: pos.top,
                  left: pos.left,
                  zIndex: 80,
                  transformOrigin: originMap[pos.side],
                }}
                className={cn(
                  "pointer-events-none whitespace-nowrap rounded-lg border border-theme-border bg-theme-surface px-2.5 py-1 text-xs font-medium text-theme-text shadow-lg",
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
