import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { sql } from "drizzle-orm";
import { getDb } from "../server/db";

async function main() {
  if (process.env.VERCEL_ENV !== "production") {
    console.info("[release-migration] Production environment not selected; skipped.");
    return;
  }

  if (!process.env.DATABASE_URL) {
    console.error("[release-migration] Production database configuration is unavailable.");
    process.exitCode = 1;
    return;
  }

  const db = await getDb();
  if (!db) {
    console.error("[release-migration] Could not initialize the production database connection.");
    process.exitCode = 1;
    return;
  }

  try {
    const migrationPath = fileURLToPath(new URL("../drizzle/0003_fast_venom.sql", import.meta.url));
    const migration = (await readFile(migrationPath, "utf8")).replace(/^CREATE TABLE\s+/i, "CREATE TABLE IF NOT EXISTS ");
    await db.execute(sql.raw(migration));

    const columns = await db.execute(sql.raw("SHOW COLUMNS FROM `promo_codes`"));
    const rows = Array.isArray(columns) && Array.isArray(columns[0]) ? columns[0] : [];
    const names = new Set(rows.map((column: any) => String(Array.isArray(column) ? column[0] : column.Field)));
    const required = ["id", "code", "amountDh", "scope", "productIdsJson", "active", "createdAtMs", "updatedAtMs"];
    if (required.some(name => !names.has(name))) {
      console.error("[release-migration] The promo table does not match the expected schema.");
      process.exitCode = 1;
      return;
    }

    console.info("[release-migration] Production promo table is ready.");
  } catch {
    // Do not emit driver errors: some database libraries include connection details.
    console.error("[release-migration] Production promo-table migration failed; connection details were withheld.");
    process.exitCode = 1;
  } finally {
    try {
      await (db as any).$client?.end();
    } catch {
      // Do not mask the migration result with a shutdown error.
    }
  }
}

await main();
