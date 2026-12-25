const ACCESS_TOKEN_KEY = "auth_access_token";
const REFRESH_TOKEN_KEY = "auth_refresh_token";
const ORG_ID_KEY = "active_organization_id";
const BRANCH_ID_KEY = "active_branch_id";

export function getAccessToken(): string | null {
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getRefreshToken(): string | null {
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setTokens(accessToken: string, refreshToken?: string): void {
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    if (refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearTokens(): void {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // Ignore
  }
}

export function getActiveOrgId(): string | null {
  try {
    return localStorage.getItem(ORG_ID_KEY);
  } catch {
    return null;
  }
}

export function getActiveBranchId(): string | null {
  try {
    return localStorage.getItem(BRANCH_ID_KEY);
  } catch {
    return null;
  }
}

export function setTenantContext(orgId: string | null, branchId: string | null = null): void {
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

/**
 * Checks whether a JWT exists and has not expired.
 */
export function isTokenValid(token: string | null = getAccessToken(), leewaySeconds = 10): boolean {
  if (!token) return false;
  const payload = decodeJwtPayload(token);
  if (!payload) return false;
  if (typeof payload.exp !== "number") return true;
  const nowSeconds = Math.floor(Date.now() / 1000);
  return payload.exp > nowSeconds + leewaySeconds;
}
