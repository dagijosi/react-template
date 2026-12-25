"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "!bg-[var(--surface)] !text-foreground !border !border-[var(--border)] !shadow-sm !rounded-xl",
        }}
      />
    </MotionConfig>
  );
}
