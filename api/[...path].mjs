// server/vercelApiApp.ts
import "dotenv/config";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import express from "express";

// server/routers.ts
import { TRPCError as TRPCError4 } from "@trpc/server";
import { z as z4 } from "zod";

// server/adminAuth.ts
import crypto2 from "node:crypto";
import { parse } from "cookie";
import { SignJWT, jwtVerify } from "jose";
var ADMIN_SESSION_COOKIE = "panco_admin_session";
var SESSION_DURATION_SECONDS = 60 * 60 * 12;
var getConfiguration = () => ({
  email: process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "",
  password: process.env.ADMIN_PASSWORD ?? "",
  sessionSecret: process.env.ADMIN_SESSION_SECRET ?? ""
});
var secretBytes = (value) => new TextEncoder().encode(value);
var fingerprint = (value) => crypto2.createHash("sha256").update(value).digest("hex");
var digestEquals = (left, right) => crypto2.timingSafeEqual(
  crypto2.createHash("sha256").update(left).digest(),
  crypto2.createHash("sha256").update(right).digest()
);
function getAdminConfigurationStatus() {
  const { email, password, sessionSecret } = getConfiguration();
  return {
    email: /^\S+@\S+\.\S+$/.test(email),
    password: password.length >= 12,
    sessionSecret: sessionSecret.length >= 32
  };
}
function isAdminConfigured() {
  const configuration = getAdminConfigurationStatus();
  return configuration.email && configuration.password && configuration.sessionSecret;
}
function verifyAdminCredentials(email, password) {
  if (!isAdminConfigured()) return false;
  const configuration = getConfiguration();
  return digestEquals(email.trim().toLowerCase(), configuration.email) && digestEquals(password, configuration.password);
}
async function issueAdminSessionToken(email) {
  const configuration = getConfiguration();
  if (!isAdminConfigured()) throw new Error("Interpanco admin credentials are not configured.");
  return new SignJWT({
    email: email.trim().toLowerCase(),
    role: "admin",
    passwordVersion: fingerprint(configuration.password)
  }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuer("panco-admin").setAudience("panco-admin").setIssuedAt().setExpirationTime(`${SESSION_DURATION_SECONDS}s`).sign(secretBytes(configuration.sessionSecret));
}
async function getAdminSession(req) {
  if (!isAdminConfigured()) return null;
  const token = parse(req.headers.cookie ?? "")[ADMIN_SESSION_COOKIE];
  if (!token) return null;
  try {
    const configuration = getConfiguration();
    const { payload } = await jwtVerify(token, secretBytes(configuration.sessionSecret), {
      algorithms: ["HS256"],
      issuer: "panco-admin",
      audience: "panco-admin"
    });
    const email = typeof payload.email === "string" ? payload.email : "";
    const passwordVersion = typeof payload.passwordVersion === "string" ? payload.passwordVersion : "";
    if (payload.role !== "admin" || !email || !digestEquals(email, configuration.email)) return null;
    if (!digestEquals(passwordVersion, fingerprint(configuration.password))) return null;
    return { email };
  } catch {
    return null;
  }
}
function useSecureCookie(req) {
  return process.env.NODE_ENV === "production" || req.secure || req.headers["x-forwarded-proto"] === "https";
}
function cookieOptions(req) {
  return {
    httpOnly: true,
    secure: useSecureCookie(req),
    sameSite: "lax",
    path: "/"
  };
}
async function setAdminSession(res, req, email) {
  const token = await issueAdminSessionToken(email);
  res.cookie(ADMIN_SESSION_COOKIE, token, { ...cookieOptions(req), maxAge: SESSION_DURATION_SECONDS * 1e3 });
}
function clearAdminSession(res, req) {
  res.clearCookie(ADMIN_SESSION_COOKIE, cookieOptions(req));
}

// server/announcementStore.ts
import { eq as eq2 } from "drizzle-orm";

// drizzle/schema.ts
import { bigint, boolean, index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";
var users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
});
var catalogItems = mysqlTable("catalog_items", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull(),
  name: varchar("name", { length: 160 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  price: varchar("price", { length: 32 }).notNull(),
  was: varchar("was", { length: 32 }),
  image: text("image").notNull(),
  galleryJson: text("galleryJson").notNull(),
  swatchesJson: text("swatchesJson").notNull(),
  colorsJson: text("colorsJson").notNull(),
  tag: varchar("tag", { length: 80 }),
  description: text("description").notNull(),
  highlightsJson: text("highlightsJson").notNull(),
  published: boolean("published").notNull().default(true),
  displayOrder: int("displayOrder").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
}, (table) => [uniqueIndex("catalog_items_slug_unique").on(table.slug), index("catalog_items_public_order").on(table.published, table.displayOrder)]);
var announcementSettings = mysqlTable("announcement_settings", {
  id: int("id").primaryKey(),
  enabled: boolean("enabled").notNull().default(true),
  messagesJson: text("messagesJson").notNull(),
  backgroundColor: varchar("backgroundColor", { length: 24 }).notNull().default("#18362a"),
  textColor: varchar("textColor", { length: 24 }).notNull().default("#f6f5f2"),
  fontStyle: varchar("fontStyle", { length: 24 }).notNull().default("mono"),
  rotationSeconds: int("rotationSeconds").notNull().default(4),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  status: mysqlEnum("status", ["subscribed", "unsubscribed"]).notNull().default("subscribed"),
  consentedAt: timestamp("consentedAt").defaultNow().notNull(),
  unsubscribedAt: timestamp("unsubscribedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
}, (table) => [uniqueIndex("newsletter_subscribers_email_unique").on(table.email), index("newsletter_subscribers_status").on(table.status, table.consentedAt)]);
var promoCodes = mysqlTable("promo_codes", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 40 }).notNull(),
  amountDh: int("amountDh").notNull(),
  scope: mysqlEnum("scope", ["all", "selected"]).notNull(),
  productIdsJson: text("productIdsJson").notNull(),
  active: boolean("active").notNull().default(true),
  createdAtMs: bigint("createdAtMs", { mode: "number" }).notNull(),
  updatedAtMs: bigint("updatedAtMs", { mode: "number" }).notNull()
}, (table) => [uniqueIndex("promo_codes_code_unique").on(table.code)]);

// server/db.ts
import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";

// server/_core/env.ts
var ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
};

// server/databaseUrl.ts
function normalizeDatabaseUrl(connectionString) {
  const url = new URL(connectionString);
  if (url.hostname.endsWith(".tidbcloud.com") && url.pathname === "/sys") {
    url.pathname = "/panco";
  }
  return url.toString();
}

