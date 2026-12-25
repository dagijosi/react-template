import { ArrowRight, Layers, Palette, Zap } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/config/site";
import { DEMO_PROJECTS, type ProjectStatus } from "@/data/demo";

const FEATURES = [
  {
    icon: Palette,
    title: "Single-file theming",
    description: "Adjust palette, borders, and type once in src/index.css to restyle every section.",
  },
  {
    icon: Layers,
    title: "Swappable sections",
    description: "Edit copy, links, and project showcases cleanly from site.ts and data/demo.ts.",
  },
  {
    icon: Zap,
    title: "Lean by default",
    description: "No extra state libraries or unused packages — ships fast and stays easy to maintain.",
  },
];

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

export function LandingPage() {
  return (
    <div className="space-y-20 py-14 sm:py-20">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl space-y-5 text-center"
      >
        <Badge>{siteConfig.shortName}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {siteConfig.tagline}
        </h1>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <a href="#showcase">
            <Button size="lg">
              View showcase
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
          <a href="#features">
            <Button size="lg" variant="secondary">
              How it&apos;s built
            </Button>
          </a>
        </div>
      </motion.section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 space-y-6">
        <div className="space-y-1 text-center">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Designed for speed</h2>
          <p className="text-sm text-muted-foreground">
            Clean structure you can adapt in minutes for any client or personal launch.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="h-full space-y-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--muted)]">
                  <item.icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-medium">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Showcase using shared DEMO_PROJECTS dataset */}
      <section id="showcase" className="scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Selected work</h2>
            <p className="text-sm text-muted-foreground">
              Rendered from the same shared demo dataset used in the Dashboard template.
            </p>
          </div>
          <Badge>{DEMO_PROJECTS.length} projects</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.22, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="flex h-full flex-col justify-between gap-4 hover:bg-[var(--surface-hover)]/40">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-muted-foreground">
                      {project.category ? `${project.category} · ${project.client}` : project.client}
                    </span>
                    <Badge tone={STATUS_TONE[project.status]} className="capitalize">
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-medium tracking-tight">{project.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  {project.highlight && (
                    <p className="pt-0.5 text-xs font-medium text-theme-text/80">
                      {project.highlight}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="scroll-mt-20">
        <Card className="flex flex-col items-center justify-between gap-4 px-6 py-10 text-center sm:flex-row sm:text-left">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight">Ready to make it yours?</h2>
            <p className="text-sm text-muted-foreground">
              Update <code className="rounded bg-[var(--muted)] px-1 py-0.5 text-xs">src/config/site.ts</code>{" "}
              and start shipping.
            </p>
          </div>
          <Button
            onClick={() => toast.success(`Edit src/config/site.ts to customize ${siteConfig.name}.`)}
          >
            Start building
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      </section>
    </div>
  );
}
