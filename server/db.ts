import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, promoCodes, type InsertPromoCode } from "../drizzle/schema";
import { ENV } from './_core/env';
import { normalizeDatabaseUrl } from "./databaseUrl";

let _db: ReturnType<typeof drizzle> | null = null;

function createDatabase(connectionString: string) {
  const connectionUrl = new URL(normalizeDatabaseUrl(connectionString));
  const hostname = connectionUrl.hostname;

  if (hostname.endsWith(".tidbcloud.com")) {
    // Keep the explicitly configured application or preview schema.
    // normalizeDatabaseUrl handles only the legacy restricted sys setup.
    return drizzle({
      connection: {
        uri: connectionUrl.toString(),
        ssl: {
          minVersion: "TLSv1.2",
          rejectUnauthorized: true,
        },
      },
    });
  }

  return drizzle(connectionString);
}

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = createDatabase(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

async function requirePromoDb() {
  const db = await getDb();
  if (!db) throw new Error("Promo-code database is unavailable.");
  return db;
}

export async function listPromoRows() {
  const db = await requirePromoDb();
  return db.select().from(promoCodes).orderBy(desc(promoCodes.createdAtMs), desc(promoCodes.id));
}

export async function findPromoRow(code: string) {
  const db = await requirePromoDb();
  const [row] = await db.select().from(promoCodes).where(eq(promoCodes.code, code)).limit(1);
  return row;
}

export async function insertPromoRow(input: InsertPromoCode) {
  const db = await requirePromoDb();
  await db.insert(promoCodes).values(input);
  return findPromoRow(input.code);
}

export async function updatePromoRow(id: number, input: Omit<InsertPromoCode, "id" | "createdAtMs">) {
  const db = await requirePromoDb();
  await db.update(promoCodes).set(input).where(eq(promoCodes.id, id));
  const [row] = await db.select().from(promoCodes).where(eq(promoCodes.id, id)).limit(1);
  return row;
}
