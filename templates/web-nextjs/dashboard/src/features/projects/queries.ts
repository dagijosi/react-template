"use client";

import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { DemoProject } from "@/data/demo";
import {
  createProject,
  deleteProject,
  fetchProjects,
  updateProjectStatus,
} from "@/features/projects/api";

export const projectKeys = {
  all: ["projects"] as const,
  list: () => [...projectKeys.all, "list"] as const,
};

export const projectsQueryOptions = () =>
  queryOptions({
    queryKey: projectKeys.list(),
    queryFn: fetchProjects,
  });

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all });
      toast.success("Project created");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to create project");
    },
  });
}

export function useUpdateProjectStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateProjectStatus,
    onMutate: async (vars) => {
      await qc.cancelQueries({ queryKey: projectKeys.list() });
      const previous = qc.getQueryData<DemoProject[]>(projectKeys.list());
      qc.setQueryData<DemoProject[]>(projectKeys.list(), (old = []) =>
        old.map((p) => (p.id === vars.id ? { ...p, status: vars.status, updatedAt: "Just now" } : p))
      );
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(projectKeys.list(), ctx.previous);
      toast.error("Failed to update status");
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all });
    },
  });
}

export function useDeleteProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectKeys.all });
      toast.success("Project removed");
    },
    onError: () => {
      toast.error("Failed to remove project");
    },
  });
}
