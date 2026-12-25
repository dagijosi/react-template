#!/usr/bin/env node

import prompts from "prompts";
import fs from "fs-extra";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PLATFORMS = [
  {
    title: "Web — React (Vite)",
    value: "web-react",
    description: "Fast SPA setup with React 19, TypeScript, Vite 8, and Tailwind CSS v4.",
    templates: [
      {
        title: "Dashboard (Full Package)",
        value: "dashboard",
        base: "_base",
        description: "Sidebar + top header, config-driven routes, RBAC, 401 refresh lock, Query v5, Zustand v5, i18n & Zod.",
      },
      {
        title: "Landing Page",
        value: "landing",
        base: "_base",
        description: "Lean marketing site with hero, showcase grid, features, CTA, and Motion.",
      },
    ],
  },
  {
    title: "Web — Next.js (App Router)",
    value: "web-nextjs",
    description: "Full-stack React framework with Next.js 16, TypeScript, and Tailwind CSS v4.",
    templates: [
      {
        title: "Dashboard (Full Package)",
        value: "dashboard",
        base: "_base",
        description: "App Router (dashboard) layout, collapsible sidebar + top header, Query v5 & Zustand v5.",
      },
      {
        title: "Landing Page",
        value: "landing",
        base: "_base",
        description: "SEO-ready marketing site with hero, showcase grid, features, CTA, and Motion.",
      },
    ],
  },
];

const PACKAGE_MANAGERS = [
  { title: "npm", value: "npm" },
  { title: "pnpm", value: "pnpm" },
  { title: "yarn", value: "yarn" },
  { title: "bun", value: "bun" },
  { title: "Skip install", value: "skip" },
];

function sanitizePackageName(name) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9._-]/g, "")
      .replace(/^[._-]+/, "") || "my-app"
  );
}

