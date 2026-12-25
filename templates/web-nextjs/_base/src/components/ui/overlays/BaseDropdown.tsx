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

export type DropdownPlacement = "top" | "bottom" | "auto";
export type DropdownAlign = "start" | "end";

export interface BaseDropdownProps {
  trigger: (props: {
    isOpen: boolean;
    toggle: () => void;
    close: () => void;
  }) => ReactNode;
  children: ReactNode | ((helpers: { close: () => void }) => ReactNode);
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: DropdownPlacement;
  align?: DropdownAlign;
  width?: number | "trigger" | "auto";
  offset?: number;
  zIndex?: number;
  closeOnSelect?: boolean;
  role?: "menu" | "listbox";
  className?: string;
}

interface Coordinates {
  top: number;
  left: number;
  minWidth?: number;
  width?: number;
  resolvedPlacement: "top" | "bottom";
  maxHeight: number;
}

export function BaseDropdown({
  trigger,
  children,
  isOpen: controlledOpen,
  onOpenChange,
  placement = "auto",
  align = "start",
  width = "auto",
  offset = 6,
  zIndex = 60,
  closeOnSelect = true,
  role = "menu",
  className,
}: BaseDropdownProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const close = useCallback(() => setOpen(false), [setOpen]);
  const toggle = useCallback(() => setOpen(!open), [open, setOpen]);

  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<Coordinates | null>(null);

  const measure = useCallback(() => {
    const triggerEl = triggerRef.current;
    const panelEl = panelRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const vv = window.visualViewport;
    const viewportW = vv?.width ?? window.innerWidth;
    const viewportH = vv?.height ?? window.innerHeight;
    const viewportTop = vv?.offsetTop ?? 0;
    const viewportLeft = vv?.offsetLeft ?? 0;
    const padding = 8;

    const panelW =
      width === "trigger"
        ? rect.width
        : typeof width === "number"
          ? width
          : panelEl?.offsetWidth ?? 200;

    const panelH = panelEl?.offsetHeight ?? 240;
    const spaceBelow = viewportTop + viewportH - rect.bottom - offset - padding;
    const spaceAbove = rect.top - viewportTop - offset - padding;

    let resolvedPlacement: "top" | "bottom" = "bottom";
    if (placement === "top") {
      resolvedPlacement = "top";
    } else if (placement === "bottom") {
      resolvedPlacement = "bottom";
    } else if (spaceBelow < Math.min(panelH, 240) && spaceAbove > spaceBelow) {
      resolvedPlacement = "top";
    }

    const availableHeight = Math.max(
      120,
      resolvedPlacement === "bottom" ? spaceBelow : spaceAbove
    );
    const clampedH = Math.min(panelH, availableHeight);

    let left = align === "end" ? rect.right - panelW : rect.left;
    left = Math.max(
      viewportLeft + padding,
      Math.min(left, viewportLeft + viewportW - panelW - padding)
    );

    const top =
      resolvedPlacement === "bottom"
        ? rect.bottom + offset
        : Math.max(viewportTop + padding, rect.top - offset - clampedH);

    setCoords({
      top,
      left,
      minWidth: width === "trigger" ? rect.width : undefined,
      width: typeof width === "number" ? width : undefined,
      resolvedPlacement,
      maxHeight: availableHeight,
    });
  }, [align, offset, placement, width]);

  useLayoutEffect(() => {
    if (!open) return;
    measure();
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [open, measure]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      close();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, close, measure]);

  const content = typeof children === "function" ? children({ close }) : children;

  return (
    <>
      <div ref={triggerRef} className={cn("inline-flex", width === "trigger" && "w-full")}>
        {trigger({ isOpen: open, toggle, close })}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={panelRef}
                role={role}
                initial={{
                  opacity: 0,
                  scale: 0.96,
                  y: coords?.resolvedPlacement === "top" ? 4 : -4,
                }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  top: coords?.top ?? -9999,
                  left: coords?.left ?? -9999,
                  minWidth: coords?.minWidth,
                  width: coords?.width,
                  maxHeight: coords?.maxHeight,
                  zIndex,
                  transformOrigin:
                    coords?.resolvedPlacement === "top" ? "bottom center" : "top center",
                }}
                onClick={(e) => {
                  if (!closeOnSelect) return;
                  const target = e.target as HTMLElement;
                  if (target.closest("[data-dropdown-item]")) {
                    close();
                  }
                }}
                className={cn(
                  "overflow-y-auto rounded-xl border border-theme-border bg-theme-surface p-1 text-theme-text shadow-lg",
                  className
                )}
              >
                {content}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
