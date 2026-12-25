export type ProjectStatus = "active" | "review" | "completed";

export interface DemoProject {
  id: string;
  name: string;
  client: string;
  category?: string;
  status: ProjectStatus;
  progress: number;
  budget: number;
  updatedAt: string;
  highlight?: string;
  summary: string;
}

/**
 * Shared domain dataset reused across templates (dashboard tables/KPIs,
 * landing showcase cards, Next.js views, and mobile lists).
 * Replace or remove `src/data/demo.ts` once connected to your real API.
 */
export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "prj-01",
    name: "Kala Inventory Suite",
    client: "Addis Wholesale Co.",
    category: "Operations",
    status: "active",
    progress: 82,
    budget: 28500,
    updatedAt: "18m ago",
    highlight: "3.4k SKUs synced live",
    summary:
      "Multi-warehouse stock ledger with barcode intake, automated reorder thresholds, and branch transfer approvals.",
  },
  {
    id: "prj-02",
    name: "LedgerFlow Billing",
    client: "Solstice Cloud",
    category: "Fintech",
    status: "review",
    progress: 94,
    budget: 22400,
    updatedAt: "3h ago",
    highlight: "99.98% invoice accuracy",
    summary:
      "Usage-based subscription billing with automated tax calculation, smart retries, and downloadable audit statements.",
  },
  {
    id: "prj-03",
    name: "Pulse Field Mobile",
    client: "Horizon Fleet",
    category: "Mobile",
    status: "active",
    progress: 61,
    budget: 34800,
    updatedAt: "1d ago",
    highlight: "Offline-first sync",
    summary:
      "Dispatch and inspection app for field technicians featuring route check-ins, photo proof, and instant supervisor handoffs.",
  },
  {
    id: "prj-04",
    name: "Noma Design System",
    client: "Internal Platform",
    category: "UI Architecture",
    status: "completed",
    progress: 100,
    budget: 14500,
    updatedAt: "2d ago",
    highlight: "42 accessible primitives",
    summary:
      "Unified semantic token layer, dark/light theming, and keyboard-safe overlay primitives shared across web and mobile apps.",
  },
  {
    id: "prj-05",
    name: "Harbor Vendor Portal",
    client: "Verve Retail Group",
    category: "B2B SaaS",
    status: "review",
    progress: 88,
    budget: 19200,
    updatedAt: "4d ago",
    highlight: "60% faster onboarding",
    summary:
      "Self-serve supplier portal covering KYC document verification, contract sign-offs, and purchase order tracking.",
  },
  {
    id: "prj-06",
    name: "Signal Analytics Hub",
    client: "MetricLabs",
    category: "Analytics",
    status: "completed",
    progress: 100,
    budget: 26000,
    updatedAt: "6d ago",
    highlight: "<120ms query response",
    summary:
      "Executive reporting workspace with cohort retention views, scheduled CSV exports, and role-scoped team dashboards.",
  },
];
