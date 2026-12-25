"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";

export function ResponsiveToaster() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const frame = requestAnimationFrame(() => setIsMobile(mq.matches));
    mq.addEventListener("change", handleChange);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", handleChange);
    };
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
