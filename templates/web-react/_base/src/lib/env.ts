import { siteConfig } from "@/config/site";

export const env = {
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  apiUrl: siteConfig.apiBaseUrl,
} as const;
