import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AnalyticsReport, type AnalyticsSummary } from "../client/src/components/AdminAnalytics";

const empty = (): AnalyticsSummary => ({ startedAt: null, retentionDays: 30, totals: { pageViews: 0, visits: 0, estimatedVisitors: 0, activeNow: 0 }, daily: [{ date: "2026-12-11", pageViews: 0, visits: 0, estimatedVisitors: 0 }], cities: [], pages: [], recent: [] });
const renderReport = (data: AnalyticsSummary) => renderToStaticMarkup(createElement(AnalyticsReport, { data }));

describe("private visitor analytics report UI", () => {
  it("shows genuine zero data with no fabricated visitors and explains limits", () => {
    const html = renderReport(empty());
    expect(html).toContain("No visits recorded");
    expect(html).toContain("who choose");
    expect(html).toContain("Allow statistics");
    expect(html).toContain("past visits");
    expect(html).toContain("private/incognito window");
    expect(html).toContain("preview traffic");
    expect(html).toContain("only visitors who allow optional analytics");
    expect(html).toContain("30 days");
    expect(html).toContain("No tracking cookies or GPS");
    expect(html).toContain('role="img"');
    expect(html).toContain("2026-12-11: 0 page views");
    expect(html).not.toContain("Casablanca");
  });
  it("renders server-provided metrics, approximate cities, masked IPs and page counts", () => {
    const data = empty();
    data.totals = { pageViews: 3, visits: 1, estimatedVisitors: 1, activeNow: 1 };
    data.daily = [{ date: "2026-12-11", pageViews: 3, visits: 1, estimatedVisitors: 1 }];
    data.cities = [{ city: "Casablanca", country: "MA", visits: 1, pageViews: 3 }];
    data.pages = [{ path: "/wheelchairs", pageViews: 3 }];
    data.recent = [{ id: "test-only-record", lastSeen: "2026-12-11T21:00:00.000Z", city: "Casablanca", country: "MA", maskedIp: "192.0.2.*", device: "Mobile", path: "/wheelchairs", pageViews: 3, visits: 1 }];
    const html = renderReport(data);
    expect(html).toContain("Casablanca");
    expect(html).toContain("192.0.2.*");
    expect(html).toContain("Mobile");
    expect(html).toContain("/wheelchairs");
    expect(html).toContain("Recent visitors");
    expect(html).toContain("Approximate");
    expect(html).toContain("3 page views");
    expect(html).not.toContain("No visits recorded");
  });
  it("escapes all visitor text and never injects HTML into the report", () => {
    const data = empty();
    data.cities = [{ city: "<script>test</script>", country: "MA", visits: 1, pageViews: 1 }];
    const html = renderReport(data);
    expect(html).toContain("&lt;script&gt;test&lt;/script&gt;");
    expect(html).not.toContain("<script>test</script>");
  });
});
