"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import type { ProjectStatus } from "@/data/demo";
import {
  projectsQueryOptions,
  useCreateProject,
  useDeleteProject,
  useUpdateProjectStatus,
} from "@/features/projects/queries";
import { cn } from "@/lib/cn";
import { useUiStore, type ProjectFilter } from "@/store/ui-store";

const FILTERS: { label: string; value: ProjectFilter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Review", value: "review" },
  { label: "Completed", value: "completed" },
];

const NEXT_STATUS: Record<ProjectStatus, ProjectStatus> = {
  active: "review",
  review: "completed",
  completed: "active",
};

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

export default function ProjectsPage() {
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const { projectFilter, projectSearch, setProjectFilter, resetProjectFilters } = useUiStore();
  const { data: projects = [], isLoading, isError, error } = useQuery(projectsQueryOptions());
  const createProject = useCreateProject();
  const updateStatus = useUpdateProjectStatus();
  const deleteProject = useDeleteProject();

  const filtered = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      if (projectFilter !== "all" && p.status !== projectFilter) return false;
      if (q && !`${p.name} ${p.client}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, projectFilter, projectSearch]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    createProject.mutate(
      { name, client },
      {
        onSuccess: () => {
          setName("");
          setClient("");
        },
      }
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Projects</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Click any status badge to cycle its state optimistically. Search is synced from the top header.
          </p>
        </div>
        <div
          className="inline-flex rounded-lg bg-[var(--muted)] p-0.5"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTERS.map((item) => {
            const active = projectFilter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setProjectFilter(item.value)}
                className={cn(
                  "relative rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 -z-0 rounded-md bg-[var(--surface)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Card className="space-y-4">
        <form onSubmit={handleSubmit} className="grid gap-2 sm:grid-cols-[1fr_200px_auto]">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New project name..."
            aria-label="Project name"
            disabled={createProject.isPending}
          />
          <Input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Client (optional)"
            aria-label="Client name"
            disabled={createProject.isPending}
          />
          <Button type="submit" disabled={!name.trim() || createProject.isPending}>
            {createProject.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Add project
          </Button>
        </form>
      </Card>

      <Card className="overflow-hidden p-0">
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-sm text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Loading projects...
          </div>
        ) : isError ? (
          <div className="p-6 text-sm text-red-600 dark:text-red-400">
            {error instanceof Error ? error.message : "Failed to load projects."}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            <p>No projects match your filters.</p>
            {(projectFilter !== "all" || projectSearch) && (
              <Button variant="ghost" size="sm" className="mt-2" onClick={resetProjectFilters}>
                Reset filters
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs text-muted-foreground">
                  <th className="px-5 py-2.5 font-medium">Project</th>
                  <th className="px-5 py-2.5 font-medium">Client</th>
                  <th className="px-5 py-2.5 font-medium">Status</th>
                  <th className="px-5 py-2.5 font-medium">Budget</th>
                  <th className="px-5 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((project) => (
                  <tr key={project.id} className="hover:bg-[var(--surface-hover)]/60">
                    <td className="px-5 py-3">
                      <p className="font-medium">{project.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {project.summary}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">{project.client}</td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        title="Click to cycle status"
                        onClick={() =>
                          updateStatus.mutate({
                            id: project.id,
                            status: NEXT_STATUS[project.status],
                          })
                        }
                      >
                        <Badge tone={STATUS_TONE[project.status]} className="capitalize">
                          {project.status}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      ${project.budget.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:text-red-500"
                        aria-label={`Delete ${project.name}`}
                        disabled={deleteProject.isPending}
                        onClick={() => deleteProject.mutate(project.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
