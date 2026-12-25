import { lazy } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { NotFoundPage } from "@/routes/NotFoundPage";
import { ROUTES } from "@/routes/routeConstants";
import { createRoute, type AppRoute } from "@/routes/types";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const UnauthorizedPage = lazy(() => import("@/pages/UnauthorizedPage"));
const OverviewPage = lazy(() =>
  import("@/features/overview/OverviewPage").then((m) => ({ default: m.OverviewPage }))
);
const ProjectsPage = lazy(() =>
  import("@/features/projects/ProjectsPage").then((m) => ({ default: m.ProjectsPage }))
);
const ShowcasePage = lazy(() =>
  import("@/features/showcase/ShowcasePage").then((m) => ({ default: m.ShowcasePage }))
);
const SettingsPage = lazy(() =>
  import("@/features/settings/SettingsPage").then((m) => ({ default: m.SettingsPage }))
);

export const appRoutes: AppRoute[] = [
  createRoute({
    path: ROUTES.LOGIN,
    Component: LoginPage,
    publicOnly: true,
    meta: { title: "Sign in", noIndex: true },
  }),
  createRoute({
    path: ROUTES.UNAUTHORIZED,
    Component: UnauthorizedPage,
    meta: { title: "Unauthorized", noIndex: true },
  }),
  createRoute({
    path: "/",
    layout: DashboardLayout,
    layoutMode: "outlet",
    protected: true,
    children: [
      createRoute({
        index: true,
        Component: OverviewPage,
        meta: { title: "Overview" },
      }),
      createRoute({
        path: ROUTES.PROJECTS,
        Component: ProjectsPage,
        meta: { title: "Projects" },
      }),
      createRoute({
        path: ROUTES.COMPONENTS,
        Component: ShowcasePage,
        meta: { title: "Components" },
      }),
      createRoute({
        path: ROUTES.SETTINGS,
        Component: SettingsPage,
        meta: { title: "Settings" },
      }),
    ],
  }),
  createRoute({
    path: "*",
    Component: NotFoundPage,
    meta: { title: "Not found", noIndex: true },
  }),
];
