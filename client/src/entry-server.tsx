import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider, HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { Router } from "wouter";
import superjson from "superjson";
import { trpc } from "./lib/trpc";
import App from "./App";
import { prefetchForPath, type SsrPrefetch } from "./ssr/prefetch";
import { localeFromUrl } from "@shared/seo";

export async function render(url: string, prefetch: SsrPrefetch) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false, staleTime: 30_000 } } });
  try {
    const qi = url.indexOf("?");
    const ssrPath = qi === -1 ? url : url.slice(0, qi);
    const ssrSearch = qi === -1 ? "" : url.slice(qi + 1);
    const head = await prefetchForPath(url, queryClient, prefetch);
    const state = dehydrate(queryClient);
    const client = trpc.createClient({ links: [httpBatchLink({ url: "/api/trpc", transformer: superjson })] });
    const html = renderToString(
      <trpc.Provider client={client} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <HydrationBoundary state={state}>
            <Router ssrPath={ssrPath} ssrSearch={ssrSearch}>
              <App initialLocale={localeFromUrl(url)} />
            </Router>
          </HydrationBoundary>
        </QueryClientProvider>
      </trpc.Provider>
    );
    return { html, head, dehydratedState: state };
  } finally { queryClient.clear(); }
}
