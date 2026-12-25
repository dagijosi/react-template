import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ActionTooltip } from "@/components/ui/overlays/ActionTooltip";
import { lockBodyScroll } from "@/components/ui/overlays/scrollLock";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  side?: "left" | "right";
  widthClassName?: string;
  footer?: ReactNode;
  children: ReactNode;
}

export function Drawer({
  isOpen,
  onClose,
  title,
  description,
  side = "right",
  widthClassName = "max-w-md",
  footer,
  children,
}: DrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const unlock = lockBodyScroll();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      unlock();
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  const isLeft = side === "left";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className={cn("fixed inset-0 z-50 flex", isLeft ? "justify-start" : "justify-end")}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: isLeft ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isLeft ? "-100%" : "100%" }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 flex h-full w-full flex-col bg-theme-surface text-theme-text shadow-2xl",
              isLeft ? "border-r border-theme-border" : "border-l border-theme-border",
              widthClassName
            )}
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-theme-border px-5 py-4">
              <div className="min-w-0">
                {title && <h2 className="text-base font-semibold tracking-tight">{title}</h2>}
                {description && <p className="mt-0.5 text-xs text-theme-muted">{description}</p>}
              </div>
              <ActionTooltip label="Close">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-theme-icon text-theme-muted transition-[transform,color] duration-100 hover:text-theme-text active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </ActionTooltip>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

            {footer && (
              <div className="flex shrink-0 items-center justify-end gap-2 border-t border-theme-border bg-theme-background/50 px-5 py-3.5">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
