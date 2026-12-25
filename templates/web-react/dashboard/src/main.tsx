import { StrictMode } from "react";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { HelmetProvider } from "react-helmet-async";
import { createRoot } from "react-dom/client";
import { toast } from "sonner";
import { App } from "@/app/App";
import { ResponsiveToaster } from "@/components/ResponsiveToaster";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { useAuthStore } from "@/store/authStore";
import { CustomError } from "@/utils/error";
import "@/i18n";
import "./index.css";

// Auto-reload once when Vite detects stale deployment chunks
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  window.location.reload();
});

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

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleGlobalQueryError }),
  mutationCache: new MutationCache({ onError: handleGlobalQueryError }),
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 1000 * 60,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ResponsiveToaster />
          <App />
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);
