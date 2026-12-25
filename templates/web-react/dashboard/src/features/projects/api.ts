import { DEMO_PROJECTS, type DemoProject, type ProjectStatus } from "@/data/demo";

/**
 * In-memory mock API seeded from shared `src/data/demo.ts`.
 * Swap these functions with `apiClient` from `@/lib/api-client` when connecting a backend.
 */
let projectsDb: DemoProject[] = [...DEMO_PROJECTS];

const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProjects(): Promise<DemoProject[]> {
  await delay();
  return [...projectsDb];
}

export async function createProject(input: { name: string; client: string }): Promise<DemoProject> {
  await delay();
  const project: DemoProject = {
    id: `prj-${Math.floor(Math.random() * 900 + 100)}`,
    name: input.name.trim(),
    client: input.client.trim() || "Internal",
    status: "active",
    progress: 0,
    budget: 0,
    updatedAt: "Just now",
    summary: "New project created from dashboard.",
  };
  projectsDb = [project, ...projectsDb];
  return project;
}

export async function updateProjectStatus(input: {
  id: string;
  status: ProjectStatus;
}): Promise<DemoProject> {
  await delay(120);
  let updated: DemoProject | undefined;
  projectsDb = projectsDb.map((project) => {
    if (project.id !== input.id) return project;
    updated = {
      ...project,
      status: input.status,
      progress: input.status === "completed" ? 100 : project.progress,
      updatedAt: "Just now",
    };
    return updated;
  });
  if (!updated) throw new Error("Project not found");
  return updated;
}

export async function deleteProject(id: string): Promise<void> {
  await delay(120);
  projectsDb = projectsDb.filter((project) => project.id !== id);
}
