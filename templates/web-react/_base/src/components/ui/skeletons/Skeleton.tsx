import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  baseColor?: string;
  highlightColor?: string;
}

/**
 * Theme-aware shimmer block driven by CSS custom properties
 * (`--base-color`, `--highlight-color` defined in `src/index.css`).
 */
export function Skeleton({
  baseColor,
  highlightColor,
  style,
  className,
  ...props
}: SkeletonProps) {
  const customStyle: CSSProperties = {
    ...(baseColor ? ({ "--base-color": baseColor } as CSSProperties) : {}),
    ...(highlightColor ? ({ "--highlight-color": highlightColor } as CSSProperties) : {}),
    ...style,
  };

  return (
    <div
      aria-hidden="true"
      style={customStyle}
      className={cn("ui-skeleton rounded-lg", className)}
      {...props}
    />
  );
}
