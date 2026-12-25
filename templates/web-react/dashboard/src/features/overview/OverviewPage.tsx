import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Clock, DollarSign, FolderKanban } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { ProjectStatus } from "@/data/demo";
import { projectsQueryOptions } from "@/features/projects/queries";
import { ROUTES } from "@/routes/routeConstants";

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

export function OverviewPage() {
  const { data: projects = [] } = useQuery(projectsQueryOptions());

  const activeCount = projects.filter((p) => p.status === "active").length;
  const reviewCount = projects.filter((p) => p.status === "review").length;
  const completedCount = projects.filter((p) => p.status === "completed").length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);

  const stats = [
    { label: "Active", value: activeCount, icon: FolderKanban },
    { label: "In Review", value: reviewCount, icon: Clock },
    { label: "Completed", value: completedCount, icon: CheckCircle2 },
    {
      label: "Total Budget",
      value: `$${totalBudget.toLocaleString()}`,
      icon: DollarSign,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Workspace overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Live metrics computed from the shared demo dataset via TanStack Query.
          </p>
        </div>
        <Link to={ROUTES.PROJECTS}>
          <Button size="sm" variant="secondary">
            Manage projects
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="space-y-2 p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">{stat.label}</span>
                <stat.icon className="h-4 w-4" />
              </div>
              <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </section>

      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b px-5 py-3.5">
          <h3 className="text-sm font-medium">Recent projects</h3>
          <span className="text-xs text-muted-foreground">{projects.length} total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="px-5 py-2.5 font-medium">Project</th>
                <th className="px-5 py-2.5 font-medium">Client</th>
                <th className="px-5 py-2.5 font-medium">Status</th>
                <th className="px-5 py-2.5 font-medium">Progress</th>
                <th className="px-5 py-2.5 text-right font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {projects.slice(0, 5).map((project) => (
                <tr key={project.id} className="hover:bg-[var(--surface-hover)]/60">
                  <td className="px-5 py-3 font-medium">{project.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{project.client}</td>
                  <td className="px-5 py-3">
                    <Badge tone={STATUS_TONE[project.status]} className="capitalize">
                      {project.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--muted)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {project.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right text-xs text-muted-foreground">
                    {project.updatedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
