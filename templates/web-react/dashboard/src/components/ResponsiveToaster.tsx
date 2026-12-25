import { useEffect, useState } from "react";
import { Toaster } from "sonner";

/**
 * Responsive Sonner Toaster:
 * - Mobile (< 768px): top-center
 * - Desktop (>= 768px): bottom-right
 */
export function ResponsiveToaster() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <Toaster
      position={isMobile ? "top-center" : "bottom-right"}
      toastOptions={{
        className:
          "!bg-[var(--surface)] !text-foreground !border !border-[var(--border)] !shadow-sm !rounded-xl",
      }}
    />
  );
}
