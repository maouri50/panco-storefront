import { trpc } from "@/lib/trpc";
import { COOKIE_NAME, UNAUTHED_ERR_MSG } from '@shared/const';
import { QueryClient, QueryClientProvider, HydrationBoundary, type DehydratedState } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Router } from "wouter";
import { localeFromUrl } from "@shared/seo";
import superjson from "superjson";
import App from "./App";
import { startLogin } from "./const";
import "./index.css";
import { shouldReportTrpcQueryError, shouldRetryTrpcQuery } from "./lib/trpcRecovery";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => shouldRetryTrpcQuery(failureCount, error instanceof Error ? error.message : String(error)),
      retryDelay: (attempt) => 250 * attempt,
    },
  },
});

const redirectToLoginIfUnauthorized = (error: unknown) => {
  if (!(error instanceof TRPCClientError)) return;
  if (typeof window === "undefined") return;

  const isUnauthorized = error.message === UNAUTHED_ERR_MSG;

  if (!isUnauthorized) return;

  startLogin();
};

queryClient.getQueryCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    redirectToLoginIfUnauthorized(error);
    const message = error instanceof Error ? error.message : String(error);
    if (shouldReportTrpcQueryError(event.query.state.fetchFailureCount, message)) {
      console.error("[API Query Error]", error);
    }
  }
});

queryClient.getMutationCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Mutation Error]", error);
  }
});

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      headers() {
        // Preview auto-login fallback: when the browser blocks iframe cookies
        // (Safari ITP / private browsing / WebView), the runtime mirrors the
        // session into sessionStorage so we can forward it as a Bearer token.
        // The regular OAuth cookie flow keeps working and takes priority server-side.
        try {
          const raw = sessionStorage.getItem("manus-cookie");
          if (raw) {
            const prefix = `${COOKIE_NAME}=`;
            const pair = raw.split(";").find(s => s.trim().startsWith(prefix));
            const token = pair?.trim().slice(prefix.length);
            if (token) {
              return { Authorization: `Bearer ${token}` };
            }
          }
        } catch {
          // sessionStorage unavailable
        }
        return {};
      },
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
    }),
  ],
});

const rawState = (window as Window & { __RQ_STATE__?: ReturnType<typeof superjson.serialize> }).__RQ_STATE__;
const state = rawState ? superjson.deserialize<DehydratedState>(rawState) : undefined;
const app = (
  <trpc.Provider client={trpcClient} queryClient={queryClient}>
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={state}>
        <Router>
          <App initialLocale={localeFromUrl(window.location.href)} />
        </Router>
      </HydrationBoundary>
    </QueryClientProvider>
  </trpc.Provider>
);
const root = document.getElementById("root")!;
if (state && root.firstChild) hydrateRoot(root, app);
else createRoot(root).render(app);
