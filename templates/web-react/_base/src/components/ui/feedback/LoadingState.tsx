import { cn } from "@/lib/cn";
import { LogoLoader, type LogoLoaderProps } from "@/components/ui/feedback/LogoLoader";

export interface LoadingStateProps {
  title?: string;
  description?: string;
  variant?: LogoLoaderProps["variant"];
  className?: string;
}

export function LoadingState({
  title = "Loading...",
  description,
  variant = "orbit",
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex min-h-[50vh] flex-col items-center justify-center gap-2.5 p-6 text-center",
        className
      )}
    >
      <LogoLoader variant={variant} size="md" />
      <p className="text-sm font-medium text-theme-text">{title}</p>
      {description && <p className="max-w-xs text-xs text-theme-muted">{description}</p>}
    </div>
  );
}
