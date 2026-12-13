import { useState } from "react";
import { Activity, BarChart3, MapPin, RefreshCw, Users } from "lucide-react";
import { trpc } from "@/lib/trpc";
import "./AdminAnalytics.css";

export type AnalyticsSummary = {
  startedAt: string | null;
  retentionDays: number;
  totals: { pageViews: number; visits: number; estimatedVisitors: number; activeNow: number };
  daily: { date: string; pageViews: number; visits: number; estimatedVisitors: number }[];
  cities: { city: string; country: string; visits: number; pageViews: number }[];
  pages: { path: string; pageViews: number }[];
  recent: { id: string; lastSeen: string; city: string; country: string; maskedIp: string; device: string; path: string; pageViews: number; visits: number }[];
};
const number = (value: number) => value.toLocaleString("en-US");
const dayLabel = (value: string) => new Date(value + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const timeLabel = (value: string) => new Date(value).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "UTC" });

export function AnalyticsReport({ data }: { data: AnalyticsSummary }) {
  const maxViews = Math.max(1, ...data.daily.map(day => day.pageViews));
  return <>
    <div className="admin-analytics__metrics">
      {[
        { label: "Visits", value: data.totals.visits, hint: "Estimated browsing sessions", icon: Activity },
        { label: "Page views", value: data.totals.pageViews, hint: "Store pages opened", icon: BarChart3 },
        { label: "Daily visitor estimates", value: data.totals.estimatedVisitors, hint: "Sum of daily network/browser estimates", icon: Users },
        { label: "Active now", value: data.totals.activeNow, hint: "Seen in the last 5 minutes", icon: Activity },
      ].map(({ label, value, hint, icon: Icon }) => <div className="admin-analytics__metric" key={label}>
        <span><Icon size={15} aria-hidden="true" />{label}</span><strong>{number(value)}</strong><small>{hint}</small>
      </div>)}
    </div>
    {data.totals.pageViews === 0 && <div className="admin-analytics__empty" role="status"><strong>No visits recorded in this period yet.</strong><p>This counter starts with this release. It counts only visitors who choose “Allow statistics” on the real interpanco.com website. It does not include past visits, visitors who decline, your signed-in admin session, or preview traffic.</p><p>To test it, open interpanco.com in a private/incognito window, choose “Allow statistics”, open a store page, then refresh this dashboard. Allow up to a minute for the update.</p></div>}
    <div className="admin-analytics__columns">
      <section className="admin-analytics__box" aria-labelledby="analytics-trend-title">
        <h3 id="analytics-trend-title">Daily page views <small>UTC</small></h3>
        <div className="admin-analytics__chart" role="img" aria-label={data.daily.length ? data.daily.map(day => `${day.date}: ${day.pageViews} page views`).join("; ") : "No daily page views recorded"}>
          {data.daily.map(day => <div className="admin-analytics__bar" key={day.date} title={`${dayLabel(day.date)} · ${number(day.pageViews)} page views · ${number(day.visits)} visits`}>
            <span className="admin-analytics__bar-value">{number(day.pageViews)}</span>
            <div style={{ height: `${Math.max(2, day.pageViews / maxViews * 100)}%` }} className={day.pageViews ? "" : "is-zero"} />
            <small>{dayLabel(day.date)}</small>
          </div>)}
        </div>
      </section>
      <section className="admin-analytics__box" aria-labelledby="analytics-cities-title">
        <h3 id="analytics-cities-title"><MapPin size={15} aria-hidden="true" /> Top cities <small>Approximate</small></h3>
        {data.cities.length ? <ol className="admin-analytics__ranking">{data.cities.map((city, index) => <li key={`${city.city}-${city.country}-${index}`}>
          <span>{city.city || "Unknown city"}<small>{city.country || "Unknown country"}</small></span><b>{number(city.visits)}<small>visits</small></b>
        </li>)}</ol> : <p className="admin-analytics__muted">City information appears when visitors arrive. Unknown locations are shown honestly.</p>}
      </section>
    </div>
    <section className="admin-analytics__box" aria-labelledby="analytics-pages-title">
      <h3 id="analytics-pages-title">Most viewed pages</h3>
      {data.pages.length ? <ol className="admin-analytics__ranking admin-analytics__ranking--pages">{data.pages.map(page => <li key={page.path}><span>{page.path}</span><b>{number(page.pageViews)}<small>views</small></b></li>)}</ol> : <p className="admin-analytics__muted">No page activity in this period.</p>}
    </section>
    <section className="admin-analytics__box admin-analytics__recent" aria-labelledby="analytics-recent-title">
      <h3 id="analytics-recent-title">Recent visitors <small>Latest 50 daily visitor records</small></h3>
      {data.recent.length ? <div className="admin-analytics__table-wrap" tabIndex={0} role="region" aria-label="Recent visitor activity, scroll horizontally on a phone">
        <table><thead><tr><th>Last seen · UTC</th><th>City / country</th><th>Masked IP</th><th>Device</th><th>Last page</th><th>Page views</th></tr></thead>
          <tbody>{data.recent.map(visitor => <tr key={visitor.id}><td>{timeLabel(visitor.lastSeen)}</td><td>{visitor.city || "Unknown city"}<small>{visitor.country || "Unknown country"}</small></td><td><code>{visitor.maskedIp || "Unavailable"}</code></td><td>{visitor.device}</td><td className="admin-analytics__path">{visitor.path}</td><td>{number(visitor.pageViews)}</td></tr>)}</tbody>
        </table>
      </div> : <p className="admin-analytics__muted">No recent visitors recorded.</p>}
    </section>
    <p className="admin-analytics__privacy">Counts include only visitors who allow optional analytics. Private to the owner. IPs are masked before storage; records are retained for {data.retentionDays} days. No tracking cookies or GPS location requests. Cities may reflect a mobile provider or VPN, not the visitor’s actual city. Visitors and sessions are estimates: shared networks can merge visitors, and the same visitor on different days is counted again. Authenticated owner visits, known bots, opt-outs and preview traffic are excluded.</p>
  </>;
}