function validateProjectName(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Project name is required.";
  if (/[<>:"|?*]/.test(trimmed)) return "Project name contains invalid characters.";
  if (trimmed === "." || trimmed === "..") return "Please choose a valid folder name.";
  const target = path.resolve(process.cwd(), trimmed);
  if (fs.existsSync(target) && fs.readdirSync(target).length > 0) {
    return `Directory "${trimmed}" already exists and is not empty.`;
  }
  return true;
}

function sortKeys(obj) {
  if (!obj) return undefined;
  return Object.keys(obj)
    .sort()
    .reduce((acc, key) => {
      acc[key] = obj[key];
      return acc;
    }, {});
}

async function mergePackageJson(destPkgPath, overlayPkgPath, projectName) {
  const basePkg = (await fs.pathExists(destPkgPath)) ? await fs.readJson(destPkgPath) : {};
  const overlayPkg = (await fs.pathExists(overlayPkgPath)) ? await fs.readJson(overlayPkgPath) : {};

  const merged = {
    ...basePkg,
    ...overlayPkg,
    name: sanitizePackageName(projectName),
    scripts: { ...basePkg.scripts, ...overlayPkg.scripts },
    dependencies: sortKeys({ ...basePkg.dependencies, ...overlayPkg.dependencies }),
    devDependencies: sortKeys({ ...basePkg.devDependencies, ...overlayPkg.devDependencies }),
  };

  await fs.writeJson(destPkgPath, merged, { spaces: 2 });
}

export async function scaffold({ platformId, templateId, projectName, destinationPath }) {
  const platform = PLATFORMS.find((p) => p.value === platformId);
  if (!platform) throw new Error(`Platform "${platformId}" not found.`);

  const template = platform.templates.find((t) => t.value === templateId);
  if (!template) throw new Error(`Template "${templateId}" not found for "${platformId}".`);

  const platformDir = path.join(__dirname, "templates", platformId);
  const baseDir = template.base ? path.join(platformDir, template.base) : null;
  const overlayDir = path.join(platformDir, templateId);

  const ignoreFilter = (src) => {
    const base = path.basename(src);
    return base !== "node_modules" && base !== "dist";
  };

  if (baseDir && (await fs.pathExists(baseDir))) {
    await fs.copy(baseDir, destinationPath, { filter: ignoreFilter });
  }

  await fs.copy(overlayDir, destinationPath, {
    overwrite: true,
    filter: (src) => {
      if (!ignoreFilter(src)) return false;
      // Merge package.json instead of overwriting it raw
      if (path.resolve(src) === path.resolve(overlayDir, "package.json")) return false;
      return true;
    },
  });

  await mergePackageJson(
    path.join(destinationPath, "package.json"),
    path.join(overlayDir, "package.json"),
    projectName
  );
}

function runInstall(packageManager, cwd) {
  return new Promise((resolve, reject) => {
    const command = process.platform === "win32" ? `${packageManager}.cmd` : packageManager;
    const child = spawn(command, ["install"], {
      cwd,
      stdio: "inherit",
      shell: false,
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${packageManager} install exited with code ${code}`));
    });
  });
}

async function main() {
  const argName = process.argv[2];

  const onCancel = () => {
    console.log("\nSetup cancelled.");
    process.exit(0);
  };

  console.log("\nreact-dagis — multi-platform starter CLI\n");

  const platformAnswer = await prompts(
    [
      {
        type: argName ? null : "text",
        name: "projectName",
        message: "Project name",
        initial: "my-app",
        validate: validateProjectName,
      },
      {
        type: PLATFORMS.length > 1 ? "select" : null,
        name: "platform",
        message: "Choose a platform",
        choices: PLATFORMS.map(({ title, value, description }) => ({ title, value, description })),
      },
    ],
    { onCancel }
  );

  const projectName = (argName || platformAnswer.projectName).trim();
  if (argName) {
    const check = validateProjectName(argName);
    if (check !== true) {
      console.error(`\nError: ${check}`);
      process.exit(1);
    }
  }

  const platformId = platformAnswer.platform || PLATFORMS[0].value;
  const platform = PLATFORMS.find((p) => p.value === platformId);

  const templateAnswer = await prompts(
    [
      {
        type: "select",
        name: "template",
        message: `Choose a ${platform.title} template`,
        choices: platform.templates.map(({ title, value, description }) => ({
          title,
          value,
          description,
        })),
      },
      {
        type: "select",
        name: "packageManager",
        message: "Install dependencies with",
        choices: PACKAGE_MANAGERS,
        initial: 0,
      },
    ],
    { onCancel }
  );

  const destinationPath = path.resolve(process.cwd(), projectName);

  console.log(`\nScaffolding "${projectName}" (${platformId} / ${templateAnswer.template})...`);
  await scaffold({
    platformId,
    templateId: templateAnswer.template,
    projectName,
    destinationPath,
  });

  if (templateAnswer.packageManager !== "skip") {
    console.log(`\nInstalling dependencies with ${templateAnswer.packageManager}...\n`);
    try {
      await runInstall(templateAnswer.packageManager, destinationPath);
    } catch (err) {
      console.error(`\nFailed to install dependencies: ${err.message}`);
      console.log(
        `You can run it manually:\n  cd ${projectName}\n  ${templateAnswer.packageManager} install\n`
      );
      process.exit(1);
    }
  }

  const runCmd =
    templateAnswer.packageManager === "skip" || templateAnswer.packageManager === "npm"
      ? "npm run dev"
      : `${templateAnswer.packageManager} dev`;

  console.log(`\nDone! Next steps:\n`);
  console.log(`  cd ${projectName}`);
  if (templateAnswer.packageManager === "skip") {
    console.log(`  npm install`);
  }
  console.log(`  ${runCmd}\n`);
  const themeFile = platformId === "web-nextjs" ? "src/app/globals.css" : "src/index.css";
  console.log(`Customize branding & nav in: src/config/site.ts`);
  console.log(`Customize theme & colors in: ${themeFile}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error("\nUnexpected error:", err.message);
    process.exit(1);
  });
}
