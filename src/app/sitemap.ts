import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";

import { siteUrl } from "@/config/site";

function getAppRoutes(directory: string, relativeDirectory = ""): string[] {
  const routes: string[] = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) {
      continue;
    }

    if (entry.name === "api") {
      continue;
    }

    const relativePath = path.join(relativeDirectory, entry.name);
    const routeDirectory = path.join(directory, entry.name);

    const pageFile = path.join(routeDirectory, "page.tsx");
    if (existsSync(pageFile)) {
      routes.push(`/${relativePath.split(path.sep).join("/")}`);
    }

    routes.push(...getAppRoutes(routeDirectory, relativePath));
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDirectory = path.join(process.cwd(), "src", "app");
  const routePaths = getAppRoutes(appDirectory);

  if (statSync(path.join(appDirectory, "page.tsx")).isFile()) {
    routePaths.unshift("/");
  }

  return [...new Set(routePaths)].sort((a, b) => a.localeCompare(b)).map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/blog") ? 0.95 : 0.8,
  }));
}
