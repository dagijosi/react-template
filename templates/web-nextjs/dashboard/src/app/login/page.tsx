"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormErrorBoundary } from "@/components/errors/FormErrorBoundary";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { useLoginMutation } from "@/connections/Auth";
import { loginSchema, type LoginFormValues } from "@/schemas/auth";
import { useAuthStore } from "@/store/authStore";
import { flattenBackendErrors } from "@/utils/backendErrors";
import { CustomError } from "@/utils/error";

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
    <div className="space-y-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium">{t("auth.email")}</label>
          <Input type="email" placeholder="you@company.com" {...register("email")} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium">{t("auth.password")}</label>
          <Input type="password" placeholder="••••••••" {...register("password")} />
          {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting || loginMutation.isPending}>
          {t("auth.signIn")}
        </Button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-1 border-t" />
        <span className="px-2 text-[11px] text-muted-foreground">or</span>
        <div className="flex-1 border-t" />
      </div>

      <Button type="button" variant="secondary" className="w-full" onClick={handleDemoSignIn}>
        Continue with demo account
      </Button>
    </div>
  );
}

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) router.replace(getSafeReturnTo());
  }, [isAuthenticated, router]);

  return (
    <div className="flex min-h-dvh items-center justify-center p-6">
      <Card className="w-full max-w-sm space-y-5">
        <div className="space-y-3">
          <Logo size={36} />
          <div>
            <h1 className="text-lg font-semibold tracking-tight">{t("auth.signIn")}</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Zod + React Hook Form + TanStack Query wired to your auth API.
            </p>
          </div>
        </div>
        <FormErrorBoundary>
          <LoginForm />
        </FormErrorBoundary>
      </Card>
    </div>
  );
}