// server/db.ts
var _db = null;
function createDatabase(connectionString) {
  const connectionUrl = new URL(normalizeDatabaseUrl(connectionString));
  const hostname = connectionUrl.hostname;
  if (hostname.endsWith(".tidbcloud.com")) {
    return drizzle({
      connection: {
        uri: connectionUrl.toString(),
        ssl: {
          minVersion: "TLSv1.2",
          rejectUnauthorized: true
        }
      }
    });
  }
  return drizzle(connectionString);
}
async function getDb() {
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
async function requirePromoDb() {
  const db = await getDb();
  if (!db) throw new Error("Promo-code database is unavailable.");
  return db;
}
async function listPromoRows() {
  const db = await requirePromoDb();
  return db.select().from(promoCodes).orderBy(desc(promoCodes.createdAtMs), desc(promoCodes.id));
}
async function findPromoRow(code) {
  const db = await requirePromoDb();
  const [row] = await db.select().from(promoCodes).where(eq(promoCodes.code, code)).limit(1);
  return row;
}
async function insertPromoRow(input) {
  const db = await requirePromoDb();
  await db.insert(promoCodes).values(input);
  return findPromoRow(input.code);
}
async function updatePromoRow(id, input) {
  const db = await requirePromoDb();
  await db.update(promoCodes).set(input).where(eq(promoCodes.id, id));
  const [row] = await db.select().from(promoCodes).where(eq(promoCodes.id, id)).limit(1);
  return row;
}

// server/announcementStore.ts
var defaultAnnouncementConfig = {
  enabled: true,
  messages: ["Cash on Delivery available", "Electric scooters for your everyday", "Interpanco / electric mobility"],
  backgroundColor: "#18362a",
  textColor: "#f6f5f2",
  fontStyle: "mono",
  rotationSeconds: 4
};
var announcementStorageUnavailable = false;
var parseMessages = (value) => {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string" && item.trim().length > 0) : [];
  } catch {
    return [];
  }
};
async function getAnnouncementConfig() {
  if (announcementStorageUnavailable) return defaultAnnouncementConfig;
  const db = await getDb();
  if (!db) return defaultAnnouncementConfig;
  try {
    const [row] = await db.select().from(announcementSettings).where(eq2(announcementSettings.id, 1)).limit(1);
    if (!row) return defaultAnnouncementConfig;
    return { enabled: row.enabled, messages: parseMessages(row.messagesJson).slice(0, 12), backgroundColor: row.backgroundColor, textColor: row.textColor, fontStyle: row.fontStyle, rotationSeconds: row.rotationSeconds };
  } catch (error) {
    announcementStorageUnavailable = true;
    console.warn("[Announcements] Falling back to the default bar:", error);
    return defaultAnnouncementConfig;
  }
}
async function saveAnnouncementConfig(config) {
  const db = await getDb();
  if (!db) throw new Error("Announcement settings database is unavailable.");
  const values = { id: 1, enabled: config.enabled, messagesJson: JSON.stringify(config.messages), backgroundColor: config.backgroundColor, textColor: config.textColor, fontStyle: config.fontStyle, rotationSeconds: config.rotationSeconds };
  announcementStorageUnavailable = false;
  try {
    await db.insert(announcementSettings).values(values).onDuplicateKeyUpdate({ set: values });
  } catch (error) {
    announcementStorageUnavailable = true;
    throw error;
  }
  return getAnnouncementConfig();
}

// server/catalogStore.ts
import { asc, desc as desc2, eq as eq3 } from "drizzle-orm";

// shared/scooterCatalog.ts
var scooterImages = {
  hero: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EXZTxNTZvndqGJRa.webp",
  urban: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/GoREmTnXwQjJXJEp.webp",
  cityPro: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/IFVLAACfzcbkqyVq.webp",
  foldX: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/TiuyDgFgmHZhfcPv.webp",
  cargo: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/aNNIDHGzrQwMdXff.webp"
};
var scooterProducts = [
  {
    slug: "panco-urban",
    name: "Interpanco Urban",
    category: "Urban electric scooter",
    price: "2,490 MAD",
    image: scooterImages.urban,
    gallery: [scooterImages.urban],
    swatches: ["#343b3e"],
    colors: [{ name: "Graphite", color: "#343b3e", image: scooterImages.urban }],
    tag: "Preview model",
    description: "An urban electric-scooter concept for everyday journeys. Tell us about your route so we can help you choose the right model. Illustrative image and starter price; the exact equipment and availability must be confirmed before ordering.",
    highlights: ["Urban mobility selection", "Confirm range, motor and battery with our team", "Check rider weight limit and route suitability", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-city-pro",
    name: "Interpanco City Pro",
    category: "Commuter electric scooter",
    price: "3,990 MAD",
    image: scooterImages.cityPro,
    gallery: [scooterImages.cityPro],
    swatches: ["#222826"],
    colors: [{ name: "Black", color: "#222826", image: scooterImages.cityPro }],
    tag: "Preview model",
    description: "A commuter-focused electric-scooter concept. Compare comfort, battery capacity and braking equipment against your daily journey. Illustrative image and starter price; specifications and availability are confirmed by the Interpanco team.",
    highlights: ["Commuter mobility selection", "Ask about braking and lighting equipment", "Confirm battery capacity and charging requirements", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-fold-x",
    name: "Interpanco Fold X",
    category: "Folding electric scooter",
    price: "2,990 MAD",
    image: scooterImages.foldX,
    gallery: [scooterImages.foldX],
    swatches: ["#b3b6b3"],
    colors: [{ name: "Silver", color: "#b3b6b3", image: scooterImages.foldX }],
    tag: "Preview model",
    description: "A folding electric-scooter concept for journeys with limited storage space. Check the folded dimensions, weight and locking mechanism of the actual model before choosing. Illustrative image and starter price; final details are confirmed before dispatch.",
    highlights: ["Folding mobility selection", "Confirm actual folded size and carrying weight", "Check the manufacturer\u2019s folding and locking instructions", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-cargo",
    name: "Interpanco Cargo",
    category: "Utility electric scooter",
    price: "4,990 MAD",
    image: scooterImages.cargo,
    gallery: [scooterImages.cargo],
    swatches: ["#566257"],
    colors: [{ name: "Olive", color: "#566257", image: scooterImages.cargo }],
    tag: "Preview model",
    description: "A utility electric-scooter concept with a practical riding setup. Confirm approved accessories, load limits and local riding requirements with our team. Illustrative image and starter price; no load capacity or technical specification is implied.",
    highlights: ["Utility mobility selection", "Confirm approved accessories and load limits", "Discuss your route and storage needs with Interpanco", "Illustrative model \u2014 final equipment to be confirmed"]
  }
];

// server/catalogStore.ts
var parseArray = (value, fallback) => {
  try {
    const result = JSON.parse(value);
    return Array.isArray(result) ? result : fallback;
  } catch {
    return fallback;
  }
};
var isUsableImageReference = (value) => {
  if (typeof value !== "string" || !value.trim()) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};
var mapCatalogItem = (item) => {
  const image = isUsableImageReference(item.image) ? item.image : scooterImages.urban;
  const gallery = parseArray(item.galleryJson, [image]).filter(isUsableImageReference);
  const safeGallery = gallery.length ? gallery : [image];
  const swatches = parseArray(item.swatchesJson, []);
  const rawColors = parseArray(item.colorsJson, []).map((color) => ({
    ...color,
    image: isUsableImageReference(color?.image) ? color.image : image
  }));
  const colors = rawColors.length ? rawColors : [{ name: "Standard", color: swatches[0] || "#343b3e", image }];
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    category: item.category,
    price: item.price,
    was: item.was ?? void 0,
    image,
    gallery: safeGallery,
    swatches,
    colors,
    tag: item.tag ?? void 0,
    description: item.description,
    highlights: parseArray(item.highlightsJson, []),
    published: item.published,
    displayOrder: item.displayOrder
  };
};
var toValues = (item) => ({
  slug: item.slug,
  name: item.name,
  category: item.category,
  price: item.price,
  was: item.was ?? null,
  image: item.image,
  galleryJson: JSON.stringify(item.gallery),
  swatchesJson: JSON.stringify(item.swatches),
  colorsJson: JSON.stringify(item.colors),
  tag: item.tag ?? null,
  description: item.description,
  highlightsJson: JSON.stringify(item.highlights),
  published: item.published,
  displayOrder: item.displayOrder
});
async function listCatalogItems(publicOnly = false, strict = false) {
  const db = await getDb();
  if (!db) {
    if (strict) throw new Error("Catalog database is unavailable.");
    return [];
  }
  try {
    const rows = publicOnly ? await db.select().from(catalogItems).where(eq3(catalogItems.published, true)).orderBy(desc2(catalogItems.createdAt), asc(catalogItems.displayOrder)) : await db.select().from(catalogItems).orderBy(asc(catalogItems.displayOrder), desc2(catalogItems.createdAt));
    return rows.map(mapCatalogItem);
  } catch (error) {
    if (publicOnly && !strict) {
      console.warn("[Catalog] Public catalog unavailable; returning an empty result:", error);
      return [];
    }
    throw error;
  }
}
async function createCatalogItem(input) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.insert(catalogItems).values(toValues(input));
  const [created] = await db.select().from(catalogItems).where(eq3(catalogItems.slug, input.slug)).limit(1);
  if (!created) throw new Error("Catalog item could not be created.");
  return mapCatalogItem(created);
}
async function updateCatalogItem(id, input) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.update(catalogItems).set(toValues(input)).where(eq3(catalogItems.id, id));
  const [updated] = await db.select().from(catalogItems).where(eq3(catalogItems.id, id)).limit(1);
  if (!updated) throw new Error("Catalog item could not be updated.");
  return mapCatalogItem(updated);
}
async function deleteCatalogItem(id) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.delete(catalogItems).where(eq3(catalogItems.id, id));
}
async function seedCatalogItems(items) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  const [existing] = await db.select({ count: catalogItems.id }).from(catalogItems).limit(1);
  if (existing?.count) return listCatalogItems();
  await db.insert(catalogItems).values(items.map(toValues));
  return listCatalogItems();
}

