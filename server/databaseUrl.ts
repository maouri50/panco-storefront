/** Respect explicitly configured schemas, including the isolated WebDev preview DB. */
export function normalizeDatabaseUrl(connectionString: string): string {
  const url = new URL(connectionString);
  // Only the old independent TiDB production setup used the restricted sys schema.
  // Never redirect a configured preview/application schema to another database.
  if (url.hostname.endsWith(".tidbcloud.com") && url.pathname === "/sys") {
    url.pathname = "/panco";
  }
  return url.toString();
}
