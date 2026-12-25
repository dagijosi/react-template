import { Suspense } from "react";
import { BrowserRouter, Routes } from "react-router-dom";
import { GlobalChunkErrorBoundary } from "@/components/errors/GlobalChunkErrorBoundary";
import { appRoutes } from "@/routes";
import { renderRoutes } from "@/routes/renderRoutes";

export function App() {
  return (
    <BrowserRouter>
      <GlobalChunkErrorBoundary>
        <Suspense
          fallback={
            <div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">
              Loading...
            </div>
          }
        >
          <Routes>{renderRoutes(appRoutes)}</Routes>
        </Suspense>
      </GlobalChunkErrorBoundary>
    </BrowserRouter>
  );
}
