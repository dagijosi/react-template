import { useMemo, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  ActionTooltip,
  Badge,
  Button,
  DeleteConfirmation,
  ErrorState,
  Input,
  Modal,
  premiumToast,
  Table,
  type TableColumn,
} from "@/components/ui";
import type { DemoProject, ProjectStatus } from "@/data/demo";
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

export function ProjectsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DemoProject | null>(null);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const {
    projectFilter,
    projectSearch,
    setProjectFilter,
    setProjectSearch,
    resetProjectFilters,
  } = useUiStore();

  const { data: projects = [], isLoading, isError, error, refetch } = useQuery(
    projectsQueryOptions()
  );
  const createProject = useCreateProject();
  const updateStatus = useUpdateProjectStatus();
  const deleteProject = useDeleteProject();
  const projectsToast = premiumToast.withContext("Projects");

  const filtered = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      if (projectFilter !== "all" && p.status !== projectFilter) return false;
      if (q && !`${p.name} ${p.client} ${p.category ?? ""}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [projects, projectFilter, projectSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    createProject.mutate(
      { name, client },
      {
        onSuccess: () => {
          setName("");
          setClient("");
          setCreateOpen(false);
          setPage(1);
          projectsToast.success("Project added to workspace");
        },
      }
    );
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteProject.mutate(deleteTarget.id, {
      onSuccess: () => {
        setDeleteTarget(null);
        projectsToast.success(`Removed ${deleteTarget.name}`);
      },
    });
  }

  const columns: TableColumn<DemoProject>[] = [
    {
      key: "name",
      header: "Project",
      render: (project) => (
        <div className="min-w-0">
          <p className="font-medium text-theme-text">{project.name}</p>
          <p className="mt-0.5 line-clamp-1 text-xs text-theme-muted">{project.summary}</p>
        </div>
      ),
    },
    {
      key: "client",
      header: "Client",
      render: (project) => <span className="text-theme-muted">{project.client}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (project) => (
        <ActionTooltip label="Click to cycle status">
          <button
            type="button"
            onClick={() =>
              updateStatus.mutate({
                id: project.id,
                status: NEXT_STATUS[project.status],
              })
            }
            className="transition-transform duration-100 active:scale-95"
          >
            <Badge tone={STATUS_TONE[project.status]} className="capitalize">
              {project.status}
            </Badge>
          </button>
        </ActionTooltip>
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
      key: "actions",
      header: "",
      align: "right",
      render: (project) => (
        <ActionTooltip label={`Delete ${project.name}`}>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:text-red-500"
            aria-label={`Delete ${project.name}`}
            onClick={() => setDeleteTarget(project)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </ActionTooltip>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5"
    >
      <PageHeader
        title="Projects"
        description="Filter, create, and update projects across your workspace."
        actions={
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setCreateOpen(true)}
          >
            Add project
          </Button>
        }
      />

      {/* Responsive toolbar: search always visible on mobile + filter tabs */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-theme-muted" />
          <Input
            value={projectSearch}
            onChange={(e) => {
              setProjectSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects or clients..."
            aria-label="Search projects"
            className="pl-9 pr-8"
          />
          {projectSearch && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setProjectSearch("");
                setPage(1);
              }}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-theme-muted hover:text-theme-text"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <div
            className="inline-flex rounded-lg bg-theme-icon p-0.5"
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
                  onClick={() => {
                    setProjectFilter(item.value);
                    setPage(1);
                  }}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                    active ? "text-theme-text" : "text-theme-muted hover:text-theme-text"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 -z-0 rounded-md bg-theme-surface shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {(projectFilter !== "all" || projectSearch) && (
            <Button variant="ghost" size="sm" onClick={resetProjectFilters}>
              Reset
            </Button>
          )}
        </div>
      </div>

      {isError ? (
        <ErrorState
          message={error instanceof Error ? error.message : "Failed to load projects."}
          onRetry={() => refetch()}
        />
      ) : (
        <Table
          columns={columns}
          data={pagedRows}
          getRowKey={(p) => p.id}
          isLoading={isLoading}
          loadingRows={5}
          emptyTitle="No matching projects"
          emptyMessage="Try adjusting your search or filter, or add a new project."
          renderMobileItem={(project) => (
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-theme-text">{project.name}</p>
                  <p className="text-xs text-theme-muted">{project.client}</p>
                </div>
                <button
                  type="button"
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
              </div>
              <p className="line-clamp-2 text-xs text-theme-muted">{project.summary}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-medium text-theme-text tabular-nums">
                  ${project.budget.toLocaleString()}
                </span>
                <ActionTooltip label="Delete project">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:text-red-500"
                    aria-label={`Delete ${project.name}`}
                    onClick={() => setDeleteTarget(project)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </ActionTooltip>
              </div>
            </div>
          )}
          wrapMobileItem={false}
          pagination={{
            page: safePage,
            totalPages,
            totalItems: filtered.length,
            pageSize,
            pageSizeOptions: [5, 10, 20],
            onPageChange: setPage,
            onPageSizeChange: (next) => {
              setPageSize(next);
              setPage(1);
            },
          }}
        />
      )}

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Add project"
        description="Create a new project inside your workspace."
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="add-project-form"
              isLoading={createProject.isPending}
              disabled={!name.trim()}
            >
              Create project
            </Button>
          </>
        }
      >
        <form id="add-project-form" onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Inventory Portal"
            autoFocus
            disabled={createProject.isPending}
          />
          <Input
            label="Client (optional)"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="e.g. Northwind Supply"
            disabled={createProject.isPending}
          />
        </form>
      </Modal>

      <DeleteConfirmation
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={deleteProject.isPending}
        title={deleteTarget ? `Delete "${deleteTarget.name}"?` : "Delete project"}
        description="This removes the project from your workspace and cannot be undone."
      />
    </motion.div>
  );
}