// server/catalogDefaults.ts
var initialCatalogItems = scooterProducts.map((product, index2) => ({
  ...product,
  published: true,
  displayOrder: index2 + 1
}));

// server/catalogDiscounts.ts
import { TRPCError } from "@trpc/server";
import { asc as asc2, eq as eq4 } from "drizzle-orm";
import { z } from "zod";

// shared/orderMoney.ts
function isOrderablePrice(price) {
  if (typeof price !== "string") return false;
  const value = price.trim();
  const match = value.match(/^(?:(?:MAD|\$)\s*)?(\d(?:[\d\s\u00a0\u202f.,]*\d)?)(?:\s*(?:MAD|DH|د\.م\.|\$))?$/i);
  if (!match) return false;
  let numeric = match[1].replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    const grouping = decimal === "," ? "." : ",";
    numeric = numeric.split(grouping).join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped = parts[0].length >= 1 && parts[0].length <= 3 && parts.slice(1).every((part) => part.length === 3);
    numeric = grouped ? parts.join("") : parts.length === 2 ? parts.join(".") : "invalid";
  }
  if (!/^\d+(\.\d+)?$/.test(numeric)) return false;
  const amount = Number(numeric);
  return Number.isFinite(amount) && amount > 0;
}
function formatOrderTotal(price, quantity) {
  const match = price.match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match || !Number.isInteger(quantity) || quantity < 1) return `${price} \xD7 ${quantity}`;
  const [, prefix, raw, suffix] = match;
  let numeric = raw.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    const grouping = decimal === "," ? "." : ",";
    numeric = numeric.split(grouping).join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped = parts[0].length >= 1 && parts[0].length <= 3 && parts.slice(1).every((part) => part.length === 3);
    numeric = grouped ? parts.join("") : parts.length === 2 ? parts.join(".") : "invalid";
  }
  if (!/^\d+(\.\d+)?$/.test(numeric)) return `${price} \xD7 ${quantity}`;
  const total = Number(numeric) * quantity;
  if (!Number.isFinite(total)) return `${price} \xD7 ${quantity}`;
  return `${prefix}${total.toFixed(Number.isInteger(total) ? 0 : 2)}${suffix}`;
}

// shared/catalogDiscount.ts
var DISCOUNT_PERCENTAGES = [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  20,
  30,
  40,
  50,
  60,
  70
];
var FIXED_DISCOUNT_MIN_DH = 50;
var FIXED_DISCOUNT_MAX_DH = 500;
function parsePrice(price) {
  if (!isOrderablePrice(price)) return null;
  const match = price.trim().match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  let numeric = raw.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    numeric = numeric.split(decimal === "," ? "." : ",").join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped = parts[0].length <= 3 && parts.slice(1).every((part) => part.length === 3);
    numeric = grouped ? parts.join("") : parts.length === 2 ? parts.join(".") : "invalid";
  }
  if (!/^\d+(?:\.\d{1,2})?$/.test(numeric)) return null;
  const [whole, fraction = ""] = numeric.split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents) || cents <= 0 || cents > Number.MAX_SAFE_INTEGER / 100)
    return null;
  const currencies = [prefix, suffix].map((value) => value.trim().toUpperCase()).filter(Boolean);
  const normalized = currencies.map((value) => value === "$" ? "USD" : "MAD");
  if (new Set(normalized).size > 1) return null;
  return { cents, prefix, suffix, currency: normalized[0] || "" };
}
function originalPrice(item) {
  const current = parsePrice(item.price);
  if (!current) return null;
  const previous = item.was ? parsePrice(item.was) : null;
  return previous && previous.currency === current.currency && previous.cents > current.cents ? item.was.trim() : item.price.trim();
}
function calculateCatalogDiscount(item, percentage) {
  if (!DISCOUNT_PERCENTAGES.includes(percentage))
    throw new Error("Choose 1%\u201310% or 20%\u201370% in steps of 10%.");
  const original = originalPrice(item);
  if (!original) return null;
  const parsed = parsePrice(original);
  const cents = Math.round(parsed.cents * (100 - percentage) / 100);
  if (cents <= 0 || cents >= parsed.cents) return null;
  const amount = (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2
  });
  return { price: `${parsed.prefix}${amount}${parsed.suffix}`, was: original };
}
function calculateCatalogFixedDiscount(item, amountDh) {
  if (!Number.isInteger(amountDh) || amountDh < FIXED_DISCOUNT_MIN_DH || amountDh > FIXED_DISCOUNT_MAX_DH)
    return null;
  const original = originalPrice(item);
  if (!original) return null;
  const parsed = parsePrice(original);
  if (parsed.currency !== "MAD") return null;
  const cents = parsed.cents - amountDh * 100;
  if (cents <= 0) return null;
  const amount = (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2
  });
  return { price: `${parsed.prefix}${amount}${parsed.suffix}`, was: original };
}
function removeCatalogDiscount(item) {
  const current = parsePrice(item.price);
  const previous = item.was ? parsePrice(item.was) : null;
  if (!current || !previous || current.currency !== previous.currency || previous.cents <= current.cents)
    return null;
  return { price: item.was.trim(), was: null };
}

