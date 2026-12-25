import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { authApi } from "@/connections/Auth/function";
import { queryKeys } from "@/constants/queryKeys";
import { useAuthStore } from "@/store/authStore";
import { handleError } from "@/utils/error";

export function useMeQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: authApi.me,
    enabled,
  });
}

export function useBootstrapQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.auth.bootstrap(),
    queryFn: authApi.bootstrap,
    enabled,
  });
}

export function useLoginMutation() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setAuth(data);
      qc.invalidateQueries({ queryKey: queryKeys.auth.all });
      toast.success(`Welcome back, ${data.user.name}`);
    },
    onError: (err) => handleError(err, "Unable to sign in"),
  });
}

export function useLogoutMutation() {
  const logout = useAuthStore((s) => s.logout);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      logout();
      qc.clear();
    },
  });
}

export function useSwitchContextMutation() {
  const updateUser = useAuthStore((s) => s.updateUser);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: authApi.switchContext,
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
      // Invalidate all tenant-scoped queries after org/branch switch
      qc.invalidateQueries();
      toast.success("Workspace switched");
    },
    onError: (err) => handleError(err, "Failed to switch workspace"),
  });
}
