"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormErrorBoundary } from "@/components/errors/FormErrorBoundary";
import {
  ActionTooltip,
  Badge,
  Button,
  Checkbox,
  Input,
  Logo,
  premiumToast,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { useLoginMutation } from "@/connections/Auth";
import { DEMO_PROJECTS, type ProjectStatus } from "@/data/demo";
import { useTheme } from "@/hooks/useTheme";
import { loginSchema, type LoginFormValues } from "@/schemas/auth";
import { useAuthStore } from "@/store/authStore";
import { flattenBackendErrors } from "@/utils/backendErrors";
import { CustomError } from "@/utils/error";

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

function getSafeReturnTo(): string {
  if (typeof window === "undefined") return "/";
  const params = new URLSearchParams(window.location.search);
  const returnTo = params.get("returnTo");
  if (returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")) {
    return returnTo;
  }
  return "/";
}

function LoginForm() {
  const { t } = useTranslation();
  const router = useRouter();
  const loginMutation = useLoginMutation();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values, {
      onSuccess: () => router.replace(getSafeReturnTo()),
      onError: (err) => {
        if (err instanceof CustomError && err.errors) {
          const fieldErrors = flattenBackendErrors({ errors: err.errors });
          for (const [field, message] of Object.entries(fieldErrors)) {
            if (field === "email" || field === "password") {
              setError(field, { message });
            }
          }
        }
      },
    });
  };

  const handleDemoSignIn = () => {
    setAuth({
      accessToken: "demo.token.local",
      user: {
        id: "demo-user",
        name: "Demo Admin",
        email: "admin@acme.dev",
        role: "superadmin",
        permissions: ["*"],
        entitlements: ["projects", "analytics", "billing"],
        organizationId: "org-demo",
        onboardingCompleted: true,
        isPlatformAdmin: true,
      },
    });
    router.replace(getSafeReturnTo());
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label={t("auth.email")}
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="relative">
          <Input
            label={t("auth.password")}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            className="pr-10"
            error={errors.password?.message}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-[30px] right-2.5 flex h-6 w-6 items-center justify-center rounded-md text-theme-muted transition-colors hover:text-theme-text"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <Checkbox
            label="Remember me"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <button
            type="button"
            onClick={() =>
              premiumToast.info("Connect your password reset endpoint in connections/Auth/.")
            }
            className="text-xs font-medium text-theme-muted transition-colors hover:text-theme-text"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isSubmitting || loginMutation.isPending}
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {t("auth.signIn")}
        </Button>
      </form>

      <div className="relative flex items-center py-0.5">
        <div className="flex-1 border-t border-theme-border" />
        <span className="px-3 text-xs text-theme-muted">or</span>
        <div className="flex-1 border-t border-theme-border" />
      </div>

      <Button
        type="button"
        variant="secondary"
        size="lg"
        className="w-full"
        onClick={handleDemoSignIn}
      >
        Continue with demo account
      </Button>
    </div>
  );
}

export default function LoginPage() {
  const { dark, toggle } = useTheme();
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) router.replace(getSafeReturnTo());
  }, [isAuthenticated, router]);

  return (
    <div className="grid min-h-dvh bg-theme-background lg:grid-cols-[1.05fr_1fr]">
      <aside className="hidden flex-col justify-between border-r border-theme-border bg-theme-surface p-10 lg:flex">
        <div className="flex items-center gap-2.5">
          <Logo size={28} />
          <span className="text-sm font-semibold tracking-tight text-theme-text">
            {siteConfig.name}
          </span>
        </div>

        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-medium tracking-tight text-theme-text">
              {siteConfig.tagline}
            </h2>
            <p className="text-sm leading-relaxed text-theme-muted">
              Manage projects, monitor progress, and coordinate your team from one quiet workspace.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-theme-border bg-theme-background">
            <div className="flex items-center justify-between border-b border-theme-border px-4 py-2.5">
              <span className="text-xs font-medium text-theme-text">Recent projects</span>
              <span className="text-xs text-theme-muted tabular-nums">
                {DEMO_PROJECTS.length} active
              </span>
            </div>
            <div className="divide-y divide-theme-border">
              {DEMO_PROJECTS.slice(0, 3).map((project) => (
                <div key={project.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-theme-text">{project.name}</p>
                    <p className="truncate text-xs text-theme-muted">{project.client}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="text-xs text-theme-muted tabular-nums">
                      {project.progress}%
                    </span>
                    <Badge tone={STATUS_TONE[project.status]} className="capitalize">
                      {project.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-theme-muted">{siteConfig.footerText}</p>
      </aside>

      <main className="relative flex min-h-dvh flex-col items-center justify-center px-5 py-12 sm:px-8">
        <div className="absolute top-4 right-4">
          <ActionTooltip label={dark ? "Light mode" : "Dark mode"} placement="bottom">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 md:h-9 md:w-9"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggle}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </ActionTooltip>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm space-y-6"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 lg:hidden">
              <Logo size={32} />
              <span className="text-sm font-semibold tracking-tight text-theme-text">
                {siteConfig.name}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-medium tracking-tight text-theme-text">Sign in</h1>
              <p className="mt-1 text-sm text-theme-muted">
                Enter your email and password to access your workspace.
              </p>
            </div>
          </div>

          <FormErrorBoundary>
            <LoginForm />
          </FormErrorBoundary>
        </motion.div>
      </main>
    </div>
  );
}