// server/catalogDiscounts.ts
var catalogDiscountInput = z.object({
  target: z.discriminatedUnion("scope", [
    z.object({ scope: z.literal("one"), id: z.number().int().positive() }),
    z.object({ scope: z.literal("all") })
  ]),
  percentage: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(20),
    z.literal(30),
    z.literal(40),
    z.literal(50),
    z.literal(60),
    z.literal(70)
  ]).optional(),
  amountDh: z.number().int().min(FIXED_DISCOUNT_MIN_DH).max(FIXED_DISCOUNT_MAX_DH).optional()
}).refine((input) => input.percentage === void 0 !== (input.amountDh === void 0), {
  message: "Choose exactly one percentage or fixed-DH discount."
});
async function applyCatalogDiscount(input) {
  const { target, percentage, amountDh } = catalogDiscountInput.parse(input);
  const db = await getDb();
  if (!db)
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Catalog database is unavailable. No prices were changed."
    });
  return db.transaction(async (tx) => {
    const items = await tx.select({
      id: catalogItems.id,
      name: catalogItems.name,
      price: catalogItems.price,
      was: catalogItems.was
    }).from(catalogItems).where(
      target.scope === "one" ? eq4(catalogItems.id, target.id) : eq4(catalogItems.published, true)
    ).orderBy(asc2(catalogItems.id)).for("update");
    if (target.scope === "one" && items.length === 0)
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "This scooter no longer exists. Refresh the catalog."
      });
    const updated = [];
    const skipped = [];
    for (const item of items) {
      const change = percentage === 0 ? removeCatalogDiscount(item) : amountDh !== void 0 ? calculateCatalogFixedDiscount(item, amountDh) : calculateCatalogDiscount(item, percentage);
      if (!change) {
        if (target.scope === "one")
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: percentage === 0 ? "This scooter has no valid discount to remove." : "Confirm this scooter\u2019s numeric price and ensure it exceeds the discount amount."
          });
        skipped.push({ id: item.id, name: item.name });
        continue;
      }
      await tx.update(catalogItems).set(change).where(eq4(catalogItems.id, item.id));
      updated.push({ id: item.id, name: item.name, ...change });
    }
    return { percentage: percentage ?? null, amountDh: amountDh ?? null, updated, skipped };
  });
}

// server/orderNotifications.ts
var escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
function orderTotal(order) {
  if (order.discountPerUnit) {
    const price = parsePrice(order.productPrice);
    const discount = order.discountPerUnit * 100;
    if (!price || price.currency !== "MAD" || !Number.isSafeInteger(discount) || discount < 0 || discount >= price.cents) throw new Error("Invalid promo order total.");
    const total = (price.cents - discount) * order.quantity;
    return `${(total / 100).toLocaleString("en-US", { minimumFractionDigits: total % 100 ? 2 : 0, maximumFractionDigits: 2 })} DH`;
  }
  return formatOrderTotal(order.productPrice, order.quantity);
}
function getNotificationConfig() {
  return {
    resendApiKey: process.env.RESEND_API_KEY ?? "",
    notificationEmail: process.env.ORDER_NOTIFICATION_EMAIL ?? "",
    emailFrom: process.env.ORDER_NOTIFICATION_FROM ?? "Interpanco <onboarding@resend.dev>",
    metaAccessToken: process.env.META_WHATSAPP_ACCESS_TOKEN ?? "",
    metaPhoneNumberId: process.env.META_WHATSAPP_PHONE_NUMBER_ID ?? "",
    whatsappDestination: process.env.META_WHATSAPP_OWNER_NUMBER ?? "",
    whatsappTemplateName: process.env.META_WHATSAPP_TEMPLATE_NAME ?? "panco_cod_alert",
    whatsappTemplateLanguage: process.env.META_WHATSAPP_TEMPLATE_LANGUAGE ?? "en_US",
    metaGraphVersion: process.env.META_GRAPH_VERSION ?? "v23.0",
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN ?? "",
    telegramChatId: process.env.TELEGRAM_OWNER_CHAT_ID ?? ""
  };
}
function orderSummary(order) {
  return [
    `New Cash on Delivery order \u2014 ${order.orderReference}`,
    "",
    `Product: ${order.productName}`,
    `Variant: ${order.color}`,
    `Quantity: ${order.quantity}`,
    `Unit price: ${order.productPrice}`,
    ...order.promoCode && order.discountPerUnit ? [
      `Subtotal: ${formatOrderTotal(order.productPrice, order.quantity)}`,
      `Promo code: ${order.promoCode} (\u2212${order.discountPerUnit} DH per scooter)`,
      `Discount: ${order.discountPerUnit * order.quantity} DH`
    ] : [],
    `Order total: ${orderTotal(order)}`,
    "",
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Delivery address: ${order.address}, ${order.city}`,
    order.note ? `Order note: ${order.note}` : ""
  ].filter(Boolean).join("\n");
}
function orderEmailHtml(order) {
  const summary = escapeHtml(orderSummary(order)).replaceAll("\n", "<br />");
  return `<!doctype html><html><body style="margin:0;background:#f6f4ef;color:#1f211f;font-family:Arial,Helvetica,sans-serif"><main style="max-width:640px;margin:0 auto;padding:28px"><p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#53604d">Interpanco order desk</p><h1 style="margin:0 0 22px;font-family:Georgia,serif;font-size:28px;font-weight:500">New Cash on Delivery order</h1><section style="overflow:hidden;border:1px solid #d9d4ca;background:#fff"><img src="${escapeHtml(order.productImageUrl)}" alt="${escapeHtml(order.productName)}" style="display:block;width:100%;max-height:360px;object-fit:cover;background:#ebe7de" /><div style="padding:22px"><p style="margin:0 0 8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#53604d">${escapeHtml(order.orderReference)}</p><h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:24px;font-weight:500">${escapeHtml(order.productName)}</h2><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><td style="padding:7px 0;color:#6a6a63">Variant</td><td style="padding:7px 0;text-align:right">${escapeHtml(order.color)}</td></tr><tr><td style="padding:7px 0;color:#6a6a63">Quantity</td><td style="padding:7px 0;text-align:right">${order.quantity}</td></tr><tr><td style="padding:7px 0;color:#6a6a63">Unit price</td><td style="padding:7px 0;text-align:right">${escapeHtml(order.productPrice)}</td></tr><tr><td style="padding:10px 0 0;border-top:1px solid #ded9d0;font-weight:700">Order total</td><td style="padding:10px 0 0;border-top:1px solid #ded9d0;text-align:right;font-weight:700">${escapeHtml(orderTotal(order))}</td></tr></table></div></section><section style="margin-top:18px;padding:18px 20px;background:#ece9e1;font-size:14px;line-height:1.6"><strong>Delivery details</strong><br />${summary}</section></main></body></html>`;
}
function telegramOrderCaption(order) {
  const note = order.note ? `
Note: ${order.note.slice(0, 180)}` : "";
  return [
    `New Cash on Delivery order \u2014 ${order.orderReference}`,
    "",
    `Product: ${order.productName}`,
    `Variant: ${order.color}`,
    `Quantity: ${order.quantity}`,
    `Unit price: ${order.productPrice}`,
    ...order.promoCode && order.discountPerUnit ? [
      `Promo code: ${order.promoCode} (\u2212${order.discountPerUnit} DH per scooter)`,
      `Discount: ${order.discountPerUnit * order.quantity} DH`
    ] : [],
    `Order total: ${orderTotal(order)}`,
    "",
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Delivery: ${order.address}, ${order.city}${note}`
  ].join("\n").slice(0, 1024);
}
async function sendOrderNotifications(order, config = getNotificationConfig()) {
  const summary = orderSummary(order);
  let email = "not_configured";
  let whatsapp = "not_configured";
  let telegram = "not_configured";
  if (config.resendApiKey && config.notificationEmail) {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: config.emailFrom,
        to: [config.notificationEmail],
        subject: `New COD order ${order.orderReference} \u2014 ${order.productName}`,
        text: summary,
        html: orderEmailHtml(order)
      })
    });
    if (!emailResponse.ok) {
      throw new Error("The order email could not be sent. Please check the Resend sender and API key.");
    }
    email = "sent";
  }
  if (config.metaAccessToken && config.metaPhoneNumberId && config.whatsappDestination && config.whatsappTemplateName) {
    const whatsappResponse = await fetch(
      `https://graph.facebook.com/${config.metaGraphVersion}/${config.metaPhoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.metaAccessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: config.whatsappDestination,
          type: "template",
          template: {
            name: config.whatsappTemplateName,
            language: { code: config.whatsappTemplateLanguage },
            components: [
              {
                type: "body",
                parameters: [
                  { type: "text", text: order.orderReference },
                  { type: "text", text: order.productName },
                  { type: "text", text: String(order.quantity) },
                  { type: "text", text: order.customerName },
                  { type: "text", text: order.phone },
                  { type: "text", text: `${order.address}, ${order.city}` }
                ]
              }
            ]
          }
        })
      }
    );
    if (!whatsappResponse.ok) {
      throw new Error("The order email was sent, but the WhatsApp alert could not be sent. Please check the Meta settings and approved Interpanco utility template.");
    }
    whatsapp = "sent";
  }
  if (config.telegramBotToken && config.telegramChatId) {
    const caption = telegramOrderCaption(order);
    const telegramResponse = await fetch(`https://api.telegram.org/bot${config.telegramBotToken}/sendPhoto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: config.telegramChatId,
        photo: order.productImageUrl,
        caption
      })
    });
    const telegramPayload = await telegramResponse.json().catch(() => null);
    if (!telegramResponse.ok || !telegramPayload?.ok) {
      const fallbackResponse = await fetch(`https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: config.telegramChatId, text: caption })
      });
      const fallbackPayload = await fallbackResponse.json().catch(() => null);
      if (!fallbackResponse.ok || !fallbackPayload?.ok) {
        console.error("[Interpanco Telegram order alert] Both photo and text delivery failed.");
      } else {
        telegram = "sent";
      }
    } else {
      telegram = "sent";
    }
  }
  return { email, whatsapp, telegram };
}

