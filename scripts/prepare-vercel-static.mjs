import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "dist/public");
const destination = path.join(root, "dist/vercel-public");
await fs.rm(destination, { recursive: true, force: true });
await fs.cp(source, destination, { recursive: true });
// The template is included privately in the storefront function, not published as
// a static homepage. Vercel's filesystem routing must not bypass server rendering.
await fs.rm(path.join(destination, "index.html"), { force: true });
console.log("Vercel static assets prepared; HTML is owned by the storefront renderer.");
