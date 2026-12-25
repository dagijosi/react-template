import { useState } from "react";
import { MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { FeatureGated } from "@/components/guards/FeatureGated";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  ActionTooltip,
  Badge,
  BaseDropdown,
  Button,
  Checkbox,
  DeleteConfirmation,
  Drawer,
  EmptyState,
  ErrorState,
  Input,
  LoadingComponent,
  LoadingState,
  LogoLoader,
  Modal,
  premiumToast,
  Select,
  Skeleton,
  Table,
  type SelectOption,
  type TableColumn,
} from "@/components/ui";
import { DEMO_PROJECTS, type DemoProject, type ProjectStatus } from "@/data/demo";

const ROLE_OPTIONS: SelectOption[] = [
  { value: "owner", label: "Owner", badge: <Badge tone="success">Full</Badge> },
  { value: "admin", label: "Admin" },
  { value: "manager", label: "Manager", depth: 1 },
  { value: "viewer", label: "Viewer", depth: 1 },
  { value: "guest", label: "Guest (disabled)", disabled: true },
];

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

export function ShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("admin");
  const [checked, setChecked] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);
  const [tableLoading, setTableLoading] = useState(false);

  const scopedToast = premiumToast.withContext("Showcase");

  const columns: TableColumn<DemoProject>[] = [
    {
      key: "name",
      header: "Project",
      render: (row) => (
        <div>
          <p className="font-medium text-theme-text">{row.name}</p>
          <p className="text-xs text-theme-muted">{row.client}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={STATUS_TONE[row.status]} className="capitalize">
          {row.status}
        </Badge>
      ),
    },
    {
      key: "budget",
      header: "Budget",
      align: "right",
      render: (row) => <span className="tabular-nums">${row.budget.toLocaleString()}</span>,
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (row) => (
        <BaseDropdown
          align="end"
          trigger={({ toggle }) => (
            <ActionTooltip label="More actions">
              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={toggle}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </ActionTooltip>
          )}
        >
          <button
            type="button"
            data-dropdown-item
            onClick={() => scopedToast.info(`Viewing ${row.name}`)}
            className="flex w-full items-center rounded-lg px-2.5 py-1.5 text-xs hover:bg-theme-background"
          >
            View details
          </button>
          <button
            type="button"
            data-dropdown-item
            onClick={() => setDeleteOpen(true)}
            className="flex w-full items-center rounded-lg px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-500/10 dark:text-red-400"
          >
            Delete
          </button>
        </BaseDropdown>
      ),
    },
  ];

  const totalPages = Math.max(1, Math.ceil(DEMO_PROJECTS.length / pageSize));
  const pagedRows = DEMO_PROJECTS.slice((page - 1) * pageSize, page * pageSize);

  const triggerFullscreenLoader = () => {
    setOverlayLoading(true);
    setTimeout(() => setOverlayLoading(false), 1400);
  };

  return (
    <div className="space-y-10 pb-12">
      <PageHeader
        title="Components"
        description="Live playground for every primitive in src/components/ui/. Toggle light/dark mode in the header to verify tokens."
      />

      {/* Overlays — clean heading + hairline divider instead of nested cards */}
      <section className="space-y-4 border-b border-theme-border pb-8">
        <h3 className="text-sm font-semibold text-theme-text">1. Overlays</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
            Open Drawer
          </Button>
          <Button
            variant="danger"
            leftIcon={<Trash2 className="h-4 w-4" />}
            onClick={() => setDeleteOpen(true)}
          >
            Delete Confirm
          </Button>
          <ActionTooltip label="Tooltip with auto-flip">
            <Button variant="ghost" size="sm">
              Hover / focus tooltip
            </Button>
          </ActionTooltip>
          <BaseDropdown
            trigger={({ toggle }) => (
              <Button variant="secondary" size="sm" onClick={toggle}>
                Dropdown menu
              </Button>
            )}
          >
            <button
              type="button"
              data-dropdown-item
              onClick={() => scopedToast.success("Action A triggered")}
              className="flex w-full rounded-lg px-2.5 py-1.5 text-xs hover:bg-theme-background"
            >
              Action A
            </button>
            <button
              type="button"
              data-dropdown-item
              onClick={() => scopedToast.info("Action B triggered")}
              className="flex w-full rounded-lg px-2.5 py-1.5 text-xs hover:bg-theme-background"
            >
              Action B
            </button>
          </BaseDropdown>
        </div>
      </section>

      {/* Forms */}
      <section className="space-y-4 border-b border-theme-border pb-8">
        <h3 className="text-sm font-semibold text-theme-text">2. Forms</h3>
        <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
          <Input
            label="Workspace name"
            placeholder="Acme Corp"
            helperText="Displayed in sidebar & SEO titles."
          />
          <Input
            label="Email with error"
            defaultValue="bad-email"
            error="Enter a valid email address."
          />
          <Select
            label="Role (searchable BaseDropdown)"
            options={ROLE_OPTIONS}
            value={selectedRole}
            onChange={setSelectedRole}
            searchable
          />
          <div className="flex flex-col justify-end gap-2 pb-1">
            <Checkbox
              label="Enable audit logging"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              helperText={`Checked: ${String(checked)}`}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button isLoading>Saving...</Button>
          <ActionTooltip label="Add item">
            <Button size="icon" variant="secondary" aria-label="Add item">
              <Plus className="h-4 w-4" />
            </Button>
          </ActionTooltip>
        </div>
      </section>

      {/* Toasts */}
      <section className="space-y-4 border-b border-theme-border pb-8">
        <h3 className="text-sm font-semibold text-theme-text">3. Toast System (premiumToast)</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => scopedToast.success("Saved: Changes synced to your workspace.")}
          >
            Success
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              scopedToast.error(
                "Request failed: Server returned a 500 error while saving the project record."
              )
            }
          >
            Error (auto-split)
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => scopedToast.warning("Storage is at 90% capacity")}
          >
            Warning
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => scopedToast.info("New keyboard shortcut available")}
          >
            Info
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => scopedToast.upload("Uploading assets...", { progress: 64 })}
          >
            Upload bar
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              scopedToast.update("Update ready", {
                description: "Reload to apply v2.1.",
                action: { label: "Reload", onClick: () => scopedToast.success("Reloaded!") },
              })
            }
          >
            Update action
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              scopedToast.message("Comment from Maya", {
                description: "Looks good — ready to ship.",
                avatarFallback: "M",
              })
            }
          >
            Message
          </Button>
          <Button
            size="sm"
            onClick={() =>
              scopedToast.promise(
                () => new Promise((resolve) => setTimeout(resolve, 2000)),
                {
                  loading: "Exporting report...",
                  success: "Report exported",
                  error: "Export failed",
                },
                { simulateProgress: true }
              )
            }
          >
            Promise + Progress
          </Button>
        </div>
      </section>

      {/* Loaders & States */}
      <section className="space-y-5 border-b border-theme-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-theme-text">
            4. Loaders, Skeletons &amp; States
          </h3>
          <Button size="sm" variant="secondary" onClick={triggerFullscreenLoader}>
            Preview fullscreen loader
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-8 rounded-2xl border border-theme-border bg-theme-surface p-5">
          <div className="flex flex-col items-center gap-2">
            <LogoLoader variant="orbit" size="md" />
            <span className="text-xs text-theme-muted">orbit</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <LogoLoader variant="trace" size="md" />
            <span className="text-xs text-theme-muted">trace</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <LogoLoader variant="wave" size="md" />
            <span className="text-xs text-theme-muted">wave</span>
          </div>
          <div className="flex min-w-[160px] flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <LoadingState
            title="Loading section"
            description="Inline polite status loader"
            className="min-h-[180px] rounded-2xl border border-theme-border bg-theme-surface"
          />
          <EmptyState
            title="No records yet"
            message="Create your first item to get started."
            actionLabel="Create item"
            onAction={() => scopedToast.info("Create clicked")}
          />
          <ErrorState
            message="Connection timed out while loading data."
            onRetry={() => scopedToast.success("Retrying...")}
          />
        </div>
      </section>

      {/* Data Display */}
      <section className="space-y-4 border-b border-theme-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-theme-text">
            5. Table &amp; Responsive Pagination
          </h3>
          <Button size="sm" variant="secondary" onClick={() => setTableLoading((v) => !v)}>
            {tableLoading ? "Show rows" : "Show skeleton"}
          </Button>
        </div>
        <Table
          columns={columns}
          data={pagedRows}
          getRowKey={(r) => r.id}
          isLoading={tableLoading}
          loadingRows={3}
          renderMobileItem={(r) => (
            <div className="m-3 rounded-xl border border-theme-border bg-theme-surface p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-theme-text">{r.name}</p>
                <Badge tone={STATUS_TONE[r.status]} className="capitalize">
                  {r.status}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-theme-muted">{r.client}</p>
              <p className="mt-2 text-xs font-medium text-theme-text tabular-nums">
                ${r.budget.toLocaleString()}
              </p>
            </div>
          )}
          wrapMobileItem={false}
          pagination={{
            page,
            totalPages,
            totalItems: DEMO_PROJECTS.length,
            pageSize,
            pageSizeOptions: [2, 3, 5],
            onPageChange: setPage,
            onPageSizeChange: (next) => {
              setPageSize(next);
              setPage(1);
            },
          }}
        />
      </section>

      {/* RBAC */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-theme-text">6. RBAC Gating (FeatureGated)</h3>
        <FeatureGated
          permission="projects.edit"
          fallback={
            <p className="text-xs text-theme-muted">Hidden: missing projects.edit permission.</p>
          }
        >
          <p className="text-xs text-emerald-600 dark:text-emerald-400">
            Visible: current user has <code>projects.edit</code> (or wildcard/superadmin access).
          </p>
        </FeatureGated>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Example Modal"
        description="Supports Escape close, backdrop click, sizes sm–6xl, and multi-dialog scroll lock."
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                scopedToast.success("Saved from modal");
              }}
            >
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input label="Title" placeholder="Quarterly report" />
          <Select label="Role" options={ROLE_OPTIONS} value={selectedRole} onChange={setSelectedRole} />
        </div>
      </Modal>

      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Example Drawer"
        description="Slide-over panel using the same semantic tokens and scroll lock."
        footer={
          <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
            Close
          </Button>
        }
      >
        <p className="text-sm text-theme-muted">
          Place filters, detail panels, or quick-edit forms here without leaving the current page.
        </p>
      </Drawer>

      <DeleteConfirmation
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          scopedToast.success("Item deleted");
        }}
      />

      <LoadingComponent visible={overlayLoading} label="Refreshing workspace..." variant="orbit" />
    </div>
  );
}