// server/contactNotifications.ts
var escapeHtml2 = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
function contactSummary(inquiry) {
  return [
    "New Interpanco contact inquiry",
    "",
    `From: ${inquiry.customerName}`,
    `Email: ${inquiry.email}`,
    ...inquiry.phone?.trim() ? [`Phone: ${inquiry.phone.trim()}`] : [],
    `Topic: ${inquiry.topic}`,
    "",
    inquiry.message
  ].join("\n");
}
function contactEmailHtml(inquiry) {
  return `<!doctype html><html><body style="margin:0;background:#f6f4ef;color:#1f211f;font-family:Arial,Helvetica,sans-serif"><main style="max-width:640px;margin:0 auto;padding:28px"><p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#53604d">Interpanco correspondence</p><h1 style="margin:0 0 22px;font-family:Georgia,serif;font-size:28px;font-weight:500">New contact inquiry</h1><section style="padding:22px;border:1px solid #d9d4ca;background:#fff"><p style="margin:0 0 5px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6a6a63">${escapeHtml2(inquiry.topic)}</p><h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:24px;font-weight:500">${escapeHtml2(inquiry.customerName)}</h2><p style="margin:0 0 8px;color:#53604d">${escapeHtml2(inquiry.email)}</p>${inquiry.phone?.trim() ? `<p style="margin:0 0 18px;color:#53604d">${escapeHtml2(inquiry.phone.trim())}</p>` : ""}<p style="margin:0;white-space:pre-wrap;line-height:1.6">${escapeHtml2(inquiry.message)}</p></section></main></body></html>`;
}
async function sendContactNotifications(inquiry, config = getNotificationConfig()) {
  const summary = contactSummary(inquiry);
  let email = "not_configured";
  let telegram = "not_configured";
  if (config.resendApiKey && config.notificationEmail) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.resendApiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: config.emailFrom,
        to: [config.notificationEmail],
        subject: `Interpanco contact \u2014 ${inquiry.topic}`,
        text: summary,
        html: contactEmailHtml(inquiry)
      })
    });
    if (!response.ok) throw new Error("The Interpanco contact email could not be sent.");
    email = "sent";
  }
  if (config.telegramBotToken && config.telegramChatId) {
    const response = await fetch(`https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: config.telegramChatId, text: summary })
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload?.ok) throw new Error("The Interpanco Telegram contact alert could not be sent.");
    telegram = "sent";
  }
  return { email, telegram };
}

// server/newsletterStore.ts
import { desc as desc3, eq as eq5 } from "drizzle-orm";
var normalizeNewsletterEmail = (email) => email.trim().toLowerCase();
async function subscribeToNewsletter(email) {
  const db = await getDb();
  if (!db) throw new Error("The Interpanco newsletter list is not configured yet.");
  const normalizedEmail = normalizeNewsletterEmail(email);
  const now = /* @__PURE__ */ new Date();
  const existing = await db.select().from(newsletterSubscribers).where(eq5(newsletterSubscribers.email, normalizedEmail)).limit(1);
  if (existing[0]) {
    await db.update(newsletterSubscribers).set({ status: "subscribed", consentedAt: now, unsubscribedAt: null }).where(eq5(newsletterSubscribers.id, existing[0].id));
  } else {
    await db.insert(newsletterSubscribers).values({ email: normalizedEmail, status: "subscribed", consentedAt: now });
  }
  return { email: normalizedEmail, status: "subscribed" };
}
async function listNewsletterSubscribers() {
  const db = await getDb();
  if (!db) throw new Error("The Interpanco newsletter list is not configured yet.");
  return db.select().from(newsletterSubscribers).orderBy(desc3(newsletterSubscribers.consentedAt));
}
async function unsubscribeNewsletter(email) {
  const db = await getDb();
  if (!db) throw new Error("The Interpanco newsletter list is not configured yet.");
  const normalizedEmail = normalizeNewsletterEmail(email);
  await db.update(newsletterSubscribers).set({ status: "unsubscribed", unsubscribedAt: /* @__PURE__ */ new Date() }).where(eq5(newsletterSubscribers.email, normalizedEmail));
  return { email: normalizedEmail, status: "unsubscribed" };
}

// server/newsletterValidation.ts
import { z as z2 } from "zod";
var newsletterSubscribeInput = z2.object({
  email: z2.string().trim().email().max(320),
  consent: z2.literal(true)
});
var newsletterEmailInput = z2.object({
  email: z2.string().trim().email().max(320)
});

// server/orderReference.ts
function createCashOnDeliveryReference(timestamp2 = Date.now(), uuid = crypto.randomUUID()) {
  return `PA-${timestamp2.toString(36).toUpperCase()}-${uuid.slice(0, 4).toUpperCase()}`;
}

// server/imageStorage.ts
import { put } from "@vercel/blob";

// server/storage.ts
function getForgeConfig() {
  const forgeUrl = ENV.forgeApiUrl;
  const forgeKey = ENV.forgeApiKey;
  if (!forgeUrl || !forgeKey) {
    throw new Error(
      "Storage config missing: set BUILT_IN_FORGE_API_URL and BUILT_IN_FORGE_API_KEY"
    );
  }
  return { forgeUrl: forgeUrl.replace(/\/+$/, ""), forgeKey };
}
function normalizeKey(relKey) {
  return relKey.replace(/^\/+/, "");
}
function appendHashSuffix(relKey) {
  const hash = crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  const lastDot = relKey.lastIndexOf(".");
  if (lastDot === -1) return `${relKey}_${hash}`;
  return `${relKey.slice(0, lastDot)}_${hash}${relKey.slice(lastDot)}`;
}
async function storagePut(relKey, data, contentType = "application/octet-stream") {
  const { forgeUrl, forgeKey } = getForgeConfig();
  const key = appendHashSuffix(normalizeKey(relKey));
  const presignUrl = new URL("v1/storage/presign/put", forgeUrl + "/");
  presignUrl.searchParams.set("path", key);
  const presignResp = await fetch(presignUrl, {
    headers: { Authorization: `Bearer ${forgeKey}` }
  });
  if (!presignResp.ok) {
    const msg = await presignResp.text().catch(() => presignResp.statusText);
    throw new Error(`Storage presign failed (${presignResp.status}): ${msg}`);
  }
  const { url: s3Url } = await presignResp.json();
  if (!s3Url) throw new Error("Forge returned empty presign URL");
  const blob = typeof data === "string" ? new Blob([data], { type: contentType }) : new Blob([data], { type: contentType });
  const uploadResp = await fetch(s3Url, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: blob
  });
  if (!uploadResp.ok) {
    throw new Error(`Storage upload to S3 failed (${uploadResp.status})`);
  }
  return { key, url: `/manus-storage/${key}` };
}

// server/imageStorage.ts
async function uploadCatalogImage(key, data, contentType) {
  try {
    const bytes = new Uint8Array(data.byteLength);
    bytes.set(data);
    const blob = await put(key, new Blob([bytes.buffer], { type: contentType }), {
      access: "public",
      addRandomSuffix: true,
      contentType
    });
    return { key: blob.pathname, url: blob.url };
  } catch (error) {
    if (process.env.BUILT_IN_FORGE_API_URL && process.env.BUILT_IN_FORGE_API_KEY) {
      console.warn("[Interpanco image storage] Vercel Blob unavailable; using preview storage fallback.", error);
      return storagePut(key, data, contentType);
    }
    throw error;
  }
}

// shared/const.ts
var ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
var NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// server/_core/trpc.ts
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
});
var router = t.router;
var publicProcedure = t.procedure;
var adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.isAdmin) {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({ ctx });
  })
);

// shared/promoMoney.ts
var MIN_PROMO_AMOUNT_DH = 100;
var MAX_PROMO_AMOUNT_DH = 600;
var normalizePromoCode = (code) => code.trim().toUpperCase();
var dh = (cents) => `${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })} DH`;
function baseOrderPricing(price, quantity) {
  return { promoCode: null, discountPerUnit: 0, discountTotal: "0 DH", subtotal: formatOrderTotal(price, quantity), total: formatOrderTotal(price, quantity), unitPrice: price };
}
function promoOrderPricing(promo, product, quantity) {
  if (!promo.active || !product.published || !Number.isInteger(quantity) || quantity < 1 || quantity > 9) return null;
  if (!Number.isInteger(promo.amountDh) || promo.amountDh < MIN_PROMO_AMOUNT_DH || promo.amountDh > MAX_PROMO_AMOUNT_DH) return null;
  if (promo.scope !== "all" && (promo.scope !== "selected" || !promo.productIds.includes(product.id))) return null;
  const parsed = parsePrice(product.price);
  if (!parsed || parsed.currency !== "MAD") return null;
  const discount = promo.amountDh * 100;
  if (discount >= parsed.cents) return null;
  return {
    promoCode: promo.code,
    discountPerUnit: promo.amountDh,
    discountTotal: dh(discount * quantity),
    subtotal: dh(parsed.cents * quantity),
    total: dh((parsed.cents - discount) * quantity),
    unitPrice: dh(parsed.cents - discount)
  };
}

// server/promoCodes.ts
import { TRPCError as TRPCError3 } from "@trpc/server";
import { z as z3 } from "zod";
var promoCodeInput = z3.string().trim().min(2).max(40).transform(normalizePromoCode).pipe(z3.string().regex(/^[A-Z0-9_-]+$/, "Use letters, numbers, hyphens or underscores only."));
var promoManagementInput = z3.object({
  code: promoCodeInput,
  amountDh: z3.number().int().min(MIN_PROMO_AMOUNT_DH).max(MAX_PROMO_AMOUNT_DH),
  scope: z3.enum(["all", "selected"]),
  productIds: z3.array(z3.number().int().positive()).max(500),
  active: z3.boolean()
}).refine((input) => input.scope !== "selected" || input.productIds.length > 0, "Choose at least one scooter.");
function mapPromoRow(row) {
  let productIds = [];
  try {
    const ids = JSON.parse(row.productIdsJson);
    if (Array.isArray(ids)) productIds = ids.filter((id) => Number.isSafeInteger(id) && id > 0);
  } catch {
  }
  return { id: row.id, code: row.code, amountDh: row.amountDh, scope: row.scope, productIds, active: row.active, createdAtMs: row.createdAtMs, updatedAtMs: row.updatedAtMs };
}
async function resolvePromoPricing(code, product, quantity) {
  let row;
  try {
    row = await findPromoRow(normalizePromoCode(code));
  } catch {
    throw new TRPCError3({ code: "SERVICE_UNAVAILABLE", message: "Promo codes are temporarily unavailable. Remove the code or try again shortly." });
  }
  const pricing = row ? promoOrderPricing(mapPromoRow(row), product, quantity) : null;
  if (!pricing) throw new TRPCError3({ code: "BAD_REQUEST", message: "This promo code is invalid, paused, or not applicable to this scooter\u2019s current price." });
  return pricing;
}
async function savePromo(input, id) {
  const items = await listCatalogItems();
  const productIds = input.scope === "all" ? [] : Array.from(new Set(input.productIds));
  if (productIds.some((productId) => !items.some((item) => item.id === productId))) {
    throw new TRPCError3({ code: "BAD_REQUEST", message: "A selected scooter no longer exists. Refresh your selection." });
  }
  const existing = await findPromoRow(input.code);
  if (existing && existing.id !== id) throw new TRPCError3({ code: "CONFLICT", message: "That promo code already exists. Edit the existing code or choose another." });
  const values = { code: input.code, amountDh: input.amountDh, scope: input.scope, productIdsJson: JSON.stringify(productIds), active: input.active, updatedAtMs: Date.now() };
  let row;
  try {
    row = id === void 0 ? await insertPromoRow({ ...values, createdAtMs: values.updatedAtMs }) : await updatePromoRow(id, values);
  } catch (error) {
    const dbError = error;
    if (dbError.code === "ER_DUP_ENTRY" || dbError.cause?.code === "ER_DUP_ENTRY") throw new TRPCError3({ code: "CONFLICT", message: "That promo code already exists." });
    throw error;
  }
  if (!row) throw new TRPCError3({ code: "NOT_FOUND", message: "Promo code no longer exists. Refresh and try again." });
  return mapPromoRow(row);
}
var promoCodesRouter = router({
  list: adminProcedure.query(async () => (await listPromoRows()).map(mapPromoRow)),
  create: adminProcedure.input(promoManagementInput).mutation(({ input }) => savePromo(input)),
  update: adminProcedure.input(promoManagementInput.safeExtend({ id: z3.number().int().positive() })).mutation(({ input }) => savePromo(input, input.id)),
  quote: publicProcedure.input(z3.object({ code: promoCodeInput, productSlug: z3.string().trim().min(2).max(160), quantity: z3.number().int().min(1).max(9) })).query(async ({ input }) => {
    const product = (await listCatalogItems(true, true)).find((item) => item.slug === input.productSlug);
    if (!product) throw new TRPCError3({ code: "NOT_FOUND", message: "This scooter is not available for ordering." });
    return resolvePromoPricing(input.code, product, input.quantity);
  })
});

// server/routers.ts
var catalogInput = z4.object({
  slug: z4.string().trim().min(2).max(160).regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and hyphens only."
  ),
  name: z4.string().trim().min(2).max(160),
  category: z4.string().trim().min(2).max(120),
  price: z4.string().trim().min(1).max(32),
  was: z4.string().trim().max(32).optional(),
  image: z4.string().trim().min(1).max(2e3),
  gallery: z4.array(z4.string().trim().min(1).max(2e3)).min(1).max(8),
  swatches: z4.array(z4.string().trim().max(32)).max(8),
  colors: z4.array(
    z4.object({
      name: z4.string().trim().min(1).max(80),
      color: z4.string().trim().min(1).max(32),
      image: z4.string().trim().min(1).max(2e3)
    })
  ).max(8),
  tag: z4.string().trim().max(80).optional(),
  description: z4.string().trim().min(12).max(2e3),
  highlights: z4.array(z4.string().trim().min(1).max(240)).min(1).max(12),
  published: z4.boolean(),
  displayOrder: z4.number().int().min(0).max(9999)
});
var announcementInput = z4.object({
  enabled: z4.boolean(),
  messages: z4.array(z4.string().trim().min(1).max(120)).min(1).max(12),
  backgroundColor: z4.string().regex(/^#[0-9a-fA-F]{6}$/),
  textColor: z4.string().regex(/^#[0-9a-fA-F]{6}$/),
  fontStyle: z4.enum(["mono", "serif", "sans"]),
  rotationSeconds: z4.number().int().min(2).max(20)
});
var catalogImageUploadInput = z4.object({
  fileName: z4.string().trim().min(1).max(160),
  contentType: z4.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  data: z4.string().min(1).max(36e5)
});
var appRouter = router({
  promoCodes: promoCodesRouter,
  adminAuth: router({
    status: publicProcedure.query(({ ctx }) => ({
      configured: isAdminConfigured(),
      configuration: getAdminConfigurationStatus(),
      signedIn: ctx.isAdmin,
      email: ctx.admin?.email ?? null
    })),
    login: publicProcedure.input(
      z4.object({
        email: z4.string().trim().email().max(320),
        password: z4.string().min(1).max(128)
      })
    ).mutation(async ({ ctx, input }) => {
      if (!isAdminConfigured())
        throw new TRPCError4({
          code: "PRECONDITION_FAILED",
          message: "Owner sign-in is not configured in Vercel yet."
        });
      if (!verifyAdminCredentials(input.email, input.password))
        throw new TRPCError4({
          code: "UNAUTHORIZED",
          message: "The email or password is incorrect."
        });
      await setAdminSession(ctx.res, ctx.req, input.email);
      return { success: true };
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      clearAdminSession(ctx.res, ctx.req);
      return { success: true };
    })
  }),
  orders: router({
    submitCashOnDelivery: publicProcedure.input(
      z4.object({
        productSlug: z4.string().trim().min(2).max(160),
        productName: z4.string().min(1).max(120),
        productPrice: z4.string().min(1).max(32),
        productImageUrl: z4.string().url().max(2e3),
        color: z4.string().min(1).max(80),
        quantity: z4.number().int().min(1).max(9),
        customerName: z4.string().trim().min(2).max(120),
        phone: z4.string().trim().min(6).max(40),
        address: z4.string().trim().min(6).max(240),
        city: z4.string().trim().min(2).max(100),
        note: z4.string().trim().max(500).optional(),
        promoCode: promoCodeInput.optional(),
        expectedPromoTotal: z4.string().trim().min(1).max(64).optional()
      })
    ).mutation(async ({ input }) => {
      const product = (await listCatalogItems(true)).find(
        (item) => item.slug === input.productSlug
      );
      if (!product)
        throw new TRPCError4({
          code: "NOT_FOUND",
          message: "This scooter is not available for ordering."
        });
      if (!isOrderablePrice(product.price))
        throw new TRPCError4({
          code: "PRECONDITION_FAILED",
          message: "This model\u2019s price is not confirmed yet. Please contact Interpanco before placing an order."
        });
      if (input.productPrice !== product.price || input.productName !== product.name)
        throw new TRPCError4({
          code: "BAD_REQUEST",
          message: "The product details changed. Refresh the page and try again."
        });
      const pricing = input.promoCode ? await resolvePromoPricing(input.promoCode, product, input.quantity) : baseOrderPricing(product.price, input.quantity);
      if (input.promoCode && input.expectedPromoTotal !== pricing.total)
        throw new TRPCError4({ code: "BAD_REQUEST", message: "The promo total changed. Apply the code again before confirming your order." });
      const orderReference = createCashOnDeliveryReference();
      try {
        const { productSlug: _productSlug, promoCode: _promoCode, expectedPromoTotal: _expectedTotal, ...orderInput } = input;
        const notifications = await sendOrderNotifications({
          ...orderInput,
          productName: product.name,
          productPrice: product.price,
          ...pricing.promoCode ? { promoCode: pricing.promoCode, discountPerUnit: pricing.discountPerUnit } : {},
          orderReference
        });
        if (notifications.email !== "sent")
          throw new TRPCError4({
            code: "PRECONDITION_FAILED",
            message: "The order desk is not configured yet. Please try again shortly."
          });
        return {
          success: true,
          orderReference,
          whatsappSent: notifications.whatsapp === "sent",
          pricing
        };
      } catch (error) {
        if (error instanceof TRPCError4) throw error;
        console.error("[COD order notification]", error);
        throw new TRPCError4({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not send your request. Please try again shortly."
        });
      }
    })
  }),
  contact: router({
    submit: publicProcedure.input(
      z4.object({
        customerName: z4.string().trim().min(2).max(120),
        email: z4.string().trim().email().max(240),
        phone: z4.string().trim().max(40).optional(),
        topic: z4.string().trim().min(2).max(120),
        message: z4.string().trim().min(8).max(3e3)
      })
    ).mutation(async ({ input }) => {
      try {
        const notifications = await sendContactNotifications(input);
        if (notifications.email !== "sent" && notifications.telegram !== "sent")
          throw new TRPCError4({
            code: "PRECONDITION_FAILED",
            message: "The Interpanco contact desk is not configured yet. Please try again shortly."
          });
        return { success: true };
      } catch (error) {
        if (error instanceof TRPCError4) throw error;
        console.error("[Interpanco contact notification]", error);
        throw new TRPCError4({
          code: "INTERNAL_SERVER_ERROR",
          message: "We could not send your message. Please try again shortly."
        });
      }
    })
  }),
  newsletter: router({
    subscribe: publicProcedure.input(newsletterSubscribeInput).mutation(({ input }) => subscribeToNewsletter(input.email)),
    adminList: adminProcedure.query(() => listNewsletterSubscribers()),
    adminUnsubscribe: adminProcedure.input(newsletterEmailInput).mutation(({ input }) => unsubscribeNewsletter(input.email))
  }),
  announcements: router({
    publicConfig: publicProcedure.query(() => getAnnouncementConfig()),
    update: adminProcedure.input(announcementInput).mutation(({ input }) => saveAnnouncementConfig(input))
  }),
  catalog: router({
    publicList: publicProcedure.query(() => listCatalogItems(true)),
    adminList: adminProcedure.query(() => listCatalogItems(false)),
    applyDiscount: adminProcedure.input(catalogDiscountInput).mutation(({ input }) => applyCatalogDiscount(input)),
    uploadImage: adminProcedure.input(catalogImageUploadInput).mutation(async ({ input }) => {
      const match = input.data.match(
        /^data:(image\/(?:jpeg|png|webp|avif));base64,(.+)$/
      );
      if (!match || match[1] !== input.contentType)
        throw new TRPCError4({
          code: "BAD_REQUEST",
          message: "Choose a valid JPEG, PNG, WebP, or AVIF image."
        });
      const buffer = Buffer.from(match[2], "base64");
      if (!buffer.length || buffer.length > 25e5)
        throw new TRPCError4({
          code: "PAYLOAD_TOO_LARGE",
          message: "Images must be 2.5 MB or smaller."
        });
      const safeName = input.fileName.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "product-image";
      try {
        return await uploadCatalogImage(
          `panco/catalog/${safeName}`,
          buffer,
          input.contentType
        );
      } catch (error) {
        console.error("[Interpanco catalog image upload]", error);
        throw new TRPCError4({
          code: "PRECONDITION_FAILED",
          message: "Image storage is not available yet. You can still paste a public image URL."
        });
      }
    }),
    create: adminProcedure.input(catalogInput).mutation(({ input }) => createCatalogItem(input)),
    update: adminProcedure.input(z4.object({ id: z4.number().int().positive(), item: catalogInput })).mutation(({ input }) => updateCatalogItem(input.id, input.item)),
    remove: adminProcedure.input(z4.object({ id: z4.number().int().positive() })).mutation(({ input }) => deleteCatalogItem(input.id)),
    importCurrentCatalog: adminProcedure.mutation(
      () => seedCatalogItems(initialCatalogItems)
    )
  })
});

// server/_core/context.ts
async function createContext(opts) {
  const admin = await getAdminSession(opts.req);
  return {
    req: opts.req,
    res: opts.res,
    admin,
    isAdmin: Boolean(admin)
  };
}

// server/_core/storageProxy.ts
function registerStorageProxy(app2) {
  app2.get("/manus-storage/*", async (req, res) => {
    const key = req.params[0];
    if (!key) {
      res.status(400).send("Missing storage key");
      return;
    }
    if (!ENV.forgeApiUrl || !ENV.forgeApiKey) {
      res.status(500).send("Storage proxy not configured");
      return;
    }
    try {
      const forgeUrl = new URL(
        "v1/storage/presign/get",
        ENV.forgeApiUrl.replace(/\/+$/, "") + "/"
      );
      forgeUrl.searchParams.set("path", key);
      const forgeResp = await fetch(forgeUrl, {
        headers: { Authorization: `Bearer ${ENV.forgeApiKey}` }
      });
      if (!forgeResp.ok) {
        const body = await forgeResp.text().catch(() => "");
        console.error(`[StorageProxy] forge error: ${forgeResp.status} ${body}`);
        res.status(502).send("Storage backend error");
        return;
      }
      const { url } = await forgeResp.json();
      if (!url) {
        res.status(502).send("Empty signed URL from backend");
        return;
      }
      res.set("Cache-Control", "no-store");
      res.redirect(307, url);
    } catch (err) {
      console.error("[StorageProxy] failed:", err);
      res.status(502).send("Storage proxy error");
    }
  });
}

// server/vercelApiApp.ts
var app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
registerStorageProxy(app);
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext
  })
);
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Interpanco API route not found" });
});
app.use((error, _req, res, _next) => {
  console.error("[Interpanco Vercel API] Unhandled error", error);
  if (res.headersSent) return;
  res.status(500).json({ error: "Interpanco API request failed" });
});
var vercelApiApp_default = app;
export {
  vercelApiApp_default as default
};
