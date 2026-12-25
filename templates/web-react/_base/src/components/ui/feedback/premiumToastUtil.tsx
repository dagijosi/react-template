import { toast } from "sonner";
import {
  PremiumToast,
  type PremiumToastAction,
  type PremiumToastType,
} from "@/components/ui/feedback/PremiumToast";

export interface ToastOptions {
  id?: string | number;
  description?: string;
  context?: string;
  duration?: number;
  progress?: number;
  avatarUrl?: string;
  avatarFallback?: string;
  action?: PremiumToastAction;
  dismissLabel?: string;
}

export interface NormalizedToastContent {
  title: string;
  description?: string;
}

/**
 * Splits long raw API messages (>48 chars) or `Prefix: detail` strings
 * into a concise title and muted description.
 */
export function normalizeToastContent(
  message: string,
  description?: string
): NormalizedToastContent {
  const clean = message.trim();

  if (description) {
    return { title: clean, description };
  }

  const colonIdx = clean.indexOf(":");
  if (colonIdx > 0 && colonIdx <= 32 && colonIdx < clean.length - 1) {
    return {
      title: clean.slice(0, colonIdx).trim(),
      description: clean.slice(colonIdx + 1).trim(),
    };
  }

  if (clean.length > 48) {
    const splitAt = clean.lastIndexOf(" ", 48);
    const cut = splitAt > 20 ? splitAt : 48;
    return {
      title: `${clean.slice(0, cut).trim()}…`,
      description: clean,
    };
  }

  return { title: clean };
}

function show(type: PremiumToastType, message: string, options: ToastOptions = {}) {
  const { title, description } = normalizeToastContent(message, options.description);
  const defaultDuration = type === "loading" || type === "upload" ? Infinity : 4200;

  return toast.custom(
    (id) => (
      <PremiumToast
        id={id}
        type={type}
        title={title}
        description={description}
        context={options.context}
        progress={options.progress}
        avatarUrl={options.avatarUrl}
        avatarFallback={options.avatarFallback}
        action={options.action}
        dismissLabel={options.dismissLabel}
      />
    ),
    {
      id: options.id,
      duration: options.duration ?? defaultDuration,
    }
  );
}

export interface PromiseMessages<T> {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((error: unknown) => string);
}

export interface PromiseToastOptions extends ToastOptions {
  simulateProgress?: boolean;
  onProgress?: (setProgress: (value: number) => void) => void;
}

function createToastApi(defaultContext?: string) {
  const withDefault = (opts?: ToastOptions): ToastOptions => ({
    ...opts,
    context: opts?.context ?? defaultContext,
  });

  return {
    success: (message: string, opts?: ToastOptions) => show("success", message, withDefault(opts)),
    error: (message: string, opts?: ToastOptions) => show("error", message, withDefault(opts)),
    info: (message: string, opts?: ToastOptions) => show("info", message, withDefault(opts)),
    warning: (message: string, opts?: ToastOptions) => show("warning", message, withDefault(opts)),
    loading: (message: string, opts?: ToastOptions) => show("loading", message, withDefault(opts)),
    upload: (message: string, opts?: ToastOptions) => show("upload", message, withDefault(opts)),
    update: (message: string, opts?: ToastOptions) => show("update", message, withDefault(opts)),
    message: (message: string, opts?: ToastOptions) => show("message", message, withDefault(opts)),
    dismiss: (id?: string | number) => toast.dismiss(id),

    promise: async <T,>(
      promiseOrFn: Promise<T> | ((setProgress: (value: number) => void) => Promise<T>),
      msgs: PromiseMessages<T>,
      options: PromiseToastOptions = {}
    ): Promise<T> => {
      const merged = withDefault(options);
      const id =
        merged.id ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      let currentProgress = merged.progress ?? (options.simulateProgress ? 8 : undefined);
      const renderLoading = (progress?: number) => {
        show("loading", msgs.loading, { ...merged, id, progress, duration: Infinity });
      };

      const setProgress = (value: number) => {
        currentProgress = Math.max(0, Math.min(100, value));
        renderLoading(currentProgress);
      };

      renderLoading(currentProgress);
      options.onProgress?.(setProgress);

      let timer: ReturnType<typeof setInterval> | undefined;
      if (options.simulateProgress) {
        timer = setInterval(() => {
          currentProgress = Math.min(92, (currentProgress ?? 0) + Math.random() * 14);
          renderLoading(currentProgress);
        }, 280);
      }

      try {
        const result =
          typeof promiseOrFn === "function" ? await promiseOrFn(setProgress) : await promiseOrFn;
        if (timer) clearInterval(timer);
        const successMsg =
          typeof msgs.success === "function" ? msgs.success(result) : msgs.success;
        show("success", successMsg, { ...merged, id, progress: undefined, duration: 4000 });
        return result;
      } catch (err) {
        if (timer) clearInterval(timer);
        const errorMsg =
          typeof msgs.error === "function"
            ? msgs.error(err)
            : err instanceof Error
              ? err.message
              : msgs.error;
        show("error", errorMsg, { ...merged, id, progress: undefined, duration: 5000 });
        throw err;
      }
    },
  };
}

const baseToast = createToastApi();

export const premiumToast = {
  ...baseToast,
  withContext: (moduleName: string) => createToastApi(moduleName),
};
