import type { ReactNode } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/forms/Button";

export interface ErrorStateProps {
  icon?: ReactNode;
  title?: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  icon,
  title = "Unable to load data",
  message = "Something went wrong while fetching this view. Please try again.",
  retryLabel = "Retry",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-red-500/20 bg-theme-surface px-6 py-12 text-center",
        className
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
        {icon ?? <AlertCircle className="h-5 w-5" />}
      </div>
      <h3 className="text-sm font-semibold text-theme-text">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-theme-muted">{message}</p>
      {onRetry && (
        <Button
          size="sm"
          variant="secondary"
          className="mt-4"
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          onClick={onRetry}
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
