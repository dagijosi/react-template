import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ActionTooltip } from "@/components/ui/overlays/ActionTooltip";
import { lockBodyScroll } from "@/components/ui/overlays/scrollLock";

export type ModalSize =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl";

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
};

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalSize;
  headerRight?: ReactNode;
  hideHeader?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = "md",
  headerRight,
  hideHeader = false,
  footer,
  children,
  className,
}: ModalProps) {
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

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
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
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 flex max-h-[96vh] w-full flex-col overflow-hidden rounded-2xl border border-theme-border bg-theme-surface text-theme-text shadow-2xl sm:max-h-[90vh]",
              sizeClasses[size],
              className
            )}
          >
            {!hideHeader && (
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-theme-border px-5 py-4">
                <div className="min-w-0">
                  {title && (
                    <h2 className="text-base font-semibold tracking-tight">{title}</h2>
                  )}
                  {description && (
                    <p className="mt-0.5 text-xs text-theme-muted">{description}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {headerRight}
                  <ActionTooltip label="Close">
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close modal"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-theme-icon text-theme-muted transition-[transform,color] duration-100 hover:text-theme-text active:scale-95"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </ActionTooltip>
                </div>
              </div>
            )}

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
