"use client";

import { useState, type ReactNode } from "react";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { MotionConfig } from "motion/react";
import { toast } from "sonner";
import { ResponsiveToaster } from "@/components/ResponsiveToaster";
import { useAuthStore } from "@/store/authStore";
import { CustomError } from "@/utils/error";
import "@/i18n";

function handleGlobalQueryError(error: unknown) {
  if (error instanceof CustomError && error.statusCode === 401) {
    useAuthStore.getState().logout();
    return;
  }
  if (error instanceof TypeError && error.message === "Failed to fetch") {
    toast.error("Network error. Please check your connection.", {
      id: "network-error",
    });
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({ onError: handleGlobalQueryError }),
        mutationCache: new MutationCache({ onError: handleGlobalQueryError }),
        defaultOptions: {
          queries: {
            retry: false,
            staleTime: 1000 * 60,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        {children}
        <ResponsiveToaster />
      </MotionConfig>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
