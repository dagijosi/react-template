import { createBrowserRouter } from "react-router-dom";
import { LandingLayout } from "@/components/layout/LandingLayout";
import { NotFoundPage } from "@/routes/NotFoundPage";
import { RouteError } from "@/routes/RouteError";
import { ROUTES } from "@/routes/routes";

export const router = createBrowserRouter([
  {
    element: <LandingLayout />,
    errorElement: <RouteError />,
    children: [
      {
        path: ROUTES.HOME,
        lazy: async () => {
          const { LandingPage } = await import("@/features/landing/LandingPage");
          return { Component: LandingPage };
        },
      },
      {
        path: "*",
        Component: NotFoundPage,
      },
    ],
  },
]);
