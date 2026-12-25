import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, error, id, className, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;

    return (
      <div className="space-y-1">
        <label
          htmlFor={inputId}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2.5 select-none",
            props.disabled && "cursor-not-allowed opacity-50"
          )}
        >
          <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              aria-invalid={Boolean(error)}
              className={cn(
                "peer h-4 w-4 appearance-none rounded border border-theme-border bg-theme-surface transition-colors checked:border-theme-text checked:bg-theme-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-text/20",
                error && "border-red-500/60",
                className
              )}
              {...props}
            />
            <Check className="pointer-events-none absolute h-3 w-3 text-theme-background opacity-0 transition-opacity peer-checked:opacity-100" />
          </span>
          {label && <span className="text-sm text-theme-text">{label}</span>}
        </label>
        {error ? (
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-theme-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
