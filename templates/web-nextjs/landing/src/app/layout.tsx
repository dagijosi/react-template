import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LandingHeader } from "@/components/layout/LandingHeader";
import { Providers } from "@/components/providers/Providers";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;if(s==="dark"||(!s&&d)){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <div className="flex min-h-dvh flex-col">
            <LandingHeader />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">{children}</main>
            <footer className="mt-16 border-t">
              <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
                <span>
                  &copy; {new Date().getFullYear()} {siteConfig.name}
                </span>
                <span>{siteConfig.footerText}</span>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
