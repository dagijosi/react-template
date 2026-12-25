import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge, Button, Card, ErrorState, Table, type TableColumn } from "@/components/ui";
import type { DemoProject, ProjectStatus } from "@/data/demo";
import { projectsQueryOptions } from "@/features/projects/queries";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/routes/routeConstants";

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

const PROGRESS_BAR: Record<ProjectStatus, string> = {
  active: "bg-theme-text/85",
  review: "bg-amber-500/80",
  completed: "bg-emerald-500/80",
};

export function OverviewPage() {
  const { data: projects = [], isLoading, isError, error, refetch } = useQuery(
    projectsQueryOptions()
  );

  const total = projects.length;
  const activeCount = projects.filter((p) => p.status === "active").length;
  const reviewCount = projects.filter((p) => p.status === "review").length;
  const completedCount = projects.filter((p) => p.status === "completed").length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);

  const stats = [
    { label: "Active", value: activeCount, meta: `of ${total} projects` },
    { label: "In review", value: reviewCount, meta: "Awaiting sign-off" },
    { label: "Completed", value: completedCount, meta: "Delivered" },
    {
      label: "Total budget",
      value: `$${totalBudget.toLocaleString()}`,
      meta: `Across ${total} projects`,
    },
  ];

  const columns: TableColumn<DemoProject>[] = [
    {
      key: "name",
      header: "Project",
      render: (project) => (
        <div className="min-w-0">
          <p className="font-medium text-theme-text">{project.name}</p>
          <p className="text-xs text-theme-muted">{project.client}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (project) => (
        <Badge tone={STATUS_TONE[project.status]} className="capitalize">
          {project.status}
        </Badge>
      ),
    },
    {
      key: "progress",
      header: "Progress",
      render: (project) => (
        <div className="flex items-center gap-2.5">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-theme-icon">
            <div
              className={cn("h-full rounded-full", PROGRESS_BAR[project.status])}
              style={{ width: `${project.progress}%` }}
            />
          </div>
          <span className="text-xs text-theme-muted tabular-nums">{project.progress}%</span>
        </div>
      ),
    },
    {
      key: "budget",
      header: "Budget",
      align: "right",
      render: (project) => (
        <span className="text-theme-muted tabular-nums">${project.budget.toLocaleString()}</span>
      ),
    },
    {
      key: "updatedAt",
      header: "Updated",
      align: "right",
      render: (project) => (
        <span className="text-xs text-theme-muted tabular-nums">{project.updatedAt}</span>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <PageHeader
        title="Overview"
        description="Portfolio health and recent project activity."
        actions={
          <Link to={ROUTES.PROJECTS}>
            <Button size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
              View projects
            </Button>
          </Link>
        }
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="space-y-1 p-4 sm:p-5">
              <p className="text-xs font-medium text-theme-muted">{stat.label}</p>
              <p className="text-2xl font-medium tracking-tight text-theme-text tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-theme-muted">{stat.meta}</p>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-theme-text">Recent projects</h3>
          <span className="text-xs text-theme-muted tabular-nums">{total} total</span>
        </div>

        {isError ? (
          <ErrorState
            message={error instanceof Error ? error.message : "Failed to load projects."}
            onRetry={() => refetch()}
          />
        ) : (
          <Table
            columns={columns}
            data={projects.slice(0, 5)}
            getRowKey={(project) => project.id}
            isLoading={isLoading}
            loadingRows={5}
            emptyTitle="No projects yet"
            emptyMessage="Create your first project from the Projects page."
            renderMobileItem={(project) => (
              <div className="space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-theme-text">{project.name}</p>
                    <p className="text-xs text-theme-muted">{project.client}</p>
                  </div>
                  <Badge tone={STATUS_TONE[project.status]} className="shrink-0 capitalize">
                    {project.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-theme-muted tabular-nums">
                  <span>{project.progress}% complete</span>
                  <span>${project.budget.toLocaleString()}</span>
                </div>
              </div>
            )}
            wrapMobileItem={false}
          />
        )}
      </section>
    </motion.div>
  );
}
