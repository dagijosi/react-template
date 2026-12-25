import { X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { ActionTooltip } from "@/components/ui/overlays/ActionTooltip";

export type PremiumToastType =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading"
  | "upload"
  | "update"
  | "message";

export interface PremiumToastAction {
  label: string;
  onClick: () => void;
}

export interface PremiumToastProps {
  id: string | number;
  type: PremiumToastType;
  title: string;
  description?: string;
  context?: string;
  progress?: number;
  avatarUrl?: string;
  avatarFallback?: string;
  action?: PremiumToastAction;
  dismissLabel?: string;
}

const DOT_STYLES: Record<PremiumToastType, string> = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-sky-500",
  loading: "bg-theme-muted animate-pulse",
  upload: "bg-indigo-500 animate-pulse",
  update: "bg-violet-500",
  message: "bg-theme-text",
};

const BAR_STYLES: Record<PremiumToastType, string> = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-sky-500",
  loading: "bg-theme-text",
  upload: "bg-indigo-500",
  update: "bg-violet-500",
  message: "bg-theme-text",
};

export function PremiumToast({
  id,
  type,
  title,
  description,
  context,
  progress,
  avatarUrl,
  avatarFallback,
  action,
  dismissLabel = "Dismiss",
}: PremiumToastProps) {
  const clampedProgress =
    typeof progress === "number" ? Math.max(0, Math.min(100, progress)) : undefined;

  return (
    <div
      className={cn(
        "flex w-[min(92vw,360px)] flex-col gap-2 rounded-2xl border border-theme-border/40 bg-theme-surface p-3.5 text-theme-text shadow-xl"
      )}
    >
      <div className="flex items-start gap-3">
        {avatarUrl || avatarFallback ? (
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-theme-icon">
            {avatarUrl ? (
              <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-theme-text">
                {avatarFallback}
              </span>
            )}
          </div>
        ) : (
          <div className="relative shrink-0">
            <Logo size={28} />
            <span
              aria-hidden="true"
              className={cn(
                "absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-theme-surface",
                DOT_STYLES[type]
              )}
            />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-0.5">
          {context && (
            <p className="text-[11px] font-medium tracking-wide text-theme-muted uppercase">
              {context}
            </p>
          )}
          <p className="text-sm font-medium leading-snug text-theme-text">{title}</p>
          {description && (
            <p className="text-xs leading-relaxed text-theme-muted">{description}</p>
          )}
        </div>

        <ActionTooltip label="Close">
          <button
            type="button"
            aria-label="Close notification"
            onClick={() => toast.dismiss(id)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-theme-muted transition-[transform,background-color,color] duration-100 hover:bg-theme-icon hover:text-theme-text active:scale-95"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </ActionTooltip>
      </div>

      {clampedProgress !== undefined && (
        <div className="space-y-1 pl-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-theme-icon">
            <div
              className={cn("h-full rounded-full transition-[width] duration-200", BAR_STYLES[type])}
              style={{ width: `${clampedProgress}%` }}
            />
          </div>
          <p className="text-right text-[11px] text-theme-muted tabular-nums">
            {Math.round(clampedProgress)}%
          </p>
        </div>
      )}

      {(action || type === "update") && (
        <div className="flex items-center justify-end gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => toast.dismiss(id)}
            className="h-7 rounded-lg px-2.5 text-xs font-medium text-theme-muted transition-colors hover:bg-theme-icon hover:text-theme-text"
          >
            {dismissLabel}
          </button>
          {action && (
            <button
              type="button"
              onClick={() => {
                action.onClick();
                toast.dismiss(id);
              }}
              className="h-7 rounded-lg bg-theme-text px-2.5 text-xs font-medium text-theme-background transition-[transform,opacity] duration-100 hover:opacity-90 active:scale-[0.98]"
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
