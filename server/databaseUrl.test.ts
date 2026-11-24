import { describe, expect, it } from "vitest";
import { normalizeDatabaseUrl } from "./databaseUrl";

describe("configured database isolation", () => {
  it("preserves an explicitly configured WebDev preview schema", () => {
    const url = new URL(normalizeDatabaseUrl("mysql://user:pass@gateway06.us-east-1.prod.aws.tidbcloud.com/preview-store"));
    expect(url.pathname).toBe("/preview-store");
  });
  it("preserves an explicitly configured independent application schema", () => {
    expect(new URL(normalizeDatabaseUrl("mysql://u:p@db.tidbcloud.com/custom_store")).pathname).toBe("/custom_store");
  });
  it("repairs only the known legacy TiDB sys configuration", () => {
    expect(new URL(normalizeDatabaseUrl("mysql://u:p@db.tidbcloud.com/sys")).pathname).toBe("/panco");
    expect(new URL(normalizeDatabaseUrl("mysql://u:p@localhost/sys")).pathname).toBe("/sys");
  });
});
