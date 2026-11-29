import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { buildSsrPrefetch } from "../ssrCaller";
import { composeHtml, fallbackHtml } from "../seoHtml";
import { registerSeoRoutes } from "../seoRoutes";

export async function setupVite(app: Express, server: Server) {
  const vite = await createViteServer({ ...viteConfig, configFile: false, server: { middlewareMode: true, hmr: { server }, allowedHosts: true }, appType: "custom" });
  registerSeoRoutes(app);
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      let template = await fs.promises.readFile(path.resolve(import.meta.dirname, "../..", "client", "index.html"), "utf-8");
      template = template.replace('src="/src/entry-client.tsx"', `src="/src/entry-client.tsx?v=${nanoid()}"`);
      template = await vite.transformIndexHtml(url, template);
      template = template.replace("</head>", '<link rel="stylesheet" href="/src/index.css?direct" data-ssr-dev-css></head>');
      const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
      const result = await render(url, buildSsrPrefetch(req, res));
      res.status(result.head.notFound ? 404 : 200).set("Cache-Control", "no-cache").type("html").end(composeHtml(template, result.html, result.head, result.dehydratedState));
    } catch (error) {
      vite.ssrFixStacktrace(error as Error);
      console.error("[SSR] dev render failed:", error);
      next(error);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath = process.env.NODE_ENV === "development" ? path.resolve(import.meta.dirname, "../..", "dist/public") : path.resolve(import.meta.dirname, "public");
  const entryPath = process.env.NODE_ENV === "development" ? path.resolve(import.meta.dirname, "../..", "dist/server-ssr/entry-server.js") : path.resolve(import.meta.dirname, "server-ssr/entry-server.js");
  registerSeoRoutes(app);
  app.use(express.static(distPath, { index: false, redirect: false }));
  app.use("*", async (req, res) => {
    const template = await fs.promises.readFile(path.join(distPath, "index.html"), "utf-8");
    try {
      const { render } = await import(entryPath);
      const result = await render(req.originalUrl, buildSsrPrefetch(req, res));
      res.status(result.head.notFound ? 404 : 200).set("Cache-Control", "no-cache").type("html").end(composeHtml(template, result.html, result.head, result.dehydratedState));
    } catch (error) {
      console.error("[SSR] render failed, serving shell:", error);
      res.status(200).set("Cache-Control", "no-cache").type("html").end(fallbackHtml(template, req.originalUrl));
    }
  });
}
