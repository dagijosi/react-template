import { AnimatePresence, motion } from "motion/react";
import { LogoLoader, type LogoLoaderProps } from "@/components/ui/feedback/LogoLoader";

export interface LoadingComponentProps {
  visible?: boolean;
  label?: string;
  variant?: LogoLoaderProps["variant"];
}

export function LoadingComponent({
  visible = true,
  label,
  variant = "orbit",
}: LoadingComponentProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.13, ease: [0.32, 0, 0.67, 0] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-theme-background/70 backdrop-blur-sm"
        >
          <LogoLoader variant={variant} size="lg" />
          {label && <p className="text-xs font-medium text-theme-muted">{label}</p>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
