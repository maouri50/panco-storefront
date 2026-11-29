import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const projectRoot = path.resolve(import.meta.dirname, "..");

describe("Interpanco Vercel deployment configuration", () => {
  it("builds the Vite storefront and routes API traffic to the bundled serverless adapter", () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, "vercel.json"), "utf8")) as {
      framework?: string;
      buildCommand?: string;
      outputDirectory?: string;
      routes?: Array<{ src?: string; dest?: string; handle?: string }>;
    };

    expect(vercelConfig).toMatchObject({
      framework: "vite",
      buildCommand: "pnpm run build:vercel",
      outputDirectory: "dist/vercel-public",
    });
    const packageJson = JSON.parse(fs.readFileSync(path.join(projectRoot, "package.json"), "utf8")) as {
      scripts?: Record<string, string>;
    };
    expect(packageJson.scripts?.["build:vercel"]).toContain("NODE_ENV=production vite build");
    expect(packageJson.scripts?.["build:vercel"]).toContain("node scripts/prepare-vercel-static.mjs");
    expect(vercelConfig.routes).toContainEqual({ src: "/api/(.*)", dest: "/api/[...path]" });
    expect(vercelConfig.routes).toContainEqual({ src: "/(.*)", dest: "/api/storefront" });
    const rootRoute = vercelConfig.routes!.findIndex(route => route.src === "/" && route.dest === "/api/storefront");
    const filesystemRoute = vercelConfig.routes!.findIndex(route => route.handle === "filesystem");
    expect(rootRoute).toBeGreaterThanOrEqual(0);
    expect(rootRoute).toBeLessThan(filesystemRoute);
    expect(packageJson.scripts?.["build:vercel"]).toContain("vite.config.ssr.ts");
    expect(fs.existsSync(path.join(projectRoot, "server", "vercelApiApp.ts"))).toBe(true);
    expect(fs.existsSync(path.join(projectRoot, "api", "[...path].mjs"))).toBe(true);
    expect(fs.existsSync(path.join(projectRoot, "scripts", "prepare-vercel-static.mjs"))).toBe(true);
  });
});
