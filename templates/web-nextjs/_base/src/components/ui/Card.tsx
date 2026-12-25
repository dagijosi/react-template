import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-theme-border bg-theme-surface p-5 text-theme-text transition-colors duration-150",
        className
      )}
      {...props}
    />
  );
}
