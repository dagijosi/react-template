const ACCESS_TOKEN_KEY = "auth_access_token";
const REFRESH_TOKEN_KEY = "auth_refresh_token";
const ORG_ID_KEY = "active_organization_id";
const BRANCH_ID_KEY = "active_branch_id";

const hasWindow = () => typeof window !== "undefined";

export function getAccessToken(): string | null {
  if (!hasWindow()) return null;
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getRefreshToken(): string | null {
  if (!hasWindow()) return null;
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setTokens(accessToken: string, refreshToken?: string): void {
  if (!hasWindow()) return;
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  } catch {
    // Ignore
  }
}

export function clearTokens(): void {
  if (!hasWindow()) return;
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // Ignore
  }
}

export function getActiveOrgId(): string | null {
  if (!hasWindow()) return null;
  try {
    return localStorage.getItem(ORG_ID_KEY);
  } catch {
    return null;
  }
}

export function getActiveBranchId(): string | null {
  if (!hasWindow()) return null;
  try {
    return localStorage.getItem(BRANCH_ID_KEY);
  } catch {
    return null;
  }
}

export function setTenantContext(orgId: string | null, branchId: string | null = null): void {
  if (!hasWindow()) return;
  try {
    if (orgId) localStorage.setItem(ORG_ID_KEY, orgId);
    else localStorage.removeItem(ORG_ID_KEY);

    if (branchId) localStorage.setItem(BRANCH_ID_KEY, branchId);
    else localStorage.removeItem(BRANCH_ID_KEY);
  } catch {
    // Ignore
  }
}

export function clearTenantContext(): void {
  setTenantContext(null, null);
}

interface JwtPayload {
  exp?: number;
}

function decodeJwtPayload(token: string): JwtPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    return JSON.parse(atob(padded)) as JwtPayload;
  } catch {
    return null;
  }
}

export function isTokenValid(token: string | null = getAccessToken(), leewaySeconds = 10): boolean {
  if (!token) return false;
  const payload = decodeJwtPayload(token);
  if (!payload) return false;
  if (typeof payload.exp !== "number") return true;
  return payload.exp > Math.floor(Date.now() / 1000) + leewaySeconds;
}