export default function AdminAnalytics() {
  const [days, setDays] = useState<1 | 7 | 30>(7);
  const query = trpc.analytics.summary.useQuery({ days }, { retry: false, refetchInterval: 30_000, refetchIntervalInBackground: false, staleTime: 10_000 });
  return <section id="admin-analytics" className="admin-analytics" aria-labelledby="admin-analytics-title">
    <div className="admin-analytics__heading"><div><p className="admin-eyebrow">Visitor analytics / owner only</p><h2 id="admin-analytics-title">Your store,<br /><em>in numbers.</em></h2><p>See consenting visits to Interpanco, where visitors are approximately located, and which pages they open.</p></div>
      <div className="admin-analytics__controls"><div role="group" aria-label="Analytics date range">{([1, 7, 30] as const).map(value => <button type="button" aria-pressed={days === value} key={value} onClick={() => setDays(value)}>{value === 1 ? "Today" : `Last ${value} days`}</button>)}</div><button type="button" className="admin-secondary" disabled={query.isFetching} onClick={() => query.refetch()}><RefreshCw size={14} aria-hidden="true" />{query.isFetching ? "Refreshing…" : "Refresh"}</button><small>Refreshes every 30 seconds · UTC</small></div>
    </div>
    {query.isLoading ? <p role="status" className="admin-analytics__empty">Loading visitor analytics…</p> : query.error ? <div role="alert" className="admin-error"><p>Visitor analytics are temporarily unavailable. Existing products and checkout are unchanged.</p><p>{query.error.message}</p><button className="admin-secondary" type="button" onClick={() => query.refetch()}>Try again</button></div> : query.data ? <AnalyticsReport data={query.data} /> : null}
  </section>;
}
