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
      rewrites?: Array<{ source: string; destination: string }>;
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
    expect(vercelConfig.rewrites).toContainEqual({ source: "/api/:path*", destination: "/api/[...path]" });
    expect(vercelConfig.rewrites).toContainEqual({ source: "/:path*", destination: "/api/storefront" });
    expect(packageJson.scripts?.["build:vercel"]).toContain("vite.config.ssr.ts");
    expect(fs.existsSync(path.join(projectRoot, "server", "vercelApiApp.ts"))).toBe(true);
    expect(fs.existsSync(path.join(projectRoot, "api", "[...path].mjs"))).toBe(true);
    expect(fs.existsSync(path.join(projectRoot, "scripts", "prepare-vercel-static.mjs"))).toBe(true);
  });
});
