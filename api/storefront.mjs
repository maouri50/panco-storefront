// server/vercelStorefront.ts
import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";

// dist/server-ssr/entry-server.js
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { QueryClient, dehydrate, QueryClientProvider, HydrationBoundary } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { useLocation, useSearch, Link, useRoute, Switch, Route, Router as Router$1 } from "wouter";
import superjson from "superjson";
import { createTRPCReact, getQueryKey } from "@trpc/react-query";
import * as React from "react";
import { Component, createContext as createContext2, useState, useEffect, useMemo as useMemo2, useContext as useContext2, useRef as useRef2 } from "react";
import { useTheme } from "next-themes";
import { Toaster as Toaster$1 } from "sonner";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { clsx } from "clsx";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { AlertCircle, Home as Home$1, AlertTriangle, RotateCcw, ArrowRight, XIcon, Menu, Search, Globe2, ShoppingCart, SlidersHorizontal, LayoutGrid, Heart, PackageCheck, Truck, Minus, Plus, Trash2, Check, ArrowLeft, ShoppingBag, ChevronDown, ClipboardCheck, Wrench, Percent, Tag, LoaderCircle, Pencil, RefreshCw, Activity, BarChart3, Users, MapPin, ChevronRight, LogOut, ClipboardList, Save, Mail, PackagePlus, Upload, LockKeyhole, MessageSquareText, Send, CircleDot, ShieldCheck, Bolt, Gauge, Lightbulb, Cog, PackageSearch, BatteryCharging, Cable, Cpu, Sparkles, Zap } from "lucide-react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
var trpc = createTRPCReact();
var Toaster = ({ ...props }) => {
  const { theme = "system" } = useTheme();
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      theme,
      className: "toaster group",
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)"
      },
      ...props
    }
  );
};
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    TooltipPrimitive.Provider,
    {
      "data-slot": "tooltip-provider",
      delayDuration,
      ...props
    }
  );
}
var buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-transparent shadow-xs hover:bg-accent dark:bg-transparent dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function NotFound() {
  const [, setLocation] = useLocation();
  const handleGoHome = () => {
    setLocation("/");
  };
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100", children: /* @__PURE__ */ jsx(Card, { className: "w-full max-w-lg mx-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxs(CardContent, { className: "pt-8 pb-8 text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-red-100 rounded-full animate-pulse" }),
      /* @__PURE__ */ jsx(AlertCircle, { className: "relative h-16 w-16 text-red-500" })
    ] }) }),
    /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold text-slate-900 mb-2", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold text-slate-700 mb-4", children: "Page Not Found" }),
    /* @__PURE__ */ jsxs("p", { className: "text-slate-600 mb-8 leading-relaxed", children: [
      "Sorry, the page you are looking for doesn't exist.",
      /* @__PURE__ */ jsx("br", {}),
      "It may have been moved or deleted."
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        id: "not-found-button-group",
        className: "flex flex-col sm:flex-row gap-3 justify-center",
        children: /* @__PURE__ */ jsxs(
          Button,
          {
            onClick: handleGoHome,
            className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg",
            children: [
              /* @__PURE__ */ jsx(Home$1, { className: "w-4 h-4 mr-2" }),
              "Go Home"
            ]
          }
        )
      }
    )
  ] }) }) });
}
var ErrorBoundary = class extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center min-h-screen p-8 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center w-full max-w-2xl p-8", children: [
        /* @__PURE__ */ jsx(
          AlertTriangle,
          {
            size: 48,
            className: "text-destructive mb-6 flex-shrink-0"
          }
        ),
        /* @__PURE__ */ jsx("h2", { className: "text-xl mb-4", children: "An unexpected error occurred." }),
        /* @__PURE__ */ jsx("div", { className: "p-4 w-full rounded bg-muted overflow-auto mb-6", children: /* @__PURE__ */ jsx("pre", { className: "text-sm text-muted-foreground whitespace-break-spaces", children: this.state.error?.stack }) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => window.location.reload(),
            className: cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg",
              "bg-primary text-primary-foreground",
              "hover:opacity-90 cursor-pointer"
            ),
            children: [
              /* @__PURE__ */ jsx(RotateCcw, { size: 16 }),
              "Reload Page"
            ]
          }
        )
      ] }) });
    }
    return this.props.children;
  }
};
var STORAGE_KEY = "north-atelier-locale";
var LocaleContext = createContext2(void 0);
function normalizeLocale(value) {
  return value === "ar" || value === "fr" ? value : "en";
}
function LocaleProvider({ children, initialLocale = "en" }) {
  const [locale, updateLocale] = useState(initialLocale);
  const [ready, setReady] = useState(false);
  const search = useSearch();
  const direction = locale === "ar" ? "rtl" : "ltr";
  useEffect(() => {
    const queryLocale = new URLSearchParams(window.location.search).get("lang");
    try {
      updateLocale(normalizeLocale(queryLocale ?? localStorage.getItem(STORAGE_KEY)));
    } catch {
      updateLocale(normalizeLocale(queryLocale));
    }
    setReady(true);
  }, []);
  useEffect(() => {
    const value2 = new URLSearchParams(search).get("lang");
    if (value2 !== null) updateLocale(normalizeLocale(value2));
  }, [search]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.documentElement.dataset.locale = locale;
    if (ready) try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
    }
  }, [direction, locale, ready]);
  const setLocale = (value2) => {
    updateLocale(value2);
    const url = new URL(window.location.href);
    if (value2 === "en") url.searchParams.set("lang", "en");
    else url.searchParams.set("lang", value2);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };
  const value = useMemo2(() => ({ locale, direction, setLocale }), [direction, locale]);
  return /* @__PURE__ */ jsx(LocaleContext.Provider, { value, children });
}
function useLocale() {
  const context = useContext2(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
var ThemeContext = createContext2(void 0);
function ThemeProvider({
  children,
  defaultTheme = "light",
  switchable = false
}) {
  const [theme, setTheme] = useState(() => {
    if (switchable) {
      const stored = localStorage.getItem("theme");
      return stored || defaultTheme;
    }
    return defaultTheme;
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    if (switchable) {
      localStorage.setItem("theme", theme);
    }
  }, [theme, switchable]);
  const toggleTheme = switchable ? () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  } : void 0;
  return /* @__PURE__ */ jsx(ThemeContext.Provider, { value: { theme, toggleTheme, switchable }, children });
}
var scooterImages = {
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
var isUsableProductImage = (path2) => {
  if (typeof path2 !== "string" || !path2.trim()) return false;
  if (path2.startsWith("/panco-media/") || path2.startsWith("/manus-storage/")) return true;
  try {
    const parsed = new URL(path2);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};
var pancoAssetUrl = (path2) => {
  if (path2.startsWith("/panco-media/")) return path2;
  if (path2.startsWith("/manus-storage/panco/catalog/")) return path2;
  const legacyStoragePath = "/" + ["manus", "storage"].join("-") + "/";
  if (path2.startsWith(legacyStoragePath)) return path2.replace(legacyStoragePath, "/panco-media/");
  try {
    const parsed = new URL(path2);
    if (parsed.pathname.startsWith("/manus-storage/panco/catalog/")) return path2;
    if (parsed.pathname.startsWith(legacyStoragePath)) return parsed.pathname.replace(legacyStoragePath, "/panco-media/");
  } catch {
  }
  return path2;
};
var normalizeProductMedia = (product) => {
  const image = isUsableProductImage(product.image) ? pancoAssetUrl(product.image) : "";
  const gallery = product.gallery.map(pancoAssetUrl).filter(isUsableProductImage);
  const fallback = image || gallery[0] || scooterImages.urban;
  const safeGallery = gallery.length ? gallery : [fallback];
  const colors = product.colors.length ? product.colors.map((color) => ({ ...color, image: isUsableProductImage(color.image) ? pancoAssetUrl(color.image) : fallback })) : [{ name: "Standard", color: product.swatches[0] || "#343b3e", image: fallback }];
  return { ...product, image: fallback, gallery: safeGallery, colors };
};
var catalogProducts = scooterProducts.map(normalizeProductMedia);
function useManagedCatalog() {
  const catalogQuery = trpc.catalog.publicList.useQuery(void 0, {
    staleTime: 3e4,
    retry: 1
  });
  const managedProducts = (catalogQuery.data ?? []).map(normalizeProductMedia);
  const products = managedProducts.length > 0 ? managedProducts : catalogProducts;
  return {
    products,
    isUsingManagedCatalog: managedProducts.length > 0,
    isLoading: catalogQuery.isLoading
  };
}
var WHEELCHAIR_CATEGORY_FR = "Fauteuil roulant \xE9lectrique";
var WHEELCHAIR_CATEGORY_AR = "\u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A";
var isWheelchairProduct = (product) => /wheelchair|fauteuil\s+roulant|كرسي\s+متحرك/i.test(`${product.category} ${product.name}`);
var scooterSlugs = {
  urban: "panco-urban",
  cityPro: "panco-city-pro",
  foldX: "panco-fold-x",
  cargo: "panco-cargo"
};
var arabicProducts = {
  [scooterSlugs.urban]: {
    name: "Interpanco Urban",
    category: "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u062D\u0636\u0631\u064A",
    tag: "\u0646\u0645\u0648\u0630\u062C \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629",
    description: "\u0641\u0643\u0631\u0629 \u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u062D\u0636\u0631\u064A \u0644\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0648\u0644\u064A \u062A\u0648\u0636\u064A\u062D\u064A\u0627\u0646 \u0648\u0644\u064A\u0633\u0627 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0645\u0624\u0643\u062F\u0629 \u0644\u0645\u0646\u062A\u062C \u0641\u0639\u0644\u064A. \u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    highlights: ["\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u0627\u0644\u064A\u0648\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629", "\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u0644\u064A \u0644\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u062D\u0636\u0631\u064A", "\u062A\u0641\u0627\u0635\u064A\u0644 \u0642\u064A\u0627\u062F\u0629 \u0648\u0627\u0636\u062D\u0629 \u0648\u0633\u0647\u0644\u0629 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645", "\u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621"],
    colors: { Black: "\u0623\u0633\u0648\u062F", Graphite: "\u0631\u0645\u0627\u062F\u064A \u063A\u0631\u0627\u0641\u064A\u062A\u064A", Sand: "\u0631\u0645\u0644\u064A", Blue: "\u0623\u0632\u0631\u0642", Silver: "\u0641\u0636\u064A", Olive: "\u0632\u064A\u062A\u064A" }
  },
  [scooterSlugs.cityPro]: {
    name: "Interpanco City Pro",
    category: "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0644\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u064A\u0648\u0645\u064A",
    tag: "\u0646\u0645\u0648\u0630\u062C \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629",
    description: "\u0641\u0643\u0631\u0629 \u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0644\u0644\u0631\u062D\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0648\u0644\u064A \u062A\u0648\u0636\u064A\u062D\u064A\u0627\u0646 \u0648\u0644\u0627 \u064A\u0624\u0643\u062F\u0627\u0646 \u0645\u0646\u062A\u062C\u0627\u064B \u0623\u0648 \u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0641\u0639\u0644\u064A\u0629. \u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    highlights: ["\u0645\u0635\u0645\u0645 \u0644\u0644\u0631\u062D\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", "\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u0644\u064A \u0644\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0645\u0639\u062A\u0627\u062F", "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629", "\u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621"],
    colors: { Black: "\u0623\u0633\u0648\u062F", Graphite: "\u0631\u0645\u0627\u062F\u064A \u063A\u0631\u0627\u0641\u064A\u062A\u064A", Sand: "\u0631\u0645\u0644\u064A", Blue: "\u0623\u0632\u0631\u0642", Silver: "\u0641\u0636\u064A", Olive: "\u0632\u064A\u062A\u064A" }
  },
  [scooterSlugs.foldX]: {
    name: "Interpanco Fold X",
    category: "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u064A",
    tag: "\u0646\u0645\u0648\u0630\u062C \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629",
    description: "\u0641\u0643\u0631\u0629 \u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u064A \u0644\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u0627\u0644\u062A\u064A \u062A\u062A\u0637\u0644\u0628 \u062A\u062E\u0632\u064A\u0646\u0627\u064B \u0639\u0645\u0644\u064A\u0627\u064B. \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0648\u0644\u064A \u062A\u0648\u0636\u064A\u062D\u064A\u0627\u0646 \u0648\u0644\u0627 \u064A\u0624\u0643\u062F\u0627\u0646 \u0645\u0646\u062A\u062C\u0627\u064B \u0623\u0648 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0641\u0639\u0644\u064A\u0629. \u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    highlights: ["\u062A\u0635\u0645\u064A\u0645 \u0642\u0627\u0628\u0644 \u0644\u0644\u0637\u064A", "\u064A\u0633\u0627\u0639\u062F \u0639\u0644\u0649 \u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0639\u0646\u062F \u0639\u062F\u0645 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645", "\u0645\u0644\u0627\u0626\u0645 \u0644\u0625\u0636\u0627\u0641\u062A\u0647 \u0625\u0644\u0649 \u0631\u0648\u062A\u064A\u0646 \u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u064A\u0648\u0645\u064A", "\u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621"],
    colors: { Black: "\u0623\u0633\u0648\u062F", Graphite: "\u0631\u0645\u0627\u062F\u064A \u063A\u0631\u0627\u0641\u064A\u062A\u064A", Sand: "\u0631\u0645\u0644\u064A", Blue: "\u0623\u0632\u0631\u0642", Silver: "\u0641\u0636\u064A", Olive: "\u0632\u064A\u062A\u064A" }
  },
  [scooterSlugs.cargo]: {
    name: "Interpanco Cargo",
    category: "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A",
    tag: "\u0646\u0645\u0648\u0630\u062C \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629",
    description: "\u0641\u0643\u0631\u0629 \u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u062A\u0646\u0648\u0639\u0629. \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0648\u0644\u064A \u062A\u0648\u0636\u064A\u062D\u064A\u0627\u0646 \u0648\u0644\u0627 \u064A\u0624\u0643\u062F\u0627\u0646 \u0645\u0646\u062A\u062C\u0627\u064B \u0623\u0648 \u0642\u062F\u0631\u0629 \u062D\u0645\u0648\u0644\u0629 \u0641\u0639\u0644\u064A\u0629. \u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    highlights: ["\u062A\u0635\u0645\u064A\u0645 \u0639\u0645\u0644\u064A \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u064A\u0648\u0645\u064A", "\u062A\u0648\u062C\u0647 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0646\u0629 \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629", "\u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621"],
    colors: { Black: "\u0623\u0633\u0648\u062F", Graphite: "\u0631\u0645\u0627\u062F\u064A \u063A\u0631\u0627\u0641\u064A\u062A\u064A", Sand: "\u0631\u0645\u0644\u064A", Blue: "\u0623\u0632\u0631\u0642", Silver: "\u0641\u0636\u064A", Olive: "\u0632\u064A\u062A\u064A" }
  }
};
var frenchProducts = {
  [scooterSlugs.urban]: {
    name: "Interpanco Urban",
    category: "Trottinette \xE9lectrique urbaine",
    tag: "Mod\xE8le de pr\xE9visualisation",
    description: "Un concept de trottinette \xE9lectrique urbaine pour les trajets quotidiens. La photo et le prix de d\xE9part sont illustratifs et ne confirment pas un produit r\xE9el. Veuillez confirmer le mod\xE8le, les \xE9quipements et la disponibilit\xE9 avec l\u2019\xE9quipe Interpanco avant de commander.",
    highlights: ["Adapt\xE9e aux d\xE9placements quotidiens en ville", "Conception pratique pour la mobilit\xE9 urbaine", "Commandes pens\xE9es pour une utilisation claire", "Consultez les caract\xE9ristiques de la version propos\xE9e avant l\u2019achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" }
  },
  [scooterSlugs.cityPro]: {
    name: "Interpanco City Pro",
    category: "Trottinette \xE9lectrique pour les trajets quotidiens",
    tag: "Mod\xE8le de pr\xE9visualisation",
    description: "Un concept de trottinette \xE9lectrique pour les d\xE9placements quotidiens. La photo et le prix de d\xE9part sont illustratifs et ne confirment ni un produit r\xE9el ni ses \xE9quipements. Veuillez confirmer les d\xE9tails et la disponibilit\xE9 avec l\u2019\xE9quipe Interpanco avant de commander.",
    highlights: ["Con\xE7ue pour les trajets quotidiens en ville", "Format pratique pour les d\xE9placements r\xE9guliers", "\xC9quipements \xE0 v\xE9rifier selon la version propos\xE9e", "Consultez les caract\xE9ristiques de la version propos\xE9e avant l\u2019achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" }
  },
  [scooterSlugs.foldX]: {
    name: "Interpanco Fold X",
    category: "Trottinette \xE9lectrique pliable",
    tag: "Mod\xE8le de pr\xE9visualisation",
    description: "Un concept de trottinette \xE9lectrique pliable pour les trajets qui n\xE9cessitent un rangement pratique. La photo et le prix de d\xE9part sont illustratifs et ne confirment pas un produit r\xE9el. Veuillez confirmer les d\xE9tails et la disponibilit\xE9 avec l\u2019\xE9quipe Interpanco avant de commander.",
    highlights: ["Conception pliable", "Facilite le rangement lorsqu\u2019elle n\u2019est pas utilis\xE9e", "S\u2019int\xE8gre aux d\xE9placements quotidiens", "Consultez les caract\xE9ristiques de la version propos\xE9e avant l\u2019achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" }
  },
  [scooterSlugs.cargo]: {
    name: "Interpanco Cargo",
    category: "Trottinette \xE9lectrique utilitaire",
    tag: "Mod\xE8le de pr\xE9visualisation",
    description: "Un concept de trottinette \xE9lectrique utilitaire. La photo et le prix de d\xE9part sont illustratifs et ne confirment ni un produit r\xE9el ni une capacit\xE9 de charge. Veuillez confirmer les \xE9quipements, limites et disponibilit\xE9s avec l\u2019\xE9quipe Interpanco avant de commander.",
    highlights: ["Conception pratique pour un usage quotidien", "Pens\xE9e pour diff\xE9rents besoins de d\xE9placement en ville", "V\xE9rifiez les \xE9quipements inclus dans la version propos\xE9e", "Consultez les caract\xE9ristiques de la version propos\xE9e avant l\u2019achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" }
  }
};
function localizeProduct(product, locale) {
  if (isWheelchairProduct(product) && locale !== "en") {
    const arabic = locale === "ar";
    const replace = (value) => {
      const pairs = arabic ? [
        [/^Dual motors: /, "\u0645\u062D\u0631\u0643\u0627\u0646: "],
        [/^Lithium battery: /, "\u0628\u0637\u0627\u0631\u064A\u0629 \u0644\u064A\u062B\u064A\u0648\u0645: "],
        [/^Lead-acid battery: /, "\u0628\u0637\u0627\u0631\u064A\u0629 \u0631\u0635\u0627\u0635-\u062D\u0645\u0636: "],
        [/^Battery capacity: /, "\u0633\u0639\u0629 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629: "],
        [/^Carbon-steel frame$/, "\u0647\u064A\u0643\u0644 \u0645\u0646 \u0627\u0644\u0641\u0648\u0644\u0627\u0630 \u0627\u0644\u0643\u0631\u0628\u0648\u0646\u064A"],
        [/^Aluminium frame$/, "\u0647\u064A\u0643\u0644 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"],
        [/^Aluminium hubs$/, "\u0645\u062D\u0627\u0648\u0631 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645"],
        [/^Brushed-motor controller$/, "\u0648\u062D\u062F\u0629 \u062A\u062D\u0643\u0645 \u0644\u0645\u062D\u0631\u0643\u0627\u062A \u0628\u0641\u0631\u0634"],
        [/^Electromagnetic brake$/, "\u0645\u0643\u0627\u0628\u062D \u0643\u0647\u0631\u0648\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629"],
        [/^Net weight: /, "\u0627\u0644\u0648\u0632\u0646 \u0627\u0644\u0635\u0627\u0641\u064A: "],
        [/^BMW grey finish · black cushion$/, "\u0631\u0645\u0627\u062F\u064A BMW \xB7 \u0648\u0633\u0627\u062F\u0629 \u0633\u0648\u062F\u0627\u0621"],
        [/^Black finish · black cushion$/, "\u0623\u0633\u0648\u062F \xB7 \u0648\u0633\u0627\u062F\u0629 \u0633\u0648\u062F\u0627\u0621"],
        [/^Blue finish · black cushion$/, "\u0623\u0632\u0631\u0642 \xB7 \u0648\u0633\u0627\u062F\u0629 \u0633\u0648\u062F\u0627\u0621"]
      ] : [
        [/^Dual motors: /, "Double motorisation : "],
        [/^Lithium battery: /, "Batterie lithium : "],
        [/^Lead-acid battery: /, "Batterie au plomb : "],
        [/^Battery capacity: /, "Capacit\xE9 de la batterie : "],
        [/^Carbon-steel frame$/, "Cadre en acier au carbone"],
        [/^Aluminium frame$/, "Cadre en aluminium"],
        [/^Aluminium hubs$/, "Moyeux en aluminium"],
        [/^Brushed-motor controller$/, "Contr\xF4leur pour moteurs \xE0 balais"],
        [/^Electromagnetic brake$/, "Frein \xE9lectromagn\xE9tique"],
        [/^Net weight: /, "Poids net : "],
        [/^BMW grey finish · black cushion$/, "Gris BMW \xB7 coussin noir"],
        [/^Black finish · black cushion$/, "Noir \xB7 coussin noir"],
        [/^Blue finish · black cushion$/, "Bleu \xB7 coussin noir"]
      ];
      let translated = value;
      for (const [pattern, text2] of pairs) translated = translated.replace(pattern, text2);
      return translated;
    };
    const highlights = product.highlights.map(replace);
    return {
      ...product,
      category: arabic ? WHEELCHAIR_CATEGORY_AR : WHEELCHAIR_CATEGORY_FR,
      description: arabic ? `\u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0646 J&J Mobility\u060C \u0627\u0644\u0637\u0631\u0627\u0632 ${product.name.replace("J&J Mobility ", "")}. \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u0629: ${highlights.join("\u060C ")}.` : `Fauteuil roulant \xE9lectrique J&J Mobility, mod\xE8le ${product.name.replace("J&J Mobility ", "")}. Caract\xE9ristiques indiqu\xE9es : ${highlights.join(" ; ")}.`,
      highlights,
      colors: product.colors.map((color) => ({ ...color, name: replace(color.name) }))
    };
  }
  const collection = locale === "ar" ? arabicProducts : locale === "fr" ? frenchProducts : void 0;
  if (!collection?.[product.slug]) return product;
  const copy2 = collection[product.slug];
  const starter = scooterProducts.find((item) => item.slug === product.slug);
  const sameHighlights = (first, second) => first.length === second.length && first.every((value, index2) => value === second[index2]);
  return {
    ...product,
    name: starter && product.name === starter.name ? copy2.name : product.name,
    category: starter && product.category === starter.category ? copy2.category : product.category,
    tag: starter && product.tag === starter.tag ? copy2.tag : product.tag,
    description: starter && product.description === starter.description ? copy2.description : product.description,
    highlights: starter && sameHighlights(product.highlights, starter.highlights) ? copy2.highlights : product.highlights,
    colors: product.colors.map((color) => ({ ...color, name: copy2.colors[color.name] ?? color.name }))
  };
}
var productCopy = {
  en: {
    back: "Back to scooters",
    available: "Cash on Delivery available",
    priceConfirm: "Price to confirm",
    priceConfirmNote: "Contact Interpanco to confirm this model\u2019s price and availability. Cash on Delivery is not available until the price is confirmed.",
    priceContact: "Ask Interpanco about price and availability",
    ledger: "Interpanco / Product details",
    object: "Interpanco electric scooter",
    details: "Details",
    taxes: "Taxes and delivery calculated at confirmation.",
    dispatch: "Ask us to confirm current availability",
    run: "Model details vary by version",
    color: "Color",
    add: "Add to bag",
    order: "Order with Cash on Delivery",
    closeOrder: "Close order details",
    easyOrder: "Easy order / Cash on Delivery",
    deliverySimple: "Delivery, made simple.",
    deliveryNote: "Payment is collected only when your delivery arrives.",
    fullName: "Full name",
    phone: "Phone number",
    address: "Delivery address",
    city: "City",
    note: "Order note",
    confirm: "Confirm Cash on Delivery request",
    cashTitle: "Cash on Delivery",
    cashBody: "We confirm delivery details before dispatch, then the courier collects the order total at your door.",
    customerNotes: "Reviews",
    noNotes: "No reviews yet.",
    noNotesBody: "This scooter has no published reviews yet. When genuine customer feedback is available, it will appear here.",
    related: "You may also like these.",
    viewEdit: "View all scooters",
    ask: "Ask about this scooter",
    quantity: "Quantity",
    added: "Added to your bag",
    continueCod: "Continue with Cash on Delivery",
    keepBrowsing: "Keep browsing"
  },
  ar: {
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    available: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u062A\u0627\u062D",
    priceConfirm: "\u0627\u0644\u0633\u0639\u0631 \u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F",
    priceConfirmNote: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u0633\u0639\u0631 \u0647\u0630\u0627 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0648\u0641\u0631\u0647. \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0642\u0628\u0644 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0633\u0639\u0631.",
    priceContact: "\u0627\u0633\u0623\u0644 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0639\u0646 \u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u062A\u0648\u0641\u0631",
    ledger: "\u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 / \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C",
    object: "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    details: "\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",
    taxes: "\u062A\u064F\u062D\u0633\u0628 \u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0639\u0646\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F.",
    dispatch: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0641\u0631 \u0627\u0644\u062D\u0627\u0644\u064A",
    run: "\u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u062D\u0633\u0628 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u0646\u0633\u062E\u0629",
    color: "\u0627\u0644\u0644\u0648\u0646",
    add: "\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u062D\u0642\u064A\u0628\u0629",
    order: "\u0627\u0637\u0644\u0628 \u0628\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    closeOrder: "\u0625\u063A\u0644\u0627\u0642 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628",
    easyOrder: "\u0637\u0644\u0628 \u0633\u0647\u0644 / \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    deliverySimple: "\u062A\u0648\u0635\u064A\u0644 \u0628\u0643\u0644 \u0628\u0633\u0627\u0637\u0629.",
    deliveryNote: "\u064A\u062A\u0645 \u0627\u0644\u062F\u0641\u0639 \u0641\u0642\u0637 \u0639\u0646\u062F \u0648\u0635\u0648\u0644 \u0637\u0644\u0628\u0643.",
    fullName: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",
    phone: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",
    address: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    city: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629",
    note: "\u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u0644\u0637\u0644\u0628",
    confirm: "\u062A\u0623\u0643\u064A\u062F \u0637\u0644\u0628 \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    cashTitle: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    cashBody: "\u0646\u0624\u0643\u062F \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646\u060C \u062B\u0645 \u064A\u0633\u062A\u0644\u0645 \u0627\u0644\u0645\u0646\u062F\u0648\u0628 \u0642\u064A\u0645\u0629 \u0627\u0644\u0637\u0644\u0628 \u0639\u0646\u062F \u0628\u0627\u0628\u0643.",
    customerNotes: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
    noNotes: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0628\u0639\u062F.",
    noNotesBody: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646. \u0633\u062A\u0638\u0647\u0631 \u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0647\u0646\u0627 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647\u0627.",
    related: "\u0642\u062F \u062A\u0639\u062C\u0628\u0643 \u0647\u0630\u0647 \u0623\u064A\u0636\u0627\u064B.",
    viewEdit: "\u0634\u0627\u0647\u062F \u0643\u0644 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    ask: "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0647\u0630\u0627 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    quantity: "\u0627\u0644\u0643\u0645\u064A\u0629",
    added: "\u0623\u064F\u0636\u064A\u0641 \u0625\u0644\u0649 \u062D\u0642\u064A\u0628\u062A\u0643",
    continueCod: "\u062A\u0627\u0628\u0639 \u0625\u0644\u0649 \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    keepBrowsing: "\u062A\u0627\u0628\u0639 \u0627\u0644\u062A\u0635\u0641\u062D"
  },
  fr: {
    back: "Retour aux trottinettes",
    available: "Paiement \xE0 la livraison disponible",
    priceConfirm: "Prix \xE0 confirmer",
    priceConfirmNote: "Contactez Interpanco pour confirmer le prix et la disponibilit\xE9 de ce mod\xE8le. Le paiement \xE0 la livraison ne sera propos\xE9 qu\u2019apr\xE8s confirmation du prix.",
    priceContact: "Demander le prix et la disponibilit\xE9 \xE0 Interpanco",
    ledger: "Interpanco / D\xE9tails du produit",
    object: "Trottinette \xE9lectrique Interpanco",
    details: "D\xE9tails",
    taxes: "Taxes et livraison calcul\xE9es \xE0 la confirmation.",
    dispatch: "Contactez-nous pour confirmer la disponibilit\xE9",
    run: "Les d\xE9tails varient selon la version",
    color: "Couleur",
    add: "Ajouter au panier",
    order: "Commander avec paiement \xE0 la livraison",
    closeOrder: "Fermer les d\xE9tails",
    easyOrder: "Commande simple / Paiement \xE0 la livraison",
    deliverySimple: "Livraison, tout simplement.",
    deliveryNote: "Le paiement est collect\xE9 seulement \xE0 la livraison.",
    fullName: "Nom complet",
    phone: "T\xE9l\xE9phone",
    address: "Adresse de livraison",
    city: "Ville",
    note: "Note de commande",
    confirm: "Confirmer la commande \xE0 la livraison",
    cashTitle: "Paiement \xE0 la livraison",
    cashBody: "Nous confirmons les d\xE9tails avant l\u2019exp\xE9dition, puis le livreur collecte le montant \xE0 votre porte.",
    customerNotes: "Avis",
    noNotes: "Pas encore d\u2019avis.",
    noNotesBody: "Cette trottinette n\u2019a pas encore d\u2019avis publi\xE9s. Les retours authentiques appara\xEEtront ici lorsqu\u2019ils seront disponibles.",
    related: "Vous aimerez peut-\xEAtre aussi.",
    viewEdit: "Voir toutes les trottinettes",
    ask: "Poser une question sur cette trottinette",
    quantity: "Quantit\xE9",
    added: "Ajout\xE9 \xE0 votre panier",
    continueCod: "Continuer avec paiement \xE0 la livraison",
    keepBrowsing: "Continuer \xE0 parcourir"
  }
};
function PancoLogo({ variant = "dark", markOnly = false }) {
  return /* @__PURE__ */ jsxs("span", { className: `panco-logo panco-logo--${variant}${markOnly ? " panco-logo--mark" : ""}`, children: [
    /* @__PURE__ */ jsxs("svg", { className: "panco-logo__mark", viewBox: "0 0 48 48", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("circle", { cx: "24", cy: "24", r: "20.5" }),
      /* @__PURE__ */ jsx("path", { d: "M19 14h10 M24 14v20 M19 34h10" })
    ] }),
    !markOnly && /* @__PURE__ */ jsx("span", { className: "panco-logo__type", children: "Interpanco" })
  ] });
}
var MAX_CART_LINES = 100;
var MAX_SLUG_LENGTH = 200;
function numericCatalogPrice(price) {
  if (typeof price !== "string" || !price.trim()) return null;
  const match = price.trim().match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  if (prefix.includes("-") || suffix.includes("-")) return null;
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
  if (!/^\d+(\.\d+)?$/.test(numeric)) return null;
  const amount = Number(numeric);
  return Number.isFinite(amount) ? amount : null;
}
function isDiscountedPrice(price, was) {
  if (!was) return false;
  const currentPrice = numericCatalogPrice(price);
  const previousPrice = numericCatalogPrice(was);
  return currentPrice !== null && previousPrice !== null && previousPrice > currentPrice;
}
function isDiscountedProduct(product) {
  return isDiscountedPrice(product.price, product.was);
}
function foldText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function parseOptionalPrice(value) {
  return value.trim() ? numericCatalogPrice(value) : null;
}
function filterAndSortCatalog(products, filters, sort) {
  const query = foldText(filters.query.trim());
  const minPrice = parseOptionalPrice(filters.minPrice);
  const maxPrice = parseOptionalPrice(filters.maxPrice);
  const savedSlugs = new Set(filters.savedSlugs);
  const filtered = products.filter((product) => {
    if (filters.category && filters.category !== "all" && product.category !== filters.category)
      return false;
    if (filters.saleOnly && !isDiscountedProduct(product)) return false;
    if (filters.savedOnly && !savedSlugs.has(product.slug)) return false;
    if (query) {
      const searchable = foldText(
        `${product.name} ${product.category} ${product.description}`
      );
      if (!searchable.includes(query)) return false;
    }
    if (minPrice !== null || maxPrice !== null) {
      const price = numericCatalogPrice(product.price);
      if (price === null) return false;
      if (minPrice !== null && price < minPrice) return false;
      if (maxPrice !== null && price > maxPrice) return false;
    }
    return true;
  });
  if (sort === "newest") return filtered;
  return filtered.map((product, index2) => ({ product, index: index2 })).sort((left, right) => {
    let comparison = 0;
    if (sort === "name") {
      comparison = foldText(left.product.name).localeCompare(
        foldText(right.product.name)
      );
    } else {
      const leftPrice = numericCatalogPrice(left.product.price);
      const rightPrice = numericCatalogPrice(right.product.price);
      if (leftPrice === null && rightPrice !== null) return 1;
      if (leftPrice !== null && rightPrice === null) return -1;
      if (leftPrice !== null && rightPrice !== null) {
        comparison = leftPrice - rightPrice;
        if (sort === "price-desc") comparison *= -1;
      }
    }
    return comparison || left.index - right.index;
  }).map(({ product }) => product);
}
function normalizedQuantity(quantity) {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(9, Math.max(1, Math.trunc(quantity)));
}
function normalizedCartLines(lines2) {
  const result = [];
  const indexes = /* @__PURE__ */ new Map();
  for (const line of lines2) {
    if (!line || typeof line.slug !== "string") continue;
    const slug = line.slug.trim();
    if (!slug || slug.length > MAX_SLUG_LENGTH || !Number.isFinite(line.quantity))
      continue;
    const quantity = Math.trunc(line.quantity);
    if (quantity <= 0) continue;
    const existingIndex = indexes.get(slug);
    if (existingIndex !== void 0) {
      result[existingIndex].quantity = Math.min(
        9,
        result[existingIndex].quantity + quantity
      );
    } else if (result.length < MAX_CART_LINES) {
      indexes.set(slug, result.length);
      result.push({ slug, quantity: Math.min(9, quantity) });
    }
  }
  return result;
}
function addCartLine(lines2, slug) {
  const cleanSlug = typeof slug === "string" ? slug.trim() : "";
  if (!cleanSlug || cleanSlug.length > MAX_SLUG_LENGTH)
    return normalizedCartLines(lines2);
  const result = normalizedCartLines(lines2);
  const existing = result.find((line) => line.slug === cleanSlug);
  if (existing) {
    existing.quantity = Math.min(9, existing.quantity + 1);
  } else if (result.length < MAX_CART_LINES) {
    result.push({ slug: cleanSlug, quantity: 1 });
  }
  return result;
}
function setCartLineQuantity(lines2, slug, quantity) {
  const cleanSlug = typeof slug === "string" ? slug.trim() : "";
  if (!cleanSlug) return normalizedCartLines(lines2);
  if (Number.isFinite(quantity) && quantity <= 0) {
    return normalizedCartLines(lines2).filter((line) => line.slug !== cleanSlug);
  }
  const result = normalizedCartLines(lines2);
  const existing = result.find((line) => line.slug === cleanSlug);
  if (existing) {
    existing.quantity = normalizedQuantity(quantity);
  } else if (result.length < MAX_CART_LINES) {
    result.push({ slug: cleanSlug, quantity: normalizedQuantity(quantity) });
  }
  return result;
}
function isRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function readCartLines(value) {
  try {
    let parsed = value;
    if (typeof parsed === "string") {
      if (!parsed.trim()) return [];
      parsed = JSON.parse(parsed);
    }
    let rawLines;
    if (Array.isArray(parsed)) {
      rawLines = parsed;
    } else if (isRecord(parsed)) {
      rawLines = parsed.lines;
    } else {
      return [];
    }
    if (!Array.isArray(rawLines)) return [];
    const accepted = [];
    for (const entry of rawLines) {
      if (!isRecord(entry)) continue;
      const slug = entry.slug;
      const quantity = entry.quantity;
      if (typeof slug !== "string" || !slug.trim() || slug.trim().length > MAX_SLUG_LENGTH || typeof quantity !== "number" || !Number.isSafeInteger(quantity) || quantity <= 0) {
        continue;
      }
      accepted.push({ slug: slug.trim(), quantity });
    }
    return normalizedCartLines(accepted);
  } catch {
    return [];
  }
}
function CatalogPrice({
  price,
  was,
  currentAs: Current = "strong"
}) {
  const discounted = isDiscountedPrice(price, was);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    discounted && /* @__PURE__ */ jsx("del", { children: was }),
    /* @__PURE__ */ jsx(Current, { children: price })
  ] });
}
function nextAnnouncementIndex(current, count) {
  if (count <= 1) return 0;
  return (current + 1) % count;
}
var copy$5 = {
  en: { intro: "Scooter model notes, product details, and Interpanco updates. No noise.", label: "Email address", placeholder: "you@example.com", consent: "I agree to receive Interpanco product updates. I can unsubscribe at any time.", submit: "Subscribe", success: "You are on the Interpanco list.", unavailable: "The newsletter list will open shortly." },
  fr: { intro: "Informations sur les mod\xE8les, d\xE9tails produits et nouvelles de Interpanco. Sans bruit.", label: "Adresse e-mail", placeholder: "nom@example.com", consent: "J\u2019accepte de recevoir les actualit\xE9s produits de Interpanco. D\xE9sinscription \xE0 tout moment.", submit: "S\u2019inscrire", success: "Vous \xEAtes inscrit \xE0 la liste Interpanco.", unavailable: "La liste d\u2019information ouvrira bient\xF4t." },
  ar: { intro: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0646 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0623\u062E\u0628\u0627\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648. \u0628\u0644\u0627 \u0636\u062C\u064A\u062C.", label: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", placeholder: "name@example.com", consent: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u062A\u0644\u0642\u064A \u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0645\u0646\u062A\u062C\u0627\u062A \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0648\u064A\u0645\u0643\u0646\u0646\u064A \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.", submit: "\u0627\u0634\u062A\u0631\u0643", success: "\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u062A\u0643 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648.", unavailable: "\u0633\u062A\u062A\u0648\u0641\u0631 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0642\u0631\u064A\u0628\u0627\u064B." }
};
function NewsletterSignup({ locale, compact = false }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [notice, setNotice] = useState("");
  const signup = trpc.newsletter.subscribe.useMutation({
    onSuccess: () => {
      setNotice(copy$5[locale].success);
      setEmail("");
      setConsent(false);
    },
    onError: (error) => setNotice(error.message.includes("not configured") ? copy$5[locale].unavailable : error.message)
  });
  const text2 = copy$5[locale];
  return /* @__PURE__ */ jsxs("form", { className: `${compact ? "product-footer__newsletter" : "newsletter-form"} newsletter-signup`, onSubmit: (event) => {
    event.preventDefault();
    setNotice("");
    signup.mutate({ email, consent: true });
  }, children: [
    !compact && /* @__PURE__ */ jsx("p", { children: text2.intro }),
    !compact && /* @__PURE__ */ jsx("label", { htmlFor: "newsletter-email", children: text2.label }),
    /* @__PURE__ */ jsxs("div", { className: "newsletter-signup__field", children: [
      /* @__PURE__ */ jsx("input", { id: compact ? "product-newsletter-email" : "newsletter-email", required: true, type: "email", value: email, onChange: (event) => setEmail(event.target.value), placeholder: text2.placeholder, "aria-label": compact ? text2.label : void 0 }),
      /* @__PURE__ */ jsx("button", { "aria-label": text2.submit, disabled: signup.isPending || !consent, children: signup.isPending ? "\u2026" : /* @__PURE__ */ jsx(ArrowRight, { size: compact ? 16 : 18 }) })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "newsletter-consent", children: [
      /* @__PURE__ */ jsx("input", { required: true, type: "checkbox", checked: consent, onChange: (event) => setConsent(event.target.checked) }),
      /* @__PURE__ */ jsx("span", { children: text2.consent })
    ] }),
    notice && /* @__PURE__ */ jsx("p", { className: "newsletter-feedback", role: "status", children: notice })
  ] });
}
var codOrderFieldNames = ["customerName", "phone", "address", "city"];
function hasCompleteCodOrderFields(values) {
  return codOrderFieldNames.every((fieldName) => values[fieldName].trim().length > 0);
}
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
var normalizePromoCode = (code) => code.trim().toUpperCase();
function usePromoCheckout({
  productSlug,
  price,
  quantity
}) {
  const [draftCode, setDraftCode] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [appliedDraft, setAppliedDraft] = useState("");
  const [validatedContext, setValidatedContext] = useState(null);
  const [quoteFailure, setQuoteFailure] = useState(null);
  const [quoteAttempt, setQuoteAttempt] = useState(0);
  const requestNumber = useRef2(0);
  const currentContextRef = useRef2("");
  const lastProductSlug = useRef2(productSlug);
  const normalizedDraft = normalizePromoCode(draftCode);
  const activeCode = draftCode === appliedDraft && normalizedDraft && normalizedDraft === appliedCode ? appliedCode : "";
  const eligible = Boolean(productSlug) && isOrderablePrice(price) && Number.isInteger(quantity) && quantity >= 1 && quantity <= 9;
  const queryEnabled = Boolean(activeCode) && eligible;
  const contextKey = JSON.stringify([
    activeCode,
    productSlug,
    quantity,
    price
  ]);
  currentContextRef.current = contextKey;
  const queryInput = useMemo2(
    () => ({
      code: activeCode,
      productSlug,
      quantity
    }),
    [activeCode, productSlug, quantity]
  );
  const quoteQuery = trpc.promoCodes.quote.useQuery(queryInput, {
    enabled: queryEnabled,
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false
  });
  const refetchRef = useRef2(quoteQuery.refetch);
  refetchRef.current = quoteQuery.refetch;
  useEffect(() => {
    if (lastProductSlug.current !== productSlug) {
      lastProductSlug.current = productSlug;
      requestNumber.current += 1;
      setDraftCode("");
      setAppliedDraft("");
      setAppliedCode("");
      setValidatedContext(null);
      setQuoteFailure(null);
      return;
    }
    const requestContext = contextKey;
    setValidatedContext(null);
    setQuoteFailure(null);
    if (!queryEnabled) return;
    const request = ++requestNumber.current;
    void refetchRef.current().then((result) => {
      if (request !== requestNumber.current || currentContextRef.current !== requestContext) {
        return;
      }
      if (result.isSuccess && result.data) {
        setValidatedContext(requestContext);
        setQuoteFailure(null);
      } else if (result.isError) {
        setQuoteFailure({
          context: requestContext,
          message: result.error.message
        });
      }
    });
    return () => {
      if (requestNumber.current === request) requestNumber.current += 1;
    };
  }, [contextKey, quoteAttempt, queryEnabled]);
  const quoteIsCurrent = queryEnabled && validatedContext === contextKey && quoteQuery.isSuccess && !quoteQuery.isFetching && !quoteQuery.isError;
  const quote = quoteIsCurrent ? quoteQuery.data : null;
  const quoteError = queryEnabled && quoteFailure?.context === contextKey ? quoteFailure.message : null;
  const isCheckingQuote = queryEnabled && !quoteError && (!quoteIsCurrent || quoteQuery.isFetching);
  const codeNeedsApply = Boolean(normalizedDraft) && !activeCode;
  const canSubmit = !normalizedDraft || Boolean(quote);
  const apply = () => {
    const code = normalizePromoCode(draftCode);
    if (!code || !eligible) return;
    setValidatedContext(null);
    setQuoteFailure(null);
    setAppliedDraft(draftCode);
    setAppliedCode(code);
    setQuoteAttempt((current) => current + 1);
  };
  const remove = () => {
    setDraftCode("");
    setAppliedDraft("");
    setAppliedCode("");
    setValidatedContext(null);
    setQuoteFailure(null);
  };
  const reset = () => remove();
  return {
    draftCode,
    setDraftCode: (value) => setDraftCode(value),
    appliedCode,
    quote,
    quoteError,
    isCheckingQuote,
    isEligible: eligible,
    codeNeedsApply,
    canSubmit,
    promoCodeForSubmit: quote?.promoCode ?? void 0,
    apply,
    remove,
    reset
  };
}
var labels = {
  en: {
    code: "Promo code",
    placeholder: "Enter code",
    apply: "Apply",
    remove: "Remove",
    subtotal: "Subtotal",
    discount: "Discount",
    total: "Final total",
    unit: "Unit price",
    quantity: "Quantity",
    loading: "Checking code\u2026",
    invalid: "This code is invalid or isn\u2019t available for this scooter. Check it or remove it to continue.",
    applyHint: "Apply this code or remove it to continue."
  },
  fr: {
    code: "Code promo",
    placeholder: "Saisir le code",
    apply: "Appliquer",
    remove: "Retirer",
    subtotal: "Sous-total",
    discount: "R\xE9duction",
    total: "Total final",
    unit: "Prix unitaire",
    quantity: "Quantit\xE9",
    loading: "V\xE9rification du code\u2026",
    invalid: "Ce code est invalide ou indisponible pour cette trottinette. V\xE9rifiez-le ou retirez-le pour continuer.",
    applyHint: "Appliquez ce code ou retirez-le pour continuer."
  },
  ar: {
    code: "\u0631\u0645\u0632 \u0627\u0644\u062E\u0635\u0645",
    placeholder: "\u0623\u062F\u062E\u0644 \u0627\u0644\u0631\u0645\u0632",
    apply: "\u062A\u0637\u0628\u064A\u0642",
    remove: "\u0625\u0632\u0627\u0644\u0629",
    subtotal: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A",
    discount: "\u0627\u0644\u062E\u0635\u0645",
    total: "\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0646\u0647\u0627\u0626\u064A",
    unit: "\u0633\u0639\u0631 \u0627\u0644\u0648\u062D\u062F\u0629",
    quantity: "\u0627\u0644\u0643\u0645\u064A\u0629",
    loading: "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0631\u0645\u0632\u2026",
    invalid: "\u0647\u0630\u0627 \u0627\u0644\u0631\u0645\u0632 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0643\u0648\u062A\u0631. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646\u0647 \u0623\u0648 \u0623\u0632\u0650\u0644\u0647 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629.",
    applyHint: "\u0637\u0628\u0651\u0642 \u0627\u0644\u0631\u0645\u0632 \u0623\u0648 \u0623\u0632\u0650\u0644\u0647 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629."
  }
};
function PricingLedger({
  locale,
  price,
  quantity,
  pricing
}) {
  const copy2 = labels[locale];
  const subtotal = pricing?.subtotal ?? formatOrderTotal(price, quantity);
  const total = pricing?.total ?? formatOrderTotal(price, quantity);
  const unitPrice = pricing?.unitPrice ?? price;
  const discount = pricing?.discountTotal ?? "0 DH";
  const hasDiscount = Boolean(pricing?.promoCode && pricing.discountPerUnit > 0);
  return /* @__PURE__ */ jsxs("dl", { className: "promo-pricing-ledger", "aria-live": "polite", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("dt", { children: copy2.unit }),
      /* @__PURE__ */ jsx("dd", { children: unitPrice })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("dt", { children: copy2.quantity }),
      /* @__PURE__ */ jsxs("dd", { children: [
        "\xD7",
        quantity
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("dt", { children: copy2.subtotal }),
      /* @__PURE__ */ jsx("dd", { children: subtotal })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: hasDiscount ? "promo-pricing-ledger__discount" : "", children: [
      /* @__PURE__ */ jsxs("dt", { children: [
        copy2.discount,
        hasDiscount ? ` \xB7 ${pricing?.promoCode}` : ""
      ] }),
      /* @__PURE__ */ jsx("dd", { children: hasDiscount ? `\u2212${discount}` : discount })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "promo-pricing-ledger__total", children: [
      /* @__PURE__ */ jsx("dt", { children: copy2.total }),
      /* @__PURE__ */ jsx("dd", { children: total })
    ] })
  ] });
}
function PromoCodeField({
  promo,
  locale,
  price,
  quantity
}) {
  const copy2 = labels[locale];
  const hasCode = Boolean(promo.draftCode.trim() || promo.appliedCode);
  const canApply = Boolean(promo.draftCode.trim()) && promo.isEligible && !promo.isCheckingQuote && (!promo.appliedCode || Boolean(promo.quoteError) || promo.codeNeedsApply);
  const invalid = Boolean(promo.quoteError && promo.appliedCode);
  return /* @__PURE__ */ jsxs("section", { className: "promo-checkout", "aria-label": copy2.code, children: [
    /* @__PURE__ */ jsxs("div", { className: "promo-checkout__entry", children: [
      /* @__PURE__ */ jsx("label", { htmlFor: "checkout-promo-code", children: copy2.code }),
      /* @__PURE__ */ jsxs("div", { className: "promo-checkout__controls", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            id: "checkout-promo-code",
            type: "text",
            autoComplete: "off",
            value: promo.draftCode,
            placeholder: copy2.placeholder,
            "aria-invalid": invalid,
            "aria-describedby": promo.isCheckingQuote ? "checkout-promo-status" : promo.quoteError ? "checkout-promo-status" : promo.codeNeedsApply ? "checkout-promo-status" : void 0,
            onChange: (event) => promo.setDraftCode(event.target.value)
          }
        ),
        canApply && /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: promo.apply,
            disabled: !canApply,
            children: copy2.apply
          }
        ),
        hasCode && /* @__PURE__ */ jsx("button", { type: "button", onClick: promo.remove, children: copy2.remove })
      ] }),
      (promo.isCheckingQuote || promo.quoteError || promo.codeNeedsApply) && /* @__PURE__ */ jsx(
        "p",
        {
          className: invalid ? "promo-checkout__message is-error" : "promo-checkout__message",
          id: "checkout-promo-status",
          role: invalid ? "alert" : "status",
          children: promo.isCheckingQuote ? copy2.loading : invalid ? copy2.invalid : copy2.applyHint
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      PricingLedger,
      {
        locale,
        price,
        quantity,
        pricing: promo.quote
      }
    )
  ] });
}
var BISON_MODEL_REFERENCES = [
  {
    slug: "bison-gt-800w",
    name: "Bison GT 800W",
    category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison800-maroc-2-hLNsqqozVLHc6FUL9pFDyWMRzdyD6C.png"
  },
  {
    slug: "bison-gt-1000w",
    name: "Bison GT 1000W",
    category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison1000-color1-hVMBkhpdYsmUPsnl22fO9UqVRx9P9b.jpg"
  }
];
function partsFinderModels(products) {
  const realModels = products.filter((item) => !isWheelchairProduct(item) && !/preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(item.tag ?? "") && !/accessor|accessoire|ملحق/i.test(item.category));
  return realModels.length ? realModels : BISON_MODEL_REFERENCES;
}
var SITE_NAME = "Interpanco";
var SITE_ORIGIN = "https://www.interpanco.com";
var SEO_LOCALES = ["en", "fr", "ar"];
var seoCopy = {
  en: {
    title: "Electric scooters in Morocco | Interpanco",
    description: "Explore electric scooters (trottinettes \xE9lectriques) at Interpanco in Morocco. Compare model photos and prices in DH, with Cash on Delivery requests.",
    contact: "Contact Interpanco | Scooter prices & model information",
    contactDescription: "Contact Interpanco in Morocco about electric scooter prices, specifications, availability and Cash on Delivery requests.",
    parts: "Find spare parts for your electric scooter | Interpanco",
    partsDescription: "Choose your scooter and ask Interpanco to confirm replacement-part compatibility and current availability before ordering.",
    selector: "Choose your scooter model | Interpanco",
    selectorDescription: "Search the electric scooters currently listed at Interpanco by brand or model, then continue to the relevant parts guide.",
    wheelchairs: "J&J Mobility electric wheelchairs in Morocco | Interpanco",
    wheelchairsDescription: "Browse J&J Mobility powered wheelchairs at Interpanco in Morocco. Compare individual product photos, model specifications and retail prices in DH.",
    heading: "Electric scooters and electric mobility in Morocco",
    intro: "Explore electric scooters \u2014 trottinettes \xE9lectriques \u2014 for your everyday journeys. Compare the models, product photos and prices in Moroccan dirhams (DH) in the Interpanco catalog.",
    orderHeading: "How can I order a scooter?",
    orderBody: "Open a product page to review its photos and details. For a model with a listed price, send a Cash on Delivery request. Interpanco will confirm availability, delivery to your city and delivery costs before dispatch. For a model without a confirmed price, contact our team first.",
    bikeHeading: "Looking for an electric bike?",
    bikeBody: "Electric bikes (v\xE9los \xE9lectriques or e-bikes) and electric scooters are different types of mobility. Our current catalog focuses on scooters. Contact Interpanco to ask about electric bikes and confirm whether a suitable model is available.",
    safetyHeading: "What should I check before choosing?",
    safetyBody: "Ask for the model\u2019s confirmed battery, motor and equipment details. Follow the manufacturer\u2019s manual, wear a helmet and check local riding rules.",
    notFound: "Page not found | Interpanco"
  },
  fr: {
    title: "Trottinettes \xE9lectriques au Maroc | Interpanco",
    description: "D\xE9couvrez les trottinettes \xE9lectriques Interpanco au Maroc. Comparez les photos, mod\xE8les et prix en DH, et envoyez une demande avec paiement \xE0 la livraison.",
    contact: "Contact Interpanco | Prix et mod\xE8les de trottinettes",
    contactDescription: "Contactez Interpanco au Maroc pour conna\xEEtre les prix, les caract\xE9ristiques et la disponibilit\xE9 des trottinettes \xE9lectriques et les modalit\xE9s de livraison.",
    parts: "Trouver mes pi\xE8ces pour trottinette | Interpanco",
    partsDescription: "Choisissez votre trottinette et demandez \xE0 Interpanco de confirmer la compatibilit\xE9 et la disponibilit\xE9 des pi\xE8ces avant toute commande.",
    selector: "Choisir ma trottinette | Interpanco",
    selectorDescription: "Recherchez par marque ou mod\xE8le parmi les trottinettes publi\xE9es dans la boutique Interpanco et ouvrez le guide correspondant.",
    wheelchairs: "Fauteuils roulants \xE9lectriques J&J Mobility au Maroc | Interpanco",
    wheelchairsDescription: "D\xE9couvrez les fauteuils roulants \xE9lectriques J&J Mobility chez Interpanco au Maroc. Comparez les photos individuelles, les caract\xE9ristiques et les prix publics en DH.",
    heading: "Trottinettes \xE9lectriques et mobilit\xE9 \xE9lectrique au Maroc",
    intro: "D\xE9couvrez nos trottinettes \xE9lectriques pour vos trajets quotidiens. Comparez les mod\xE8les, leurs photos et leurs prix en dirhams marocains (DH) dans le catalogue Interpanco.",
    orderHeading: "Comment commander une trottinette ?",
    orderBody: "Ouvrez la fiche du produit pour consulter ses photos et ses d\xE9tails. Pour un mod\xE8le avec un prix affich\xE9, envoyez une demande avec paiement \xE0 la livraison. Interpanco confirme la disponibilit\xE9, la livraison dans votre ville et ses frais avant l\u2019exp\xE9dition. Si le prix n\u2019est pas confirm\xE9, contactez notre \xE9quipe.",
    bikeHeading: "Vous cherchez un v\xE9lo \xE9lectrique ?",
    bikeBody: "Les v\xE9los \xE9lectriques (e-bikes) et les trottinettes \xE9lectriques sont deux types de mobilit\xE9 diff\xE9rents. Notre catalogue actuel est consacr\xE9 aux trottinettes. Contactez Interpanco pour vous renseigner sur les v\xE9los \xE9lectriques et v\xE9rifier si un mod\xE8le adapt\xE9 est disponible.",
    safetyHeading: "Que v\xE9rifier avant de choisir ?",
    safetyBody: "Demandez les caract\xE9ristiques confirm\xE9es de la batterie, du moteur et des \xE9quipements. Suivez le manuel du fabricant, portez un casque et v\xE9rifiez les r\xE8gles locales de circulation.",
    notFound: "Page introuvable | Interpanco"
  },
  ar: {
    title: "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 | Interpanco",
    description: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0644\u062F\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628. \u0642\u0627\u0631\u0646 \u0635\u0648\u0631 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u0623\u0633\u0639\u0627\u0631\u0647\u0627 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0648\u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0627\u064B \u0644\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645.",
    contact: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 | \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A",
    contactDescription: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 \u0644\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0645\u0648\u0627\u0635\u0641\u0627\u062A\u0647\u0627 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645.",
    parts: "\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 | Interpanco",
    partsDescription: "\u0627\u062E\u062A\u0631 \u0633\u0643\u0648\u062A\u0631\u0643 \u0648\u0627\u0637\u0644\u0628 \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    selector: "\u0627\u062E\u062A\u0631 \u0637\u0631\u0627\u0632 \u0633\u0643\u0648\u062A\u0631\u0643 | \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    selectorDescription: "\u0627\u0628\u062D\u062B \u062D\u0633\u0628 \u0627\u0644\u0645\u0627\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0637\u0631\u0627\u0632 \u0628\u064A\u0646 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0641\u064A \u0645\u062A\u062C\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0648\u0627\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 \u062F\u0644\u064A\u0644 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0633\u0628.",
    wheelchairs: "\u0643\u0631\u0627\u0633\u064A J&J Mobility \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 | Interpanco",
    wheelchairsDescription: "\u062A\u0635\u0641\u0651\u062D \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0646 J&J Mobility \u0644\u062F\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0648\u0642\u0627\u0631\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0645\u0648\u0627\u0635\u0641\u0627\u062A\u0647\u0627 \u0648\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0628\u064A\u0639 \u0628\u0627\u0644\u062F\u0631\u0647\u0645.",
    heading: "\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628",
    intro: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0644\u0645\u0634\u0627\u0648\u064A\u0631\u0643 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u0642\u0627\u0631\u0646 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u0635\u0648\u0631\u0647\u0627 \u0648\u0623\u0633\u0639\u0627\u0631\u0647\u0627 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0627\u0644\u0645\u063A\u0631\u0628\u064A \u0641\u064A \u0643\u062A\u0627\u0644\u0648\u062C \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648.",
    orderHeading: "\u0643\u064A\u0641 \u0623\u0637\u0644\u0628 \u0633\u0643\u0648\u062A\u0631\u061F",
    orderBody: "\u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0644\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644. \u0644\u0644\u0637\u0631\u0627\u0632 \u0630\u064A \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u062D\u062F\u062F\u060C \u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0627\u064B \u0644\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645. \u064A\u0624\u0643\u062F \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062A\u0648\u0641\u0631 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649 \u0645\u062F\u064A\u0646\u062A\u0643 \u0648\u062A\u0643\u0644\u0641\u062A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646. \u0644\u0644\u0637\u0631\u0627\u0632 \u0645\u0646 \u062F\u0648\u0646 \u0633\u0639\u0631 \u0645\u0624\u0643\u062F\u060C \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0641\u0631\u064A\u0642\u0646\u0627 \u0623\u0648\u0644\u0627\u064B.",
    bikeHeading: "\u0647\u0644 \u062A\u0628\u062D\u062B \u0639\u0646 \u062F\u0631\u0627\u062C\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u061F",
    bikeBody: "\u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0646\u0648\u0639\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u0627\u0646 \u0645\u0646 \u0627\u0644\u062A\u0646\u0642\u0644. \u0643\u062A\u0627\u0644\u0648\u062C\u0646\u0627 \u0627\u0644\u062D\u0627\u0644\u064A \u064A\u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0648\u0641\u0631 \u0637\u0631\u0627\u0632 \u0645\u0646\u0627\u0633\u0628.",
    safetyHeading: "\u0645\u0627\u0630\u0627 \u0623\u062A\u062D\u0642\u0642 \u0645\u0646\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u061F",
    safetyBody: "\u0627\u0637\u0644\u0628 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u0631\u0643 \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0624\u0643\u062F\u0629. \u0627\u062A\u0628\u0639 \u062F\u0644\u064A\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0648\u0627\u0631\u062A\u062F\u0650 \u062E\u0648\u0630\u0629 \u0648\u062A\u062D\u0642\u0642 \u0645\u0646 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629.",
    notFound: "\u0627\u0644\u0635\u0641\u062D\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 | Interpanco"
  }
};
function textSummary(value, max = 180) {
  const clean = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return Array.from(clean).length > max ? Array.from(clean).slice(0, max - 1).join("") + "\u2026" : clean;
}
function localeFromUrl(url) {
  const value = new URL(url, SITE_ORIGIN).searchParams.get("lang");
  return value === "fr" || value === "ar" ? value : "en";
}
function localizedPath(path2, locale) {
  return path2 + (locale === "en" ? "" : `?lang=${locale}`);
}
function absoluteSeoImage(image) {
  if (!image) return void 0;
  try {
    const url = new URL(image, SITE_ORIGIN);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : void 0;
  } catch {
    return void 0;
  }
}
function decodedPath(url) {
  let path2 = url.split("?")[0];
  try {
    path2 = decodeURI(path2);
  } catch {
  }
  return path2.replace(/\/+$/, "") || "/";
}
function isIllustrativeProduct(product) {
  return /preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(product.tag || "");
}
function buildPageSeo(url, locale, products = [], managed = false) {
  const path2 = decodedPath(url);
  const copy2 = seoCopy[locale];
  const base = { title: copy2.title, description: copy2.description, locale };
  if (path2 === "/") {
    return { ...base, canonicalPath: localizedPath("/", locale), structuredData: [
      { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: SITE_NAME, url: SITE_ORIGIN },
      { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: SITE_NAME, url: SITE_ORIGIN, inLanguage: locale }
    ] };
  }
  if (path2.toLowerCase() === "/contact") return { ...base, title: copy2.contact, description: copy2.contactDescription, canonicalPath: localizedPath("/contact", locale) };
  if (path2.toLowerCase() === "/privacy") return {
    ...base,
    title: locale === "fr" ? "Confidentialit\xE9 et statistiques de visite | Interpanco" : locale === "ar" ? "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u0648\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A | Interpanco" : "Privacy & visitor analytics choices | Interpanco",
    description: locale === "fr" ? "D\xE9couvrez les statistiques internes Interpanco, les IP masqu\xE9es, les villes approximatives et vos choix de confidentialit\xE9." : locale === "ar" ? "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 IP \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0648\u0627\u0644\u0645\u062F\u0646 \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0648\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629." : "Learn about Interpanco first-party visit statistics, masked IPs, approximate cities, retention and your privacy choices.",
    canonicalPath: localizedPath("/privacy", locale)
  };
  if (path2.toLowerCase() === "/wheelchairs") return { ...base, title: copy2.wheelchairs, description: copy2.wheelchairsDescription, canonicalPath: localizedPath("/wheelchairs", locale) };
  if (path2.toLowerCase() === "/trouver-mes-pieces") return { ...base, title: copy2.parts, description: copy2.partsDescription, canonicalPath: localizedPath("/trouver-mes-pieces", locale) };
  if (path2.toLowerCase() === "/ma-trottinette") return { ...base, title: copy2.selector, description: copy2.selectorDescription, canonicalPath: localizedPath("/ma-trottinette", locale) };
  const partsMatch = path2.match(/^\/trouver-mes-pieces\/([^/]+)$/i);
  if (partsMatch) {
    const product = partsFinderModels(products).find((item) => item.slug === partsMatch[1]);
    if (!product) return { ...base, title: copy2.notFound, notFound: true, noindex: true };
    const basePath = `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`;
    const title = locale === "fr" ? `Pi\xE8ces d\xE9tach\xE9es ${product.name} | Interpanco` : locale === "ar" ? `\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 ${product.name} | Interpanco` : `${product.name} spare parts | Interpanco`;
    const description = locale === "fr" ? `Demandez \xE0 Interpanco de v\xE9rifier la compatibilit\xE9 et la disponibilit\xE9 des pi\xE8ces d\xE9tach\xE9es pour ${product.name}.` : locale === "ar" ? `\u0627\u0637\u0644\u0628 \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0648\u0627\u0641\u0642 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0644\u0637\u0631\u0627\u0632 ${product.name}.` : `Ask Interpanco to check replacement-part compatibility and availability for ${product.name}.`;
    return { ...base, title, description, canonicalPath: localizedPath(basePath, locale), ogImage: absoluteSeoImage(product.image), ogImageAlt: product.name };
  }
  if (path2.toLowerCase() === "/admin") return { ...base, title: "Private product management | Interpanco", noindex: true };
  const match = path2.match(/^\/products\/([^/]+)$/i);
  if (match) {
    const product = products.find((item) => item.slug === match[1]);
    if (!product) return { ...base, title: copy2.notFound, notFound: true, noindex: true };
    const canonicalPath = localizedPath(`/products/${encodeURIComponent(product.slug)}`, locale);
    const url2 = SITE_ORIGIN + canonicalPath;
    const images = Array.from(new Set([product.image, ...product.gallery].map(absoluteSeoImage).filter((value) => Boolean(value))));
    const wheelchair = isWheelchairProduct(product);
    const titleCategory = wheelchair ? locale === "fr" ? "Fauteuil roulant \xE9lectrique" : locale === "ar" ? "\u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A" : "Electric wheelchair" : locale === "fr" ? "Trottinette \xE9lectrique" : locale === "ar" ? "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A" : "Electric scooter";
    const description = textSummary(`${product.name} \u2014 ${product.price}. ${product.description}`);
    const structuredData = [];
    const isRealProduct = managed && !isIllustrativeProduct(product);
    if (isRealProduct) {
      const data = { "@context": "https://schema.org", "@type": "Product", "@id": `${url2}#product`, name: product.name, description: textSummary(product.description, 1e3), image: images, category: product.category, url: url2 };
      const amount = numericCatalogPrice(product.price);
      if (isOrderablePrice(product.price) && /(?:MAD|DH|د\.م\.)/i.test(product.price) && !product.price.includes("$") && amount !== null && amount > 0) {
        data.offers = { "@type": "Offer", url: url2, priceCurrency: "MAD", price: amount.toFixed(2), seller: { "@id": `${SITE_ORIGIN}/#organization`, "@type": "Organization", name: SITE_NAME } };
      }
      structuredData.push(data, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: seoCopy[locale].heading, item: SITE_ORIGIN + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: product.name, item: url2 }
      ] });
    }
    return { ...base, title: `${product.name} \u2013 ${titleCategory} | Interpanco`, description, canonicalPath, ogImage: images[0], ogImageAlt: product.name, noindex: !isRealProduct, structuredData };
  }
  return { ...base, title: copy2.notFound, notFound: true, noindex: true };
}
function Sheet({ ...props }) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Overlay,
    {
      "data-slot": "sheet-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  ...props
}) {
  return /* @__PURE__ */ jsxs(SheetPortal, { children: [
    /* @__PURE__ */ jsx(SheetOverlay, {}),
    /* @__PURE__ */ jsxs(
      SheetPrimitive.Content,
      {
        "data-slot": "sheet-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ jsxs(SheetPrimitive.Close, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none", children: [
            /* @__PURE__ */ jsx(XIcon, { className: "size-4" }),
            /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-4", className),
      ...props
    }
  );
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Title,
    {
      "data-slot": "sheet-title",
      className: cn("text-foreground font-semibold", className),
      ...props
    }
  );
}
function SheetDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Description,
    {
      "data-slot": "sheet-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
var DialogCompositionContext = React.createContext({
  isComposing: () => false,
  setComposing: () => {
  },
  justEndedComposing: () => false,
  markCompositionEnd: () => {
  }
});
var useDialogComposition = () => React.useContext(DialogCompositionContext);
function Dialog({
  ...props
}) {
  const composingRef = React.useRef(false);
  const justEndedRef = React.useRef(false);
  const endTimerRef = React.useRef(null);
  const contextValue = React.useMemo(
    () => ({
      isComposing: () => composingRef.current,
      setComposing: (composing) => {
        composingRef.current = composing;
      },
      justEndedComposing: () => justEndedRef.current,
      markCompositionEnd: () => {
        justEndedRef.current = true;
        if (endTimerRef.current) {
          clearTimeout(endTimerRef.current);
        }
        endTimerRef.current = setTimeout(() => {
          justEndedRef.current = false;
        }, 150);
      }
    }),
    []
  );
  return /* @__PURE__ */ jsx(DialogCompositionContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsx(SheetPrimitive.Root, { "data-slot": "dialog", ...props }) });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
DialogOverlay.displayName = "DialogOverlay";
function DialogContent({
  className,
  children,
  showCloseButton = true,
  onEscapeKeyDown,
  ...props
}) {
  const { isComposing } = useDialogComposition();
  const handleEscapeKeyDown = React.useCallback(
    (e) => {
      const isCurrentlyComposing = e.isComposing || isComposing();
      if (isCurrentlyComposing) {
        e.preventDefault();
        return;
      }
      onEscapeKeyDown?.(e);
    },
    [isComposing, onEscapeKeyDown]
  );
  return /* @__PURE__ */ jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxs(
      SheetPrimitive.Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        onEscapeKeyDown: handleEscapeKeyDown,
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs(
            SheetPrimitive.Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsx(XIcon, {}),
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    SheetPrimitive.Description,
    {
      "data-slot": "dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
var catalogCopy = {
  en: {
    title: "Electric scooters",
    home: "Home",
    shop: "Shop scooters",
    choose: "Choose your scooter",
    parts: "Find spare parts",
    wheelchairs: "Electric wheelchairs",
    contact: "Contact",
    language: "Language",
    filters: "Filters",
    search: "Search scooters",
    searchPlaceholder: "Search by model or keyword\u2026",
    category: "Category",
    all: "All categories",
    price: "Price \xB7 DH",
    min: "Minimum",
    max: "Maximum",
    sale: "On sale only",
    saved: "Saved scooters only",
    reset: "Clear filters",
    sort: "Sort scooters",
    newest: "Newest first",
    low: "Price: low to high",
    high: "Price: high to low",
    name: "Name: A\u2013Z",
    results: "scooters",
    add: "Add to cart",
    askPrice: "Ask for price",
    save: "Save scooter",
    unsave: "Remove saved scooter",
    noResults: "No scooters match your filters.",
    tryAgain: "Try a different model, category or price range.",
    cart: "Your cart",
    empty: "Your cart is empty.",
    browse: "Keep shopping",
    order: "Order this scooter",
    total: "Product total",
    quantity: "Quantity",
    remove: "Remove",
    cartNote: "Order each scooter model separately. Delivery costs and availability are confirmed by the Interpanco team.",
    cod: "Cash on Delivery",
    codNote: "Pay when your order arrives. We\u2019ll call to confirm the model and delivery before dispatch.",
    delivery: "Delivery confirmation",
    deliveryNote: "Ask our team about delivery to your city and its cost.",
    help: "Need help choosing?",
    helpNote: "Contact Interpanco to confirm the specifications of a model.",
    starter: "These model photos and prices are illustrative starter content. Confirm the real model, equipment, availability and price with Interpanco before ordering.",
    news: "Stay connected",
    newsTitle: "News from Interpanco",
    about: "Electric mobility, your way.",
    aboutBody: "Explore our scooter selection and talk to Interpanco about the right model for your everyday journeys.",
    admin: "Product management",
    safety: "Ride safely: follow the manufacturer\u2019s manual, wear a helmet and obey local traffic rules.",
    thankYou: "Thank you. Request received.",
    received: "Interpanco will contact you to confirm model availability and delivery details.",
    reference: "Order reference",
    close: "Back to scooters",
    details: "View product & colors",
    navigation: "Navigation",
    sending: "Sending request\u2026",
    saleBadge: "Sale",
    cartOpen: "Open cart",
    columns: "Product grid columns",
    filterHelp: "Search and filter the available catalog.",
    defaultColor: "Selected color",
    unit: "Unit price"
  },
  fr: {
    title: "Trottinettes \xE9lectriques",
    home: "Accueil",
    shop: "Voir les trottinettes",
    choose: "Choisir ma trottinette",
    parts: "Trouver mes pi\xE8ces",
    wheelchairs: "Fauteuils roulants \xE9lectriques",
    contact: "Contact",
    language: "Langue",
    filters: "Filtres",
    search: "Rechercher une trottinette",
    searchPlaceholder: "Rechercher un mod\xE8le ou un mot-cl\xE9\u2026",
    category: "Cat\xE9gorie",
    all: "Toutes les cat\xE9gories",
    price: "Prix \xB7 DH",
    min: "Minimum",
    max: "Maximum",
    sale: "En promotion uniquement",
    saved: "Mod\xE8les enregistr\xE9s uniquement",
    reset: "Effacer les filtres",
    sort: "Trier les trottinettes",
    newest: "Plus r\xE9centes",
    low: "Prix croissant",
    high: "Prix d\xE9croissant",
    name: "Nom : A\u2013Z",
    results: "trottinettes",
    add: "Ajouter au panier",
    askPrice: "Demander le prix",
    save: "Enregistrer ce mod\xE8le",
    unsave: "Retirer des favoris",
    noResults: "Aucun mod\xE8le ne correspond \xE0 vos filtres.",
    tryAgain: "Essayez un autre mod\xE8le, une cat\xE9gorie ou un prix.",
    cart: "Votre panier",
    empty: "Votre panier est vide.",
    browse: "Continuer les achats",
    order: "Commander ce mod\xE8le",
    total: "Total des produits",
    quantity: "Quantit\xE9",
    remove: "Retirer",
    cartNote: "Commandez chaque mod\xE8le s\xE9par\xE9ment. L\u2019\xE9quipe Interpanco confirme la disponibilit\xE9 et les frais de livraison.",
    cod: "Paiement \xE0 la livraison",
    codNote: "Payez \xE0 la r\xE9ception. Nous vous appelons pour confirmer le mod\xE8le et la livraison avant l\u2019exp\xE9dition.",
    delivery: "Confirmation de livraison",
    deliveryNote: "Contactez-nous pour la livraison dans votre ville et son co\xFBt.",
    help: "Besoin d\u2019un conseil ?",
    helpNote: "Contactez Interpanco pour confirmer les caract\xE9ristiques du mod\xE8le.",
    starter: "Ces photos et prix sont illustratifs. Confirmez le mod\xE8le r\xE9el, ses \xE9quipements, sa disponibilit\xE9 et son prix avec Interpanco avant de commander.",
    news: "Restez inform\xE9",
    newsTitle: "Les nouvelles d\u2019Interpanco",
    about: "La mobilit\xE9, \xE0 votre fa\xE7on.",
    aboutBody: "D\xE9couvrez nos trottinettes et \xE9changez avec Interpanco sur le mod\xE8le adapt\xE9 \xE0 vos trajets quotidiens.",
    admin: "Gestion des produits",
    safety: "Roulez prudemment : suivez le manuel du fabricant, portez un casque et respectez les r\xE8gles locales.",
    thankYou: "Merci. Demande re\xE7ue.",
    received: "Interpanco vous contactera pour confirmer la disponibilit\xE9 et la livraison.",
    reference: "R\xE9f\xE9rence de commande",
    close: "Retour aux trottinettes",
    details: "Voir le produit et les couleurs",
    navigation: "Navigation",
    sending: "Envoi de la demande\u2026",
    saleBadge: "Promo",
    cartOpen: "Ouvrir le panier",
    columns: "Colonnes de produits",
    filterHelp: "Recherchez et filtrez les mod\xE8les du catalogue.",
    defaultColor: "Couleur s\xE9lectionn\xE9e",
    unit: "Prix unitaire"
  },
  ar: {
    title: "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629",
    home: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
    shop: "\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    choose: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    parts: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639",
    wheelchairs: "\u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629",
    contact: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
    language: "\u0627\u0644\u0644\u063A\u0629",
    filters: "\u0627\u0644\u0641\u0644\u0627\u062A\u0631",
    search: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0633\u0643\u0648\u062A\u0631",
    searchPlaceholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0637\u0631\u0627\u0632 \u0623\u0648 \u0643\u0644\u0645\u0629\u2026",
    category: "\u0627\u0644\u0641\u0626\u0629",
    all: "\u0643\u0644 \u0627\u0644\u0641\u0626\u0627\u062A",
    price: "\u0627\u0644\u0633\u0639\u0631 \xB7 \u062F\u0631\u0647\u0645",
    min: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649",
    max: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649",
    sale: "\u0627\u0644\u062A\u062E\u0641\u064A\u0636\u0627\u062A \u0641\u0642\u0637",
    saved: "\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u0641\u0642\u0637",
    reset: "\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631",
    sort: "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    newest: "\u0627\u0644\u0623\u062D\u062F\u062B \u0623\u0648\u0644\u0627\u064B",
    low: "\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644 \u0644\u0644\u0623\u0639\u0644\u0649",
    high: "\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649 \u0644\u0644\u0623\u0642\u0644",
    name: "\u0627\u0644\u0627\u0633\u0645: \u0623\u2013\u064A",
    results: "\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    add: "\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",
    askPrice: "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u0633\u0639\u0631",
    save: "\u0627\u062D\u0641\u0638 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    unsave: "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0627\u062A",
    noResults: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0633\u0643\u0648\u062A\u0631\u0627\u062A \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0641\u0644\u0627\u062A\u0631.",
    tryAgain: "\u062C\u0631\u0651\u0628 \u0637\u0631\u0627\u0632\u0627\u064B \u0623\u0648 \u0641\u0626\u0629 \u0623\u0648 \u0646\u0637\u0627\u0642 \u0633\u0639\u0631 \u0622\u062E\u0631.",
    cart: "\u0633\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u0642",
    empty: "\u0633\u0644\u062A\u0643 \u0641\u0627\u0631\u063A\u0629.",
    browse: "\u062A\u0627\u0628\u0639 \u0627\u0644\u062A\u0633\u0648\u0642",
    order: "\u0627\u0637\u0644\u0628 \u0647\u0630\u0627 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    total: "\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
    quantity: "\u0627\u0644\u0643\u0645\u064A\u0629",
    remove: "\u0625\u0632\u0627\u0644\u0629",
    cartNote: "\u0627\u0637\u0644\u0628 \u0643\u0644 \u0637\u0631\u0627\u0632 \u0639\u0644\u0649 \u062D\u062F\u0629. \u064A\u0624\u0643\u062F \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.",
    cod: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    codNote: "\u0627\u062F\u0641\u0639 \u0639\u0646\u062F \u0648\u0635\u0648\u0644 \u0637\u0644\u0628\u0643. \u0646\u062A\u0635\u0644 \u0628\u0643 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646.",
    delivery: "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    deliveryNote: "\u0627\u0633\u0623\u0644 \u0641\u0631\u064A\u0642\u0646\u0627 \u0639\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649 \u0645\u062F\u064A\u0646\u062A\u0643 \u0648\u062A\u0643\u0644\u0641\u062A\u0647.",
    help: "\u062A\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629 \u0644\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u061F",
    helpNote: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0637\u0631\u0627\u0632.",
    starter: "\u0635\u0648\u0631 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0648\u0623\u0648\u0644\u064A\u0629. \u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u0641\u0639\u0644\u064A \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0648\u0627\u0644\u0633\u0639\u0631 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    news: "\u0627\u0628\u0642\u064E \u0639\u0644\u0649 \u062A\u0648\u0627\u0635\u0644",
    newsTitle: "\u0623\u062E\u0628\u0627\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    about: "\u062A\u0646\u0642\u0651\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0639\u0644\u0649 \u0637\u0631\u064A\u0642\u062A\u0643.",
    aboutBody: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0648\u0627\u0633\u0623\u0644 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0639\u0646 \u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0645\u0634\u0627\u0648\u064A\u0631\u0643 \u0627\u0644\u064A\u0648\u0645\u064A\u0629.",
    admin: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
    safety: "\u0642\u062F \u0628\u0623\u0645\u0627\u0646: \u0627\u062A\u0628\u0639 \u062F\u0644\u064A\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0648\u0627\u0631\u062A\u062F\u0650 \u062E\u0648\u0630\u0629 \u0648\u0627\u0644\u062A\u0632\u0645 \u0628\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0645\u062D\u0644\u064A\u0629.",
    thankYou: "\u0634\u0643\u0631\u0627\u064B. \u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0637\u0644\u0628.",
    received: "\u0633\u064A\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.",
    reference: "\u0645\u0631\u062C\u0639 \u0627\u0644\u0637\u0644\u0628",
    close: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    details: "\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646",
    navigation: "\u0627\u0644\u062A\u0646\u0642\u0651\u0644",
    sending: "\u064A\u062C\u0631\u064A \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u2026",
    saleBadge: "\u062A\u062E\u0641\u064A\u0636",
    cartOpen: "\u0627\u0641\u062A\u062D \u0627\u0644\u0633\u0644\u0629",
    columns: "\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
    filterHelp: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0648\u0627\u062E\u062A\u0631 \u0627\u0644\u0641\u0644\u0627\u062A\u0631.",
    defaultColor: "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u062E\u062A\u0627\u0631",
    unit: "\u0633\u0639\u0631 \u0627\u0644\u0648\u062D\u062F\u0629"
  }
};
function storedValue(key) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}
function Home() {
  const { products: catalog } = useManagedCatalog();
  const products = catalog.filter((product) => !isWheelchairProduct(product));
  const { locale, direction, setLocale } = useLocale();
  const copy2 = catalogCopy[locale];
  const orderCopy = productCopy[locale];
  const localizedProducts = products.map(
    (product) => localizeProduct(product, locale)
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [saleOnly, setSaleOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState("price-asc");
  const [columns, setColumns] = useState(3);
  const [showSidebar, setShowSidebar] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartLines, setCartLines] = useState([]);
  const [savedSlugs, setSavedSlugs] = useState([]);
  const [storageReady, setStorageReady] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [completed, setCompleted] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const desktopSearch = useRef2(null);
  const mobileSearch = useRef2(null);
  const announcementQuery = trpc.announcements.publicConfig.useQuery(
    void 0,
    { retry: false }
  );
  const announcement = announcementQuery.data;
  const submitCashOnDelivery = trpc.orders.submitCashOnDelivery.useMutation();
  const promo = usePromoCheckout({
    productSlug: checkoutItem?.product.slug ?? "",
    price: checkoutItem?.product.price ?? "",
    quantity: checkoutItem?.quantity ?? 1
  });
  useEffect(() => {
    setCartLines(readCartLines(storedValue("panco-scooter-cart")));
    const saved = storedValue("panco-saved-scooters");
    setSavedSlugs(Array.isArray(saved) ? Array.from(new Set(saved.filter((slug) => typeof slug === "string"))).slice(0, 500) : []);
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("panco-scooter-cart", JSON.stringify(cartLines));
    } catch {
    }
  }, [cartLines, storageReady]);
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("panco-saved-scooters", JSON.stringify(savedSlugs));
    } catch {
    }
  }, [savedSlugs, storageReady]);
  useEffect(() => {
    setAnnouncementIndex(0);
    if (!announcement || announcement.messages.length <= 1) return;
    const timer = window.setInterval(
      () => setAnnouncementIndex(
        (current) => nextAnnouncementIndex(current, announcement.messages.length)
      ),
      announcement.rotationSeconds * 1e3
    );
    return () => window.clearInterval(timer);
  }, [announcement]);
  const searchedProducts = products.map((product, index2) => ({
    ...product,
    name: localizedProducts[index2].name,
    description: `${product.name} ${product.description} ${localizedProducts[index2].description} ${localizedProducts[index2].category}`,
    category: product.category
  }));
  const filtered = filterAndSortCatalog(
    searchedProducts,
    { query, category, minPrice, maxPrice, saleOnly, savedOnly, savedSlugs },
    sort
  );
  const visibleProducts = filtered.map((product) => localizedProducts.find((item) => item.slug === product.slug)).filter(Boolean);
  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );
  const cart = cartLines.flatMap((line) => {
    const product = localizedProducts.find((item) => item.slug === line.slug);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const cartCount = cart.reduce((count, line) => count + line.quantity, 0);
  const cartHasMadPrices = cart.length > 0 && cart.every(
    (line) => /MAD/i.test(line.product.price) && numericCatalogPrice(line.product.price) !== null
  );
  const cartTotal = cartHasMadPrices ? `${cart.reduce((total, line) => total + numericCatalogPrice(line.product.price) * line.quantity, 0).toLocaleString("en-US", { maximumFractionDigits: 2 })} MAD` : null;
  const filterCount = [
    query,
    category !== "all",
    minPrice,
    maxPrice,
    saleOnly,
    savedOnly
  ].filter(Boolean).length;
  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSaleOnly(false);
    setSavedOnly(false);
  };
  const toggleSaved = (slug) => setSavedSlugs(
    (current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
  );
  const openSearch = () => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      setFilterOpen(true);
      window.setTimeout(() => mobileSearch.current?.focus(), 80);
    } else {
      setShowSidebar(true);
      window.setTimeout(() => desktopSearch.current?.focus(), 0);
    }
  };
  const openCheckout = (product, quantity) => {
    if (!isOrderablePrice(product.price)) return;
    const canonical = products.find((item) => item.slug === product.slug);
    if (!canonical) return;
    setCheckoutItem({ product: canonical, quantity });
    promo.reset();
    setCompleted(null);
    submitCashOnDelivery.reset();
    setCartOpen(false);
    setCheckoutOpen(true);
  };
  const submitCheckout = (event) => {
    event.preventDefault();
    if (!checkoutItem || submitCashOnDelivery.isPending || !promo.canSubmit || promo.isCheckingQuote) return;
    const form = new FormData(event.currentTarget);
    const fields = {
      customerName: String(form.get("customerName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? "")
    };
    if (!hasCompleteCodOrderFields(fields)) return;
    const { product, quantity } = checkoutItem;
    const color = product.colors[0];
    const payload = {
      productSlug: product.slug,
      productName: product.name,
      productPrice: product.price,
      productImageUrl: new URL(
        color?.image || product.image,
        window.location.origin
      ).toString(),
      color: color?.name || "Standard",
      quantity,
      ...promo.promoCodeForSubmit ? {
        promoCode: promo.promoCodeForSubmit,
        expectedPromoTotal: promo.quote.total
      } : {},
      ...fields
    };
    submitCashOnDelivery.mutate(payload, {
      onSuccess: (result) => {
        setCompleted({ ...payload, reference: result.orderReference, pricing: result.pricing });
        setCartLines(
          (current) => current.filter((line) => line.slug !== product.slug)
        );
      }
    });
  };
  const filterControls = (mobile = false) => /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "catalog-filter-group", children: [
      /* @__PURE__ */ jsx("h3", { children: copy2.search }),
      /* @__PURE__ */ jsxs("div", { className: "catalog-search-field", children: [
        /* @__PURE__ */ jsx(Search, { size: 17 }),
        /* @__PURE__ */ jsx(
          "input",
          {
            ref: mobile ? mobileSearch : desktopSearch,
            "aria-label": copy2.search,
            placeholder: copy2.searchPlaceholder,
            value: query,
            onChange: (event) => setQuery(event.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "catalog-filter-group", children: [
      /* @__PURE__ */ jsx("h3", { children: copy2.category }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          "aria-label": copy2.category,
          value: category,
          onChange: (event) => setCategory(event.target.value),
          children: [
            /* @__PURE__ */ jsx("option", { value: "all", children: copy2.all }),
            categories.map((value) => /* @__PURE__ */ jsx("option", { value, children: localizedProducts.find(
              (_, index2) => products[index2].category === value
            )?.category ?? value }, value))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "catalog-filter-group", children: [
      /* @__PURE__ */ jsx("h3", { children: copy2.price }),
      /* @__PURE__ */ jsxs("div", { className: "catalog-price-fields", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          copy2.min,
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              min: "0",
              inputMode: "decimal",
              "aria-label": copy2.min,
              placeholder: "0",
              value: minPrice,
              onChange: (event) => setMinPrice(event.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          copy2.max,
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              min: "0",
              inputMode: "decimal",
              "aria-label": copy2.max,
              placeholder: "\u2014",
              value: maxPrice,
              onChange: (event) => setMaxPrice(event.target.value)
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "catalog-filter-group", children: [
      /* @__PURE__ */ jsxs("label", { className: "catalog-check", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "checkbox",
            checked: saleOnly,
            onChange: (event) => setSaleOnly(event.target.checked)
          }
        ),
        copy2.sale
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "catalog-check", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "checkbox",
            checked: savedOnly,
            onChange: (event) => setSavedOnly(event.target.checked)
          }
        ),
        copy2.saved,
        " (",
        savedSlugs.length,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsx("button", { className: "catalog-reset", type: "button", onClick: resetFilters, children: copy2.reset }),
    mobile && /* @__PURE__ */ jsxs(
      "button",
      {
        className: "catalog-green-button",
        type: "button",
        onClick: () => setFilterOpen(false),
        children: [
          visibleProducts.length,
          " ",
          copy2.results,
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ jsxs("div", { className: "storefront storefront--catalog", dir: direction, children: [
    /* @__PURE__ */ jsxs("header", { className: "catalog-header", children: [
      announcement?.enabled !== false && /* @__PURE__ */ jsx(
        "div",
        {
          className: "catalog-announcement",
          "data-font": announcement?.fontStyle ?? "mono",
          style: {
            "--announcement-bg": announcement?.backgroundColor ?? "#18362a",
            "--announcement-text": announcement?.textColor ?? "#ffffff"
          },
          children: /* @__PURE__ */ jsx("span", { children: announcement?.messages?.[announcementIndex] ?? orderCopy.available }, announcementIndex)
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "catalog-nav", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "catalog-menu-trigger",
            "aria-label": copy2.navigation,
            onClick: () => setMenuOpen(true),
            children: /* @__PURE__ */ jsx(Menu, { size: 23 })
          }
        ),
        /* @__PURE__ */ jsx(Link, { className: "catalog-brand", href: "/", "aria-label": "Interpanco home", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
        /* @__PURE__ */ jsxs("nav", { className: "catalog-nav-links", "aria-label": copy2.navigation, children: [
          /* @__PURE__ */ jsx("a", { href: "#shop", children: copy2.shop }),
          /* @__PURE__ */ jsx(Link, { href: "/wheelchairs", children: copy2.wheelchairs }),
          /* @__PURE__ */ jsx(Link, { href: "/ma-trottinette", children: copy2.choose }),
          /* @__PURE__ */ jsx(Link, { href: "/trouver-mes-pieces", children: copy2.parts }),
          /* @__PURE__ */ jsx(Link, { href: "/contact", children: copy2.contact })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "catalog-nav-actions", children: [
          /* @__PURE__ */ jsx("button", { type: "button", "aria-label": copy2.search, onClick: openSearch, children: /* @__PURE__ */ jsx(Search, { size: 20 }) }),
          /* @__PURE__ */ jsxs("label", { className: "catalog-locale-select", children: [
            /* @__PURE__ */ jsx(Globe2, { size: 15 }),
            /* @__PURE__ */ jsx("span", { className: "sr-only", children: copy2.language }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                "aria-label": copy2.language,
                value: locale,
                onChange: (event) => setLocale(event.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "en", children: "EN" }),
                  /* @__PURE__ */ jsx("option", { value: "fr", children: "FR" }),
                  /* @__PURE__ */ jsx("option", { value: "ar", children: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "catalog-cart-trigger",
              "aria-label": copy2.cartOpen,
              onClick: () => setCartOpen(true),
              children: [
                /* @__PURE__ */ jsx(ShoppingCart, { size: 21 }),
                /* @__PURE__ */ jsx("span", { children: cartCount })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { id: "top", children: [
      /* @__PURE__ */ jsxs("section", { className: "catalog-heading", children: [
        /* @__PURE__ */ jsxs("nav", { "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", children: copy2.home }),
          /* @__PURE__ */ jsx("span", { children: "/" }),
          /* @__PURE__ */ jsx("span", { children: copy2.title })
        ] }),
        /* @__PURE__ */ jsx("h1", { children: copy2.title })
      ] }),
      /* @__PURE__ */ jsxs(
        "section",
        {
          className: "catalog-layout",
          id: "shop",
          "data-sidebar": showSidebar,
          children: [
            showSidebar && /* @__PURE__ */ jsxs("aside", { className: "catalog-filters", children: [
              /* @__PURE__ */ jsxs("div", { className: "catalog-filter-head", children: [
                /* @__PURE__ */ jsx("h2", { children: copy2.filters }),
                /* @__PURE__ */ jsx(SlidersHorizontal, { size: 18 })
              ] }),
              filterControls()
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "catalog-listing", id: "collections", children: [
              /* @__PURE__ */ jsxs("div", { className: "catalog-toolbar", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    className: "catalog-filter-toggle",
                    type: "button",
                    onClick: () => window.matchMedia("(max-width: 900px)").matches ? setFilterOpen(true) : setShowSidebar((value) => !value),
                    children: [
                      /* @__PURE__ */ jsx(SlidersHorizontal, { size: 18 }),
                      copy2.filters,
                      filterCount > 0 && /* @__PURE__ */ jsx("span", { children: filterCount })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs("p", { className: "catalog-result-count", "aria-live": "polite", children: [
                  visibleProducts.length,
                  " ",
                  copy2.results
                ] }),
                /* @__PURE__ */ jsx("div", { className: "catalog-view-controls", "aria-label": copy2.columns, children: [2, 3, 4].map((value) => /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-label": `${value} ${copy2.columns}`,
                    "aria-pressed": columns === value,
                    onClick: () => setColumns(value),
                    children: [
                      /* @__PURE__ */ jsx(LayoutGrid, { size: 16 }),
                      /* @__PURE__ */ jsx("small", { children: value })
                    ]
                  },
                  value
                )) }),
                /* @__PURE__ */ jsxs(
                  "select",
                  {
                    className: "catalog-sort",
                    "aria-label": copy2.sort,
                    value: sort,
                    onChange: (event) => setSort(event.target.value),
                    children: [
                      /* @__PURE__ */ jsx("option", { value: "newest", children: copy2.newest }),
                      /* @__PURE__ */ jsx("option", { value: "price-asc", children: copy2.low }),
                      /* @__PURE__ */ jsx("option", { value: "price-desc", children: copy2.high }),
                      /* @__PURE__ */ jsx("option", { value: "name", children: copy2.name })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "catalog-grid", "data-columns": columns, children: visibleProducts.map((product, index2) => /* @__PURE__ */ jsxs("article", { className: "scooter-card", children: [
                /* @__PURE__ */ jsxs("div", { className: "scooter-card__media", children: [
                  /* @__PURE__ */ jsx(Link, { href: `/products/${product.slug}`, children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: product.image,
                      alt: product.name,
                      loading: index2 < 3 ? "eager" : "lazy",
                      decoding: "async"
                    }
                  ) }),
                  (isDiscountedProduct(product) || product.tag) && /* @__PURE__ */ jsx("span", { className: "scooter-card__badge", children: isDiscountedProduct(product) ? copy2.saleBadge : product.tag }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      className: "scooter-card__save",
                      type: "button",
                      "aria-label": `${savedSlugs.includes(product.slug) ? copy2.unsave : copy2.save}: ${product.name}`,
                      "aria-pressed": savedSlugs.includes(product.slug),
                      onClick: () => toggleSaved(product.slug),
                      children: /* @__PURE__ */ jsx(
                        Heart,
                        {
                          size: 19,
                          fill: savedSlugs.includes(product.slug) ? "currentColor" : "none"
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "scooter-card__body", children: [
                  /* @__PURE__ */ jsx("p", { children: product.category }),
                  /* @__PURE__ */ jsx("h2", { children: /* @__PURE__ */ jsx(Link, { href: `/products/${product.slug}`, children: product.name }) }),
                  /* @__PURE__ */ jsx("div", { className: "scooter-card__swatches", "aria-hidden": "true", children: product.swatches.map((color, index22) => /* @__PURE__ */ jsx(
                    "span",
                    {
                      style: { backgroundColor: color }
                    },
                    `${color}-${index22}`
                  )) }),
                  /* @__PURE__ */ jsx("div", { className: "scooter-card__prices", children: /* @__PURE__ */ jsx(CatalogPrice, { price: product.price, was: product.was }) }),
                  isOrderablePrice(product.price) ? /* @__PURE__ */ jsx(
                    "button",
                    {
                      className: "scooter-card__add",
                      type: "button",
                      onClick: () => {
                        setCartLines(
                          (current) => addCartLine(current, product.slug)
                        );
                        setCartOpen(true);
                      },
                      children: copy2.add
                    }
                  ) : /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "scooter-card__add",
                      href: `/contact?product=${encodeURIComponent(product.slug)}`,
                      children: copy2.askPrice
                    }
                  )
                ] })
              ] }, product.slug)) }),
              visibleProducts.length === 0 && /* @__PURE__ */ jsxs("div", { className: "catalog-empty", children: [
                /* @__PURE__ */ jsx(Search, { size: 28 }),
                /* @__PURE__ */ jsx("h2", { children: copy2.noResults }),
                /* @__PURE__ */ jsx("p", { children: copy2.tryAgain }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    className: "catalog-reset",
                    type: "button",
                    onClick: resetFilters,
                    children: copy2.reset
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "catalog-note", children: copy2.starter })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("section", { className: "catalog-services", id: "journal", children: [
        /* @__PURE__ */ jsxs("article", { children: [
          /* @__PURE__ */ jsx(PackageCheck, { size: 27 }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { children: copy2.cod }),
            /* @__PURE__ */ jsx("p", { children: copy2.codNote })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("article", { children: [
          /* @__PURE__ */ jsx(Truck, { size: 27 }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { children: copy2.delivery }),
            /* @__PURE__ */ jsx("p", { children: copy2.deliveryNote })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Link, { href: "/contact", children: [
          /* @__PURE__ */ jsx(SlidersHorizontal, { size: 27 }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { children: copy2.help }),
            /* @__PURE__ */ jsx("p", { children: copy2.helpNote })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-5xl px-6 py-12 text-left", dir: direction, "aria-labelledby": "electric-mobility-guide", children: [
        /* @__PURE__ */ jsx("h2", { id: "electric-mobility-guide", className: "text-xl font-semibold mb-4", children: seoCopy[locale].heading }),
        /* @__PURE__ */ jsx("p", { className: "text-sm leading-7 text-neutral-600 mb-6", children: seoCopy[locale].intro }),
        /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-semibold mb-2", children: seoCopy[locale].orderHeading }),
            /* @__PURE__ */ jsx("p", { className: "text-sm leading-6 text-neutral-600", children: seoCopy[locale].orderBody })
          ] }),
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-semibold mb-2", children: seoCopy[locale].bikeHeading }),
            /* @__PURE__ */ jsx("p", { className: "text-sm leading-6 text-neutral-600", children: seoCopy[locale].bikeBody }),
            /* @__PURE__ */ jsx(Link, { href: "/contact", className: "catalog-reset inline-block mt-3", children: copy2.contact })
          ] }),
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-semibold mb-2", children: seoCopy[locale].safetyHeading }),
            /* @__PURE__ */ jsx("p", { className: "text-sm leading-6 text-neutral-600", children: seoCopy[locale].safetyBody })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "catalog-footer", id: "story", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "catalog-brand", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
        /* @__PURE__ */ jsx("h2", { children: copy2.about }),
        /* @__PURE__ */ jsx("p", { children: copy2.aboutBody }),
        /* @__PURE__ */ jsx("p", { children: copy2.safety })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "catalog-footer-links", children: [
        /* @__PURE__ */ jsx("h2", { children: copy2.navigation }),
        /* @__PURE__ */ jsx("a", { href: "#shop", children: copy2.shop }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", children: copy2.contact }),
        /* @__PURE__ */ jsx(Link, { href: "/admin", children: copy2.admin }),
        /* @__PURE__ */ jsx(
          "button",
          {
            className: "catalog-reset",
            type: "button",
            onClick: () => setCartOpen(true),
            children: copy2.cart
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "product-footer__newsletter", children: [
        /* @__PURE__ */ jsx("p", { children: copy2.news }),
        /* @__PURE__ */ jsx("h2", { children: copy2.newsTitle }),
        /* @__PURE__ */ jsx(NewsletterSignup, { locale, compact: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "catalog-footer__base", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Interpanco"
        ] }),
        /* @__PURE__ */ jsx("span", { children: copy2.cod }),
        /* @__PURE__ */ jsxs("span", { children: [
          "MAD \xB7 ",
          locale === "ar" ? "\u0627\u0644\u0645\u063A\u0631\u0628" : "Morocco"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Sheet, { open: filterOpen, onOpenChange: setFilterOpen, children: /* @__PURE__ */ jsxs(
      SheetContent,
      {
        className: "catalog-sheet",
        side: direction === "rtl" ? "right" : "left",
        dir: direction,
        children: [
          /* @__PURE__ */ jsxs(SheetHeader, { children: [
            /* @__PURE__ */ jsx(SheetTitle, { children: copy2.filters }),
            /* @__PURE__ */ jsx(SheetDescription, { children: copy2.filterHelp })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "catalog-mobile-filters", children: filterControls(true) })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(Sheet, { open: menuOpen, onOpenChange: setMenuOpen, children: /* @__PURE__ */ jsxs(
      SheetContent,
      {
        className: "catalog-sheet",
        side: direction === "rtl" ? "right" : "left",
        dir: direction,
        children: [
          /* @__PURE__ */ jsxs(SheetHeader, { children: [
            /* @__PURE__ */ jsx(SheetTitle, { children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
            /* @__PURE__ */ jsx(SheetDescription, { children: copy2.title })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "catalog-mobile-links", children: [
            /* @__PURE__ */ jsxs("a", { href: "#shop", onClick: () => setMenuOpen(false), children: [
              copy2.shop,
              /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
            ] }),
            /* @__PURE__ */ jsxs(Link, { href: "/trouver-mes-pieces", onClick: () => setMenuOpen(false), children: [
              copy2.parts,
              /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
            ] }),
            /* @__PURE__ */ jsxs(Link, { href: "/wheelchairs", onClick: () => setMenuOpen(false), children: [
              copy2.wheelchairs,
              /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
            ] }),
            /* @__PURE__ */ jsxs(Link, { href: "/ma-trottinette", onClick: () => setMenuOpen(false), children: [
              copy2.choose,
              /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
            ] }),
            /* @__PURE__ */ jsxs(Link, { href: "/contact", children: [
              copy2.contact,
              /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setMenuOpen(false);
                  openSearch();
                },
                children: [
                  copy2.search,
                  /* @__PURE__ */ jsx(Search, { size: 18 })
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(Sheet, { open: cartOpen, onOpenChange: setCartOpen, children: /* @__PURE__ */ jsxs(
      SheetContent,
      {
        className: "catalog-sheet",
        side: direction === "rtl" ? "left" : "right",
        dir: direction,
        children: [
          /* @__PURE__ */ jsxs(SheetHeader, { children: [
            /* @__PURE__ */ jsxs(SheetTitle, { children: [
              copy2.cart,
              " (",
              cartCount,
              ")"
            ] }),
            /* @__PURE__ */ jsx(SheetDescription, { children: copy2.cartNote })
          ] }),
          cart.length ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("div", { className: "catalog-cart-items", children: cart.map(({ product, quantity }) => /* @__PURE__ */ jsxs("article", { className: "catalog-cart-item", children: [
              /* @__PURE__ */ jsx(Link, { href: `/products/${product.slug}`, children: /* @__PURE__ */ jsx("img", { src: product.image, alt: product.name }) }),
              /* @__PURE__ */ jsxs("div", { className: "catalog-cart-item__content", children: [
                /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { href: `/products/${product.slug}`, children: product.name }) }),
                /* @__PURE__ */ jsx("p", { children: product.price }),
                /* @__PURE__ */ jsxs("div", { className: "catalog-quantity", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `${copy2.remove}: ${product.name}`,
                      onClick: () => setCartLines(
                        (current) => setCartLineQuantity(
                          current,
                          product.slug,
                          quantity - 1
                        )
                      ),
                      children: /* @__PURE__ */ jsx(Minus, { size: 15 })
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { "aria-label": copy2.quantity, children: quantity }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      disabled: quantity >= 9,
                      "aria-label": `${copy2.quantity} +: ${product.name}`,
                      onClick: () => setCartLines(
                        (current) => setCartLineQuantity(
                          current,
                          product.slug,
                          quantity + 1
                        )
                      ),
                      children: /* @__PURE__ */ jsx(Plus, { size: 15 })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `${copy2.remove} ${product.name}`,
                      onClick: () => setCartLines(
                        (current) => setCartLineQuantity(current, product.slug, 0)
                      ),
                      children: /* @__PURE__ */ jsx(Trash2, { size: 15 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("strong", { children: isOrderablePrice(product.price) ? formatOrderTotal(product.price, quantity) : copy2.askPrice }),
                isOrderablePrice(product.price) ? /* @__PURE__ */ jsxs(
                  "button",
                  {
                    className: "catalog-green-button",
                    type: "button",
                    onClick: () => openCheckout(product, quantity),
                    children: [
                      copy2.order,
                      /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
                    ]
                  }
                ) : /* @__PURE__ */ jsxs(
                  Link,
                  {
                    className: "catalog-green-button",
                    href: `/contact?product=${encodeURIComponent(product.slug)}`,
                    children: [
                      copy2.askPrice,
                      /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
                    ]
                  }
                )
              ] })
            ] }, product.slug)) }),
            /* @__PURE__ */ jsxs("div", { className: "catalog-cart-summary", children: [
              cartTotal && /* @__PURE__ */ jsxs("p", { children: [
                /* @__PURE__ */ jsx("span", { children: copy2.total }),
                /* @__PURE__ */ jsx("strong", { children: cartTotal })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "catalog-muted", children: copy2.deliveryNote }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  className: "catalog-reset",
                  type: "button",
                  onClick: () => setCartOpen(false),
                  children: copy2.browse
                }
              )
            ] })
          ] }) : /* @__PURE__ */ jsxs("div", { className: "catalog-empty", children: [
            /* @__PURE__ */ jsx(ShoppingCart, { size: 34 }),
            /* @__PURE__ */ jsx("h2", { children: copy2.empty }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "catalog-green-button",
                onClick: () => setCartOpen(false),
                children: copy2.browse
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: checkoutOpen,
        onOpenChange: (open) => {
          if (!submitCashOnDelivery.isPending) setCheckoutOpen(open);
        },
        children: /* @__PURE__ */ jsxs(
          DialogContent,
          {
            className: "catalog-dialog",
            dir: direction,
            onInteractOutside: (event) => {
              if (submitCashOnDelivery.isPending) event.preventDefault();
            },
            children: [
              /* @__PURE__ */ jsxs(DialogHeader, { children: [
                /* @__PURE__ */ jsx(DialogTitle, { children: completed ? copy2.thankYou : copy2.cod }),
                /* @__PURE__ */ jsx(DialogDescription, { children: completed ? copy2.received : copy2.codNote })
              ] }),
              completed ? /* @__PURE__ */ jsxs("div", { className: "catalog-order-success", children: [
                /* @__PURE__ */ jsx(Check, { size: 30 }),
                /* @__PURE__ */ jsxs("p", { children: [
                  copy2.reference,
                  ": ",
                  /* @__PURE__ */ jsx("strong", { children: completed.reference })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "catalog-order-summary", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: completed.productImageUrl,
                      alt: completed.productName
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("strong", { children: completed.productName }),
                    /* @__PURE__ */ jsxs("p", { children: [
                      completed.color,
                      " \xB7 \xD7",
                      completed.quantity
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsx(
                  PricingLedger,
                  {
                    locale,
                    price: completed.productPrice,
                    quantity: completed.quantity,
                    pricing: completed.pricing
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    className: "catalog-green-button",
                    onClick: () => setCheckoutOpen(false),
                    children: copy2.close
                  }
                )
              ] }) : checkoutItem && /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsxs("div", { className: "catalog-order-summary", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: checkoutItem.product.colors[0]?.image || checkoutItem.product.image,
                      alt: checkoutItem.product.name
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("strong", { children: checkoutItem.product.name }),
                    /* @__PURE__ */ jsxs("p", { children: [
                      copy2.defaultColor,
                      ":",
                      " ",
                      localizeProduct(checkoutItem.product, locale).colors[0]?.name ?? "Standard",
                      " ",
                      "\xB7 \xD7",
                      checkoutItem.quantity
                    ] }),
                    /* @__PURE__ */ jsx(Link, { href: `/products/${checkoutItem.product.slug}`, children: copy2.details })
                  ] })
                ] }),
                /* @__PURE__ */ jsx(
                  PromoCodeField,
                  {
                    promo,
                    locale,
                    price: checkoutItem.product.price,
                    quantity: checkoutItem.quantity
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "form",
                  {
                    className: "catalog-checkout-form",
                    onSubmit: submitCheckout,
                    children: [
                      /* @__PURE__ */ jsxs("label", { children: [
                        orderCopy.fullName,
                        /* @__PURE__ */ jsx(
                          "input",
                          {
                            required: true,
                            minLength: 2,
                            maxLength: 120,
                            name: "customerName",
                            autoComplete: "name"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxs("label", { children: [
                        orderCopy.phone,
                        /* @__PURE__ */ jsx(
                          "input",
                          {
                            required: true,
                            minLength: 6,
                            maxLength: 40,
                            name: "phone",
                            type: "tel",
                            autoComplete: "tel"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxs("label", { children: [
                        orderCopy.address,
                        /* @__PURE__ */ jsx(
                          "input",
                          {
                            required: true,
                            minLength: 6,
                            maxLength: 240,
                            name: "address",
                            autoComplete: "street-address"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxs("label", { children: [
                        orderCopy.city,
                        /* @__PURE__ */ jsx(
                          "input",
                          {
                            required: true,
                            minLength: 2,
                            maxLength: 100,
                            name: "city",
                            autoComplete: "address-level2"
                          }
                        )
                      ] }),
                      submitCashOnDelivery.error && /* @__PURE__ */ jsx("p", { className: "direct-order-error", role: "alert", children: submitCashOnDelivery.error.message }),
                      /* @__PURE__ */ jsxs(
                        "button",
                        {
                          className: "catalog-green-button",
                          type: "submit",
                          disabled: submitCashOnDelivery.isPending || !promo.canSubmit || promo.isCheckingQuote,
                          children: [
                            submitCashOnDelivery.isPending ? copy2.sending : orderCopy.confirm,
                            /* @__PURE__ */ jsx(Check, { size: 17 })
                          ]
                        }
                      )
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
var detailItems = [
  {
    title: "Specification & equipment",
    text: "The photos and starter prices are illustrative. Ask Interpanco to confirm the exact model, included equipment, battery and motor details, range, load limits, and current availability before ordering."
  },
  {
    title: "Battery, riding & storage care",
    text: "Follow the manufacturer\u2019s manual for charging, use, cleaning, and storage. Use only the charger specified as compatible by the manufacturer. Wear a helmet, follow local riding rules, keep the scooter away from immersion and standing water, and store it as instructed in the manual."
  },
  {
    title: "Before your first ride",
    text: "Read the model\u2019s manual, check the scooter and its controls, and confirm the route is permitted under local rules. For questions about a model or its equipment, contact the Interpanco team before ordering."
  },
  {
    title: "Delivery & Cash on Delivery",
    text: "Cash on Delivery is available at checkout. We will confirm your name, delivery address, phone number, model availability, and order details before dispatch. Payment is collected once your order arrives."
  }
];
var arabicDetailItems = [
  {
    title: "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A",
    text: "\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\u064A\u0629 \u062A\u0648\u0636\u064A\u062D\u064A\u0629. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0642\u0629 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u0631\u0643 \u0648\u0627\u0644\u0645\u062F\u0649 \u0648\u062D\u062F\u0648\u062F \u0627\u0644\u062D\u0645\u0648\u0644\u0629 \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0627\u0644\u062D\u0627\u0644\u064A \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628."
  },
  {
    title: "\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0648\u0627\u0644\u062A\u062E\u0632\u064A\u0646",
    text: "\u0627\u062A\u0628\u0639 \u062F\u0644\u064A\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0644\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0627\u0644\u062A\u0646\u0638\u064A\u0641 \u0648\u0627\u0644\u062A\u062E\u0632\u064A\u0646. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0634\u0627\u062D\u0646 \u0627\u0644\u0630\u064A \u062A\u0624\u0643\u062F \u0627\u0644\u0634\u0631\u0643\u0629 \u062A\u0648\u0627\u0641\u0642\u0647 \u0645\u0639 \u0627\u0644\u0637\u0631\u0627\u0632 \u0641\u0642\u0637. \u0627\u0631\u062A\u062F\u0650 \u062E\u0648\u0630\u0629\u060C \u0648\u0627\u062A\u0628\u0639 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0644\u0644\u0642\u064A\u0627\u062F\u0629\u060C \u0648\u062A\u062C\u0646\u0628 \u063A\u0645\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0628\u0627\u0644\u0645\u0627\u0621 \u0623\u0648 \u062A\u0639\u0631\u064A\u0636\u0647 \u0644\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0631\u0627\u0643\u062F\u0629\u060C \u0648\u062E\u0632\u0651\u0646\u0647 \u0648\u0641\u0642\u0627\u064B \u0644\u0644\u062F\u0644\u064A\u0644."
  },
  {
    title: "\u0642\u0628\u0644 \u0623\u0648\u0644 \u0631\u062D\u0644\u0629",
    text: "\u0627\u0642\u0631\u0623 \u062F\u0644\u064A\u0644 \u0627\u0644\u0637\u0631\u0627\u0632\u060C \u0648\u0627\u0641\u062D\u0635 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0648\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u062A\u062D\u0643\u0645\u060C \u0648\u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0646 \u0645\u0633\u0627\u0631\u0643 \u0645\u0633\u0645\u0648\u062D \u0628\u0647 \u0648\u0641\u0642 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0645\u062D\u0644\u064A\u0629. \u0644\u0623\u064A \u0633\u0624\u0627\u0644 \u0639\u0646 \u0627\u0644\u0637\u0631\u0627\u0632 \u0623\u0648 \u062A\u062C\u0647\u064A\u0632\u0627\u062A\u0647\u060C \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628."
  },
  {
    title: "\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    text: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u062A\u0627\u062D \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628. \u0646\u0624\u0643\u062F \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0648\u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646\u060C \u0648\u064A\u064F\u062F\u0641\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u0639\u0646\u062F \u0648\u0635\u0648\u0644 \u0627\u0644\u0637\u0644\u0628."
  }
];
var frenchDetailItems = [
  {
    title: "Sp\xE9cifications et \xE9quipements",
    text: "Les photos et prix de d\xE9part sont illustratifs. Avant de commander, demandez \xE0 Interpanco de confirmer le mod\xE8le exact, les \xE9quipements inclus, les d\xE9tails de batterie et de moteur, l\u2019autonomie, la charge maximale et la disponibilit\xE9."
  },
  {
    title: "Batterie, conduite et rangement",
    text: "Suivez le manuel du fabricant pour la charge, l\u2019utilisation, le nettoyage et le rangement. Utilisez uniquement le chargeur d\xE9clar\xE9 compatible par le fabricant. Portez un casque, respectez les r\xE8gles locales, \xE9vitez toute immersion ou eau stagnante et rangez la trottinette conform\xE9ment au manuel."
  },
  {
    title: "Avant le premier trajet",
    text: "Lisez le manuel du mod\xE8le, v\xE9rifiez la trottinette et ses commandes, et assurez-vous que votre itin\xE9raire est autoris\xE9 par les r\xE8gles locales. Pour toute question sur un mod\xE8le ou ses \xE9quipements, contactez l\u2019\xE9quipe Interpanco avant de commander."
  },
  {
    title: "Livraison et paiement",
    text: "Le paiement \xE0 la livraison est disponible \xE0 la commande. Nous confirmons votre nom, votre adresse, votre t\xE9l\xE9phone, la disponibilit\xE9 du mod\xE8le et les d\xE9tails de commande avant l\u2019exp\xE9dition ; le paiement est collect\xE9 \xE0 l\u2019arriv\xE9e."
  }
];
var wheelchairDetailCopy = {
  en: [
    { title: "Specifications & equipment", text: "The specifications shown on this page come from the supplied J&J Mobility product card. Contact Interpanco to confirm the exact version and what is included before ordering." },
    { title: "Battery & charging", text: "Check the battery type and capacity listed for this version. Follow the manufacturer\u2019s instructions and use only a charger confirmed as compatible with the wheelchair." },
    { title: "Use & care", text: "Review the manufacturer\u2019s instructions before use. Ask Interpanco to confirm the model\u2019s operating guidance and service information for your needs." },
    { title: "Delivery & Cash on Delivery", text: "Cash on Delivery is available at checkout. Interpanco will confirm model availability, delivery to your city and delivery costs before dispatch." }
  ],
  fr: [
    { title: "Sp\xE9cifications et \xE9quipements", text: "Les caract\xE9ristiques affich\xE9es proviennent de la carte J&J Mobility fournie. Contactez Interpanco pour confirmer la version exacte et les \xE9l\xE9ments inclus avant de commander." },
    { title: "Batterie et recharge", text: "V\xE9rifiez le type et la capacit\xE9 de batterie indiqu\xE9s pour cette version. Suivez les instructions du fabricant et utilisez uniquement un chargeur d\xE9clar\xE9 compatible avec le fauteuil." },
    { title: "Utilisation et entretien", text: "Consultez les instructions du fabricant avant l\u2019utilisation. Demandez \xE0 Interpanco les conseils d\u2019utilisation et les informations d\u2019entretien adapt\xE9s \xE0 vos besoins." },
    { title: "Livraison et paiement", text: "Le paiement \xE0 la livraison est disponible \xE0 la commande. Interpanco confirme la disponibilit\xE9 du mod\xE8le, la livraison dans votre ville et les frais avant exp\xE9dition." }
  ],
  ar: [
    { title: "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A", text: "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0623\u062E\u0648\u0630\u0629 \u0645\u0646 \u0628\u0637\u0627\u0642\u0629 \u0645\u0646\u062A\u062C J&J Mobility \u0627\u0644\u0645\u0631\u0641\u0642\u0629. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0646\u0633\u062E\u0629 \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628." },
    { title: "\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0634\u062D\u0646", text: "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0646\u0648\u0639 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0633\u0639\u062A\u0647\u0627 \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u064A\u0646 \u0644\u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629. \u0627\u062A\u0628\u0639 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0648\u0627\u0633\u062A\u062E\u062F\u0645 \u0634\u0627\u062D\u0646\u0627\u064B \u0645\u0624\u0643\u062F\u0627\u064B \u0648\u0645\u062A\u0648\u0627\u0641\u0642\u0627\u064B \u0645\u0639 \u0627\u0644\u0643\u0631\u0633\u064A \u0641\u0642\u0637." },
    { title: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0627\u0644\u0639\u0646\u0627\u064A\u0629", text: "\u0631\u0627\u062C\u0639 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0642\u0628\u0644 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645. \u0627\u0633\u0623\u0644 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0639\u0646 \u0625\u0631\u0634\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A\u0643." },
    { title: "\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645", text: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u062A\u0627\u062D \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628. \u064A\u0624\u0643\u062F \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649 \u0645\u062F\u064A\u0646\u062A\u0643 \u0648\u062A\u0643\u0644\u0641\u062A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646." }
  ]
};
function ProductDetail() {
  const [, params] = useRoute("/products/:slug");
  useSearch();
  const { products } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const isArabic = locale === "ar";
  const isFrench = locale === "fr";
  const requestedProduct = products.find((item) => item.slug === params?.slug);
  const rawProduct = requestedProduct ?? products[0] ?? scooterProducts[0];
  const isWheelchair = isWheelchairProduct(rawProduct);
  const collectionPath = isWheelchair ? "/wheelchairs" : "/";
  const shopPath = isWheelchair ? "/wheelchairs" : "/#shop";
  const baseCopy = productCopy[locale];
  const copy2 = isWheelchair ? {
    ...baseCopy,
    back: isArabic ? "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629" : isFrench ? "Retour aux fauteuils roulants" : "Back to wheelchairs",
    object: isArabic ? "\u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0646 J&J Mobility" : isFrench ? "Fauteuil roulant \xE9lectrique J&J Mobility" : "J&J Mobility electric wheelchair",
    noNotesBody: isArabic ? "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0643\u0631\u0633\u064A \u062D\u062A\u0649 \u0627\u0644\u0622\u0646. \u0633\u062A\u0638\u0647\u0631 \u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647\u0627." : isFrench ? "Ce fauteuil ne compte pas encore d\u2019avis publi\xE9s. Les retours authentiques appara\xEEtront ici lorsqu\u2019ils seront disponibles." : "This wheelchair has no published reviews yet. Genuine customer feedback will appear here when available.",
    related: isArabic ? "\u0642\u062F \u064A\u0646\u0627\u0633\u0628\u0643 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A." : isFrench ? "Ces mod\xE8les pourraient vous convenir." : "Explore other wheelchair models.",
    viewEdit: isArabic ? "\u0639\u0631\u0636 \u0643\u0644 \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629" : isFrench ? "Voir tous les fauteuils roulants" : "View all wheelchairs",
    ask: isArabic ? "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0647\u0630\u0627 \u0627\u0644\u0643\u0631\u0633\u064A" : isFrench ? "Poser une question sur ce fauteuil" : "Ask about this wheelchair"
  } : baseCopy;
  const product = localizeProduct(rawProduct, locale);
  const priceIsConfirmed = isOrderablePrice(rawProduct.price);
  const localizedProducts = products.map((item) => localizeProduct(item, locale));
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [directOrderOpen, setDirectOrderOpen] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(
    () => {
      return null;
    }
  );
  const [openDetail, setOpenDetail] = useState(0);
  const promo = usePromoCheckout({
    productSlug: rawProduct.slug,
    price: rawProduct.price,
    quantity
  });
  const submitCashOnDelivery = trpc.orders.submitCashOnDelivery.useMutation({
    onSuccess: (result, variables) => {
      setRequestSent(true);
      setCompletedOrder({
        ...variables,
        orderReference: result.orderReference,
        pricing: result.pricing
      });
    }
  });
  useEffect(() => {
    setSelectedImage(product.gallery[0]);
    setSelectedColor(product.colors[0]);
  }, [
    locale,
    rawProduct.slug,
    product.gallery[0],
    product.colors[0]?.image,
    product.colors[0]?.name
  ]);
  useEffect(() => {
    setQuantity(1);
    promo.reset();
    setCompletedOrder(null);
    setRequestSent(false);
    submitCashOnDelivery.reset();
  }, [rawProduct.slug]);
  const selectColor = (color) => {
    setSelectedColor(color);
    setSelectedImage(color.image);
  };
  const closeCompletedOrder = () => {
    setCompletedOrder(null);
    setRequestSent(false);
    setDirectOrderOpen(false);
  };
  const successCopy = isArabic ? {
    reference: "\u0645\u0631\u062C\u0639 \u0627\u0644\u0637\u0644\u0628",
    thanks: "\u0634\u0643\u0631\u064B\u0627\u060C",
    received: isWheelchair ? "\u0648\u0635\u0644 \u0637\u0644\u0628 \u0627\u0644\u0643\u0631\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643 \u0625\u0644\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648. \u0633\u064A\u062A\u0648\u0627\u0635\u0644 \u0641\u0631\u064A\u0642\u0646\u0627 \u0645\u0639\u0643 \u0644\u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644." : "\u0648\u0635\u0644 \u0637\u0644\u0628 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0625\u0644\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648. \u0633\u064A\u062A\u0648\u0627\u0635\u0644 \u0641\u0631\u064A\u0642\u0646\u0627 \u0645\u0639\u0643 \u0644\u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0641\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.",
    status: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628",
    new: "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0637\u0644\u0628",
    confirm: "\u062A\u0623\u0643\u064A\u062F \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    courier: "\u062A\u0633\u0644\u064A\u0645 \u0625\u0644\u0649 \u0627\u0644\u0645\u0646\u062F\u0648\u0628",
    summary: "\u0645\u0644\u062E\u0635 \u0627\u0644\u0637\u0644\u0628",
    shipping: "\u0648\u062C\u0647\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    contact: "\u0642\u0646\u0627\u0629 \u0627\u0644\u062A\u0648\u0627\u0635\u0644",
    return: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0646\u062A\u062C"
  } : isFrench ? {
    reference: "R\xE9f\xE9rence de commande",
    thanks: "Merci,",
    received: isWheelchair ? "Votre demande pour le fauteuil roulant est arriv\xE9e chez Interpanco. Notre \xE9quipe vous contactera pour confirmer le mod\xE8le et la livraison." : "Votre demande pour la trottinette est arriv\xE9e chez Interpanco. Notre \xE9quipe vous contactera pour confirmer le mod\xE8le et la livraison.",
    status: "Statut de la demande",
    new: "Demande re\xE7ue",
    confirm: "Confirmation Interpanco",
    courier: "Remise au transporteur",
    summary: "R\xE9capitulatif",
    shipping: "Destination",
    contact: "Contact",
    return: "Retour au produit"
  } : {
    reference: "Order reference",
    thanks: "Thank you,",
    received: isWheelchair ? "Your wheelchair request has reached Interpanco. Our team will contact you to confirm model availability and delivery details." : "Your scooter request has reached Interpanco. Our team will contact you to confirm model availability and delivery details.",
    status: "Order status",
    new: "Request received",
    confirm: "Interpanco confirmation",
    courier: "Courier hand-off",
    summary: "Order summary",
    shipping: "Shipping destination",
    contact: "Contact channel",
    return: "Return to product"
  };
  if (!requestedProduct) {
    return /* @__PURE__ */ jsxs("div", { className: "product-page", dir: direction, children: [
      /* @__PURE__ */ jsxs("div", { className: "product-page__bar", children: [
        /* @__PURE__ */ jsxs(Link, { href: "/", className: "product-page__back", children: [
          /* @__PURE__ */ jsx(ArrowLeft, { size: 14 }),
          " ",
          copy2.back
        ] }),
        /* @__PURE__ */ jsx("span", { children: copy2.ledger })
      ] }),
      /* @__PURE__ */ jsx("main", { className: "panco-order-success", children: /* @__PURE__ */ jsxs("section", { className: "panco-order-success__main", children: [
        /* @__PURE__ */ jsx("h1", { children: isArabic ? "\u0627\u0644\u0637\u0631\u0627\u0632 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D" : isFrench ? "Mod\xE8le introuvable" : "Model not found" }),
        /* @__PURE__ */ jsx("p", { className: "panco-order-success__intro", children: isArabic ? "\u0644\u0645 \u0646\u062A\u0645\u0643\u0646 \u0645\u0646 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0637\u0631\u0627\u0632. \u0639\u064F\u062F \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0644\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629." : isFrench ? "Nous n\u2019avons pas trouv\xE9 ce mod\xE8le. Revenez \xE0 la gamme pour consulter les produits disponibles." : "We couldn\u2019t find this model. Return to the scooter range to view available products." }),
        /* @__PURE__ */ jsxs(Link, { href: "/#shop", children: [
          copy2.viewEdit,
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }) })
    ] });
  }
  if (completedOrder) {
    return /* @__PURE__ */ jsxs("div", { className: "product-page product-page--complete", dir: direction, children: [
      /* @__PURE__ */ jsxs("div", { className: "product-page__bar", children: [
        /* @__PURE__ */ jsxs(Link, { href: collectionPath, className: "product-page__back", children: [
          /* @__PURE__ */ jsx(ArrowLeft, { size: 14 }),
          " ",
          copy2.back
        ] }),
        /* @__PURE__ */ jsx("span", { children: priceIsConfirmed ? copy2.available : copy2.priceConfirm }),
        /* @__PURE__ */ jsx("span", { children: copy2.ledger })
      ] }),
      /* @__PURE__ */ jsxs("header", { className: "product-page__nav", children: [
        /* @__PURE__ */ jsx(Link, { href: collectionPath, className: "product-page__brand", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Link, { href: shopPath, children: isArabic ? "\u0627\u0644\u0645\u062A\u062C\u0631" : isFrench ? "Boutique" : "Shop" }),
          /* @__PURE__ */ jsx(Link, { href: "/#story", children: isArabic ? "\u0639\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : isFrench ? "\xC0 propos d\u2019Interpanco" : "About Interpanco" }),
          /* @__PURE__ */ jsx(Link, { href: "/contact", children: isArabic ? "\u062A\u0648\u0627\u0635\u0644" : isFrench ? "Contact" : "Contact" }),
          /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setBagOpen(true), children: /* @__PURE__ */ jsx(ShoppingBag, { size: 19 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("main", { className: "panco-order-success", children: [
        /* @__PURE__ */ jsxs("section", { className: "panco-order-success__main", children: [
          /* @__PURE__ */ jsxs("div", { className: "panco-order-success__reference", children: [
            /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Check, { size: 18 }) }),
            /* @__PURE__ */ jsxs("p", { children: [
              successCopy.reference,
              " #",
              completedOrder.orderReference
            ] })
          ] }),
          /* @__PURE__ */ jsxs("h1", { children: [
            successCopy.thanks,
            " ",
            /* @__PURE__ */ jsxs("em", { children: [
              completedOrder.customerName,
              "."
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "panco-order-success__intro", children: successCopy.received }),
          /* @__PURE__ */ jsxs("div", { className: "panco-order-status", children: [
            /* @__PURE__ */ jsx("p", { children: successCopy.status }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("span", { className: "is-current", children: [
                /* @__PURE__ */ jsx("b", { children: "1" }),
                successCopy.new
              ] }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: "2" }),
                successCopy.confirm
              ] }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: "3" }),
                successCopy.courier
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panco-order-success__details", children: [
            /* @__PURE__ */ jsxs("article", { children: [
              /* @__PURE__ */ jsx("p", { children: successCopy.shipping }),
              /* @__PURE__ */ jsxs("b", { children: [
                completedOrder.address,
                /* @__PURE__ */ jsx("br", {}),
                completedOrder.city
              ] })
            ] }),
            /* @__PURE__ */ jsxs("article", { children: [
              /* @__PURE__ */ jsx("p", { children: successCopy.contact }),
              /* @__PURE__ */ jsxs("b", { children: [
                completedOrder.customerName,
                /* @__PURE__ */ jsx("br", {}),
                completedOrder.phone
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "button", onClick: closeCompletedOrder, children: [
            successCopy.return,
            " ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("aside", { className: "panco-order-summary", children: [
          /* @__PURE__ */ jsx("h2", { children: successCopy.summary }),
          /* @__PURE__ */ jsxs("div", { className: "panco-order-summary__item", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: completedOrder.productImageUrl,
                alt: completedOrder.productName
              }
            ),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("b", { children: completedOrder.productName }),
              /* @__PURE__ */ jsxs("span", { children: [
                completedOrder.color,
                " \xB7 \xD7",
                completedOrder.quantity
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            PricingLedger,
            {
              locale,
              price: completedOrder.productPrice,
              quantity: completedOrder.quantity,
              pricing: completedOrder.pricing
            }
          )
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "product-page", dir: direction, children: [
    /* @__PURE__ */ jsxs("div", { className: "product-page__bar", children: [
      /* @__PURE__ */ jsxs(Link, { href: collectionPath, className: "product-page__back", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 14 }),
        " ",
        copy2.back
      ] }),
      /* @__PURE__ */ jsx("span", { children: priceIsConfirmed ? copy2.available : copy2.priceConfirm }),
      /* @__PURE__ */ jsx("span", { children: copy2.ledger })
    ] }),
    /* @__PURE__ */ jsxs("header", { className: "product-page__nav", children: [
      /* @__PURE__ */ jsx(Link, { href: collectionPath, className: "product-page__brand", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Link, { href: shopPath, children: isArabic ? "\u0627\u0644\u0645\u062A\u062C\u0631" : isFrench ? "Boutique" : "Shop" }),
        /* @__PURE__ */ jsx(Link, { href: "/#story", children: isArabic ? "\u0639\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : isFrench ? "\xC0 propos d\u2019Interpanco" : "About Interpanco" }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", children: isArabic ? "\u062A\u0648\u0627\u0635\u0644" : isFrench ? "Contact" : "Contact" }),
        priceIsConfirmed ? /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setBagOpen(true), children: [
          /* @__PURE__ */ jsx(ShoppingBag, { size: 19 }),
          " ",
          bagOpen ? "" : quantity
        ] }) : /* @__PURE__ */ jsx(Link, { href: `/contact?product=${encodeURIComponent(product.slug)}`, children: copy2.priceConfirm })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mobile-product-ledger", children: [
      /* @__PURE__ */ jsxs("div", { className: "mobile-product-ledger__row", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          product.category,
          " / ",
          isArabic ? "\u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : "Interpanco"
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          isArabic ? "\u0627\u0644\u0645\u0646\u062A\u062C \u0631\u0642\u0645" : isFrench ? "Produit n\xB0" : "Product no.",
          " ",
          String(
            Math.max(
              0,
              products.findIndex((item) => item.slug === product.slug)
            ) + 1
          ).padStart(2, "0")
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { children: product.name }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(CatalogPrice, { price: product.price, was: product.was, currentAs: "b" }),
          /* @__PURE__ */ jsx("small", { children: priceIsConfirmed ? copy2.available : copy2.priceConfirm })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { className: "product-detail", children: [
      /* @__PURE__ */ jsxs("section", { className: "product-detail__gallery", children: [
        /* @__PURE__ */ jsx("div", { className: "gallery-thumbs", "aria-label": "Product image selection", children: product.gallery.map((image, index2) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: selectedImage === image ? "is-active" : "",
            onClick: () => setSelectedImage(image),
            children: /* @__PURE__ */ jsx("img", { src: image, alt: `${product.name} view ${index2 + 1}` })
          },
          `${image}-${index2}`
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "gallery-stage", children: [
          /* @__PURE__ */ jsx("img", { src: selectedImage, alt: product.name }),
          /* @__PURE__ */ jsxs("span", { children: [
            String(product.gallery.indexOf(selectedImage) + 1).padStart(
              2,
              "0"
            ),
            " ",
            "/ ",
            String(product.gallery.length).padStart(2, "0")
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "product-detail__purchase", children: [
        /* @__PURE__ */ jsxs("nav", { className: "breadcrumb", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", children: isArabic ? "\u0627\u0644\u0645\u062A\u062C\u0631" : isFrench ? "Boutique" : "Store" }),
          /* @__PURE__ */ jsx("span", { children: "/" }),
          /* @__PURE__ */ jsx(Link, { href: "/#collections", children: product.category }),
          /* @__PURE__ */ jsx("span", { children: "/" }),
          /* @__PURE__ */ jsx("b", { children: product.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "product-detail__title", children: [
          /* @__PURE__ */ jsx("p", { className: "detail-kicker", children: copy2.object }),
          /* @__PURE__ */ jsx("h1", { children: product.name }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => document.getElementById("product-details")?.scrollIntoView({ behavior: "smooth" }),
              children: [
                copy2.details,
                " ",
                /* @__PURE__ */ jsx(ChevronDown, { size: 15 })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "product-detail__price", children: [
          /* @__PURE__ */ jsx(CatalogPrice, { price: product.price, was: product.was }),
          /* @__PURE__ */ jsx("span", { children: priceIsConfirmed ? copy2.taxes : copy2.priceConfirmNote })
        ] }),
        priceIsConfirmed && /* @__PURE__ */ jsxs("div", { className: "product-detail__availability", children: [
          /* @__PURE__ */ jsx("span", {}),
          /* @__PURE__ */ jsx("p", { children: copy2.dispatch }),
          /* @__PURE__ */ jsx("small", { children: copy2.run })
        ] }),
        priceIsConfirmed && /* @__PURE__ */ jsxs("fieldset", { className: "variant-field", children: [
          /* @__PURE__ */ jsxs("legend", { children: [
            copy2.color,
            " / ",
            /* @__PURE__ */ jsx("b", { children: selectedColor.name })
          ] }),
          /* @__PURE__ */ jsx("div", { children: product.colors.map((color) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              "aria-label": `${copy2.color} ${color.name}`,
              className: selectedColor.name === color.name ? "is-selected" : "",
              onClick: () => selectColor(color),
              children: [
                /* @__PURE__ */ jsx("img", { src: color.image, alt: "" }),
                /* @__PURE__ */ jsx("em", { children: color.name }),
                /* @__PURE__ */ jsx(Check, { size: 12 })
              ]
            },
            color.name
          )) })
        ] }),
        priceIsConfirmed && /* @__PURE__ */ jsxs("div", { className: "purchase-controls", children: [
          /* @__PURE__ */ jsxs("div", { className: "detail-quantity", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setQuantity((value) => Math.max(1, value - 1)),
                children: /* @__PURE__ */ jsx(Minus, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsx("span", { children: quantity }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setQuantity((value) => value + 1),
                children: /* @__PURE__ */ jsx(Plus, { size: 14 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "detail-add",
              onClick: () => setBagOpen(true),
              children: [
                copy2.add,
                " ",
                /* @__PURE__ */ jsx(Plus, { size: 15 })
              ]
            }
          )
        ] }),
        priceIsConfirmed && !directOrderOpen && /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "detail-fast-order",
            onClick: () => {
              setDirectOrderOpen(true);
              setRequestSent(false);
            },
            children: [
              /* @__PURE__ */ jsx(Truck, { size: 17 }),
              " ",
              copy2.order,
              " ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
            ]
          }
        ),
        priceIsConfirmed && directOrderOpen && /* @__PURE__ */ jsx("section", { className: "inline-order-card", children: /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: (event) => {
              event.preventDefault();
              if (submitCashOnDelivery.isPending || !promo.canSubmit || promo.isCheckingQuote) return;
              const form = new FormData(event.currentTarget);
              const fields = {
                customerName: String(form.get("customerName") ?? ""),
                phone: String(form.get("phone") ?? ""),
                address: String(form.get("address") ?? ""),
                city: String(form.get("city") ?? "")
              };
              if (!hasCompleteCodOrderFields(fields)) return;
              submitCashOnDelivery.mutate({
                productSlug: product.slug,
                productName: rawProduct.name,
                productPrice: rawProduct.price,
                productImageUrl: new URL(
                  selectedColor.image,
                  window.location.origin
                ).toString(),
                color: selectedColor.name,
                quantity,
                ...promo.promoCodeForSubmit ? {
                  promoCode: promo.promoCodeForSubmit,
                  expectedPromoTotal: promo.quote.total
                } : {},
                ...fields
              });
            },
            children: [
              /* @__PURE__ */ jsxs("p", { className: "inline-order-card__heading", children: [
                /* @__PURE__ */ jsx(ClipboardCheck, { size: 15 }),
                /* @__PURE__ */ jsx("span", { children: copy2.easyOrder })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "direct-order-fields", children: [
                /* @__PURE__ */ jsxs("label", { children: [
                  copy2.fullName,
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      required: true,
                      name: "customerName",
                      placeholder: isArabic ? "\u0627\u0644\u0627\u0633\u0645 \u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0637\u0644\u0628" : isFrench ? "Nom du destinataire" : "Enter your full name"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  copy2.phone,
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      required: true,
                      name: "phone",
                      type: "tel",
                      placeholder: isArabic ? "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" : isFrench ? "Num\xE9ro de t\xE9l\xE9phone" : "Phone number"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("label", { className: "full-row", children: [
                  copy2.address,
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      required: true,
                      name: "address",
                      placeholder: isArabic ? "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0633\u0644\u064A\u0645" : isFrench ? "Adresse de livraison" : "Shipping address"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("label", { className: "full-row", children: [
                  copy2.city,
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      required: true,
                      name: "city",
                      placeholder: isArabic ? "\u0627\u0644\u0645\u062F\u064A\u0646\u0629" : isFrench ? "Ville" : "City"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsx(
                PromoCodeField,
                {
                  promo,
                  locale,
                  price: rawProduct.price,
                  quantity
                }
              ),
              submitCashOnDelivery.error && /* @__PURE__ */ jsx("p", { className: "direct-order-error", role: "alert", children: submitCashOnDelivery.error.message }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  className: "direct-order-submit",
                  type: "submit",
                  disabled: submitCashOnDelivery.isPending || !promo.canSubmit || promo.isCheckingQuote,
                  children: [
                    submitCashOnDelivery.isPending ? isArabic ? "\u064A\u062C\u0631\u064A \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u2026" : isFrench ? "Envoi de la demande\u2026" : "Sending request\u2026" : copy2.confirm,
                    " ",
                    /* @__PURE__ */ jsx(Check, { size: 15 })
                  ]
                }
              )
            ]
          }
        ) }),
        priceIsConfirmed ? /* @__PURE__ */ jsxs("div", { className: "cod-card", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(PackageCheck, { size: 20 }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("b", { children: copy2.cashTitle }),
              /* @__PURE__ */ jsx("small", { children: copy2.deliveryNote })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { children: copy2.cashBody })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              className: "detail-fast-order",
              href: `/contact?product=${encodeURIComponent(product.slug)}`,
              children: [
                copy2.priceContact,
                " ",
                /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "cod-card", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(PackageCheck, { size: 20 }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: copy2.priceConfirm }),
                /* @__PURE__ */ jsx("small", { children: copy2.priceConfirmNote })
              ] })
            ] }),
            /* @__PURE__ */ jsx("p", { children: copy2.priceConfirmNote })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "product-description", children: product.description }),
        /* @__PURE__ */ jsx("ul", { className: "product-highlights", children: product.highlights.map((item) => /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(Check, { size: 14 }),
          " ",
          item
        ] }, item)) }),
        !isWheelchair && !/accessor|accessoire|ملحق/i.test(product.category) && !/preview\s+model|illustrative/i.test(product.tag ?? "") && /* @__PURE__ */ jsxs(Link, { className: "parts-product-cta", href: `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`, children: [
          /* @__PURE__ */ jsx(Wrench, { size: 17 }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("b", { children: isArabic ? "\u0627\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631" : isFrench ? "Trouver mes pi\xE8ces" : "Find spare parts" }),
            /* @__PURE__ */ jsx("small", { children: isArabic ? "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0627\u0644\u062A\u0648\u0641\u0631" : isFrench ? "V\xE9rifiez la compatibilit\xE9 et la disponibilit\xE9" : "Check compatibility and availability" })
          ] }),
          /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
        ] }),
        /* @__PURE__ */ jsx("div", { id: "product-details", className: "detail-accordions", children: (isWheelchair ? wheelchairDetailCopy[locale] : isArabic ? arabicDetailItems : isFrench ? frenchDetailItems : detailItems).map((item, index2) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: openDetail === index2 ? "detail-accordion detail-accordion--open" : "detail-accordion",
            children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setOpenDetail(openDetail === index2 ? null : index2),
                  children: [
                    /* @__PURE__ */ jsx("span", { children: String(index2 + 1).padStart(2, "0") }),
                    item.title,
                    /* @__PURE__ */ jsx(ChevronDown, { size: 16 })
                  ]
                }
              ),
              openDetail === index2 && /* @__PURE__ */ jsx("p", { children: item.text })
            ]
          },
          item.title
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "product-reviews", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "detail-kicker", children: copy2.customerNotes }),
        /* @__PURE__ */ jsx("h2", { children: copy2.noNotes.split("\n").map(
          (line, index2) => index2 === 1 ? /* @__PURE__ */ jsx("em", { children: line }, line) : /* @__PURE__ */ jsxs("span", { children: [
            line,
            /* @__PURE__ */ jsx("br", {})
          ] }, line)
        ) }),
        /* @__PURE__ */ jsx("p", { children: copy2.noNotesBody })
      ] }),
      /* @__PURE__ */ jsxs(Link, { href: "/contact", className: "review-contact", children: [
        copy2.ask,
        " ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "related-section", children: [
      /* @__PURE__ */ jsxs("div", { className: "related-section__head", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "detail-kicker", children: isArabic ? "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0623\u062E\u0631\u0649" : isFrench ? "Autres trottinettes" : "More scooters" }),
          /* @__PURE__ */ jsx("h2", { children: copy2.related.split("\n").map(
            (line, index2) => index2 === 1 ? /* @__PURE__ */ jsx("em", { children: line }, line) : /* @__PURE__ */ jsxs("span", { children: [
              line,
              /* @__PURE__ */ jsx("br", {})
            ] }, line)
          ) })
        ] }),
        /* @__PURE__ */ jsxs(Link, { href: shopPath, children: [
          copy2.viewEdit,
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "related-grid", children: localizedProducts.filter((item) => item.slug !== product.slug && isWheelchairProduct(item) === isWheelchair).slice(0, 3).map((item) => /* @__PURE__ */ jsxs(
        Link,
        {
          href: `/products/${item.slug}`,
          className: "related-card",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("img", { src: item.image, alt: item.name }),
              /* @__PURE__ */ jsxs("span", { children: [
                isWheelchair ? isArabic ? "\u0639\u0631\u0636 \u0627\u0644\u0643\u0631\u0633\u064A" : isFrench ? "Voir le fauteuil roulant" : "View wheelchair" : isArabic ? "\u0639\u0631\u0636 \u0627\u0644\u0633\u0643\u0648\u062A\u0631" : isFrench ? "Voir la trottinette" : "View scooter",
                " ",
                /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
              ] })
            ] }),
            /* @__PURE__ */ jsx("p", { children: item.category }),
            /* @__PURE__ */ jsx("h3", { children: item.name }),
            /* @__PURE__ */ jsx("span", { className: "related-card__price", children: /* @__PURE__ */ jsx(
              CatalogPrice,
              {
                price: item.price,
                was: item.was,
                currentAs: "b"
              }
            ) })
          ]
        },
        item.slug
      )) })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "product-footer product-footer--full", children: [
      /* @__PURE__ */ jsxs("div", { className: "product-footer__statement", children: [
        /* @__PURE__ */ jsxs(Link, { href: collectionPath, children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: "brand-monogram brand-monogram--footer",
              "aria-hidden": "true",
              children: "I"
            }
          ),
          " ",
          "Interpanco"
        ] }),
        /* @__PURE__ */ jsx("p", { children: isWheelchair ? isArabic ? "\u0643\u0631\u0627\u0633\u064A \u0645\u062A\u062D\u0631\u0643\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0646 J&J Mobility. \u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0648\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0641\u0631." : isFrench ? "Fauteuils roulants \xE9lectriques J&J Mobility. Consultez les caract\xE9ristiques affich\xE9es et contactez-nous pour confirmer la disponibilit\xE9." : "J&J Mobility electric wheelchairs. Review the listed specifications and contact us to confirm availability." : isArabic ? "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0644\u0645\u0634\u0627\u0648\u064A\u0631\u0643 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u0627\u062E\u062A\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A\u0643 \u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u062A\u0641\u0627\u0635\u064A\u0644\u0647." : isFrench ? "Des trottinettes \xE9lectriques pour vos trajets quotidiens. Choisissez votre mod\xE8le apr\xE8s avoir v\xE9rifi\xE9 ses d\xE9tails." : "Electric scooters for everyday journeys. Choose a model after reviewing its details." }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            onClick: () => setLocale(locale === "ar" ? "en" : locale === "fr" ? "en" : "ar"),
            children: [
              /* @__PURE__ */ jsx(Globe2, { size: 14 }),
              " ",
              isArabic ? "English" : isFrench ? "English" : "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "product-footer__links", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { children: isArabic ? "\u0627\u0633\u062A\u0643\u0634\u0627\u0641" : isFrench ? "Explorer" : "Explore" }),
          /* @__PURE__ */ jsx(Link, { href: shopPath, children: isWheelchair ? isArabic ? "\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629" : isFrench ? "Voir les fauteuils roulants" : "Shop wheelchairs" : isArabic ? "\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A" : isFrench ? "Voir les trottinettes" : "Shop scooters" }),
          /* @__PURE__ */ jsx(Link, { href: "/#story", children: isArabic ? "\u0639\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : isFrench ? "\xC0 propos d\u2019Interpanco" : "About Interpanco" }),
          /* @__PURE__ */ jsx(Link, { href: "/#journal", children: isArabic ? "\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0642\u064A\u0627\u062F\u0629" : isFrench ? "Notes de conduite" : "Ride notes" }),
          /* @__PURE__ */ jsx(Link, { href: "/contact", children: isArabic ? "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627" : isFrench ? "Contacter Interpanco" : "Contact Interpanco" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { children: isArabic ? "\u0645\u0639\u0644\u0648\u0645\u0627\u062A" : isFrench ? "Informations" : "Information" }),
          /* @__PURE__ */ jsx("a", { href: "#product-details", children: isArabic ? "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A" : isFrench ? "Sp\xE9cifications et \xE9quipements" : "Specifications & equipment" }),
          /* @__PURE__ */ jsx("a", { href: "#product-details", children: isArabic ? "\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0642\u064A\u0627\u062F\u0629" : isFrench ? "Batterie et conduite" : "Battery & riding care" }),
          /* @__PURE__ */ jsx("a", { href: "#product-details", children: copy2.cashTitle }),
          /* @__PURE__ */ jsx(Link, { href: "/admin", children: isArabic ? "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A" : isFrench ? "Gestion des produits" : "Product management" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "product-footer__newsletter", children: [
        /* @__PURE__ */ jsx("p", { children: isArabic ? "\u0627\u0628\u0642\u064E \u0639\u0644\u0649 \u062A\u0648\u0627\u0635\u0644" : isFrench ? "Rester en contact" : "Stay connected" }),
        /* @__PURE__ */ jsx("h2", { children: isArabic ? "\u0623\u062E\u0628\u0627\u0631 \u0645\u062A\u0641\u0631\u0642\u0629\n\u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648." : isFrench ? "Quelques nouvelles\nd\u2019Interpanco." : "Occasional notes\nfrom Interpanco." }),
        /* @__PURE__ */ jsx(NewsletterSignup, { locale, compact: true })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "product-footer__base", children: [
        /* @__PURE__ */ jsx("span", { children: "\xA9 2026 Interpanco" }),
        /* @__PURE__ */ jsx("span", { children: isArabic ? "\u062A\u0646\u0642\u0644 \u064A\u0648\u0645\u064A. \u0627\u062E\u062A\u0631 \u0628\u0639\u0646\u0627\u064A\u0629." : isFrench ? "La mobilit\xE9 au quotidien. Choisissez avec soin." : "Everyday mobility. Choose with care." })
      ] })
    ] }),
    bagOpen && /* @__PURE__ */ jsx("div", { className: "detail-bag-modal", role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "detail-bag-modal__close",
          onClick: () => setBagOpen(false),
          children: locale === "ar" ? "\u0625\u063A\u0644\u0627\u0642" : "Close"
        }
      ),
      /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Check, { size: 21 }) }),
      /* @__PURE__ */ jsx("p", { className: "detail-kicker", children: copy2.added }),
      /* @__PURE__ */ jsx("h2", { children: product.name }),
      /* @__PURE__ */ jsxs("small", { children: [
        selectedColor.name,
        " / ",
        copy2.quantity,
        " ",
        quantity
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "detail-bag-modal__summary", children: [
        /* @__PURE__ */ jsx("img", { src: selectedColor.image, alt: "" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("b", { children: product.name }),
          /* @__PURE__ */ jsx("p", { children: selectedColor.name }),
          /* @__PURE__ */ jsx("strong", { children: product.price })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: "detail-bag-modal__checkout",
          onClick: () => {
            setBagOpen(false);
            setDirectOrderOpen(true);
            setRequestSent(false);
          },
          children: [
            copy2.continueCod,
            " ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "detail-bag-modal__continue",
          onClick: () => setBagOpen(false),
          children: copy2.keepBrowsing
        }
      )
    ] }) })
  ] });
}
var MAX_PRODUCT_IMAGE_BYTES = 24e5;
var MAX_DIMENSION = 2400;
var JPEG_QUALITIES = [0.9, 0.84, 0.78, 0.72, 0.66, 0.6, 0.54];
function readAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("The image could not be read."));
    reader.onerror = () => reject(new Error("The image could not be read."));
    reader.readAsDataURL(blob);
  });
}
function loadImage(file) {
  if (typeof createImageBitmap === "function") {
    return createImageBitmap(file).then((bitmap) => ({ source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() }));
  }
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ source: image, width: image.naturalWidth, height: image.naturalHeight });
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("The image could not be decoded. Please choose a JPEG, PNG, or WebP photo."));
    };
    image.src = objectUrl;
  });
}
function canvasBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("The image could not be compressed.")), "image/jpeg", quality);
  });
}
function jpegFileName(name) {
  const withoutExtension = name.replace(/\.[^.]+$/, "") || "product-image";
  return `${withoutExtension}.jpg`;
}
async function prepareProductImage(file) {
  if (file.size <= MAX_PRODUCT_IMAGE_BYTES) {
    return {
      fileName: file.name,
      contentType: file.type,
      data: await readAsDataUrl(file),
      originalBytes: file.size,
      finalBytes: file.size,
      compressed: false
    };
  }
  const image = await loadImage(file);
  let scale = Math.min(1, MAX_DIMENSION / Math.max(image.width, image.height));
  try {
    for (let pass = 0; pass < 5; pass += 1) {
      const width = Math.max(1, Math.round(image.width * scale));
      const height = Math.max(1, Math.round(image.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Your browser cannot prepare this image.");
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(image.source, 0, 0, width, height);
      for (const quality of JPEG_QUALITIES) {
        const blob = await canvasBlob(canvas, quality);
        if (blob.size <= MAX_PRODUCT_IMAGE_BYTES) {
          return {
            fileName: jpegFileName(file.name),
            contentType: "image/jpeg",
            data: await readAsDataUrl(blob),
            originalBytes: file.size,
            finalBytes: blob.size,
            compressed: true
          };
        }
      }
      scale *= 0.82;
    }
  } finally {
    image.close?.();
  }
  throw new Error("This photo is still too large after automatic compression. Please choose a smaller image.");
}
function AdminDiscounts({
  items,
  selectedId,
  busy,
  pending,
  notice,
  error,
  onApply
}) {
  const [mode, setMode] = useState("percentage");
  const [percentage, setPercentage] = useState(10);
  const [amountDh, setAmountDh] = useState("");
  const [targetValue, setTargetValue] = useState(
    selectedId ? String(selectedId) : ""
  );
  useEffect(() => {
    if (selectedId) setTargetValue(String(selectedId));
  }, [selectedId]);
  const selected = targetValue === "all" ? items.filter((item) => item.published) : items.filter((item) => String(item.id) === targetValue);
  const amountIsValid = /^\d+$/.test(amountDh) && Number(amountDh) >= FIXED_DISCOUNT_MIN_DH && Number(amountDh) <= FIXED_DISCOUNT_MAX_DH;
  const preview = selected.map((item) => ({
    item,
    change: mode === "percentage" ? calculateCatalogDiscount(item, percentage) : amountIsValid ? calculateCatalogFixedDiscount(item, Number(amountDh)) : null
  }));
  const eligible = preview.filter((row) => row.change !== null);
  const removable = selected.filter(
    (item) => removeCatalogDiscount(item) !== null
  );
  const target = targetValue === "all" ? { scope: "all" } : selected.length === 1 ? { scope: "one", id: selected[0].id } : null;
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "admin-discounts",
      className: "admin-announcement admin-discounts",
      "aria-labelledby": "admin-discounts-title",
      children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Automatic discounts" }),
          /* @__PURE__ */ jsxs("h2", { id: "admin-discounts-title", children: [
            "Choose a discount.",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("em", { children: "We do the maths." })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Choose one scooter or all scooters, then apply 1%\u201310% or 20%\u201370% off, or enter a fixed discount from 50 to 500 DH. The original price is crossed out beside the new price on your website." })
        ] }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: (event) => {
              event.preventDefault();
              if (!target || !eligible.length) return;
              if (mode === "percentage") onApply({ target, percentage });
              else if (amountIsValid) onApply({ target, amountDh: Number(amountDh) });
            },
            children: [
              /* @__PURE__ */ jsxs("fieldset", { disabled: busy, children: [
                /* @__PURE__ */ jsx("legend", { className: "admin-eyebrow", children: "Choose a discount type" }),
                /* @__PURE__ */ jsxs("div", { className: "admin-discounts__modes", role: "radiogroup", "aria-label": "Discount type", children: [
                  /* @__PURE__ */ jsxs("label", { className: mode === "percentage" ? "is-selected" : "", children: [
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "radio",
                        name: "discountMode",
                        value: "percentage",
                        checked: mode === "percentage",
                        onChange: () => setMode("percentage")
                      }
                    ),
                    /* @__PURE__ */ jsxs("span", { children: [
                      /* @__PURE__ */ jsx(Percent, { size: 14 }),
                      " Percentage"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("label", { className: mode === "fixed" ? "is-selected" : "", children: [
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "radio",
                        name: "discountMode",
                        value: "fixed",
                        checked: mode === "fixed",
                        onChange: () => setMode("fixed")
                      }
                    ),
                    /* @__PURE__ */ jsxs("span", { children: [
                      /* @__PURE__ */ jsx(Tag, { size: 14 }),
                      " Fixed DH"
                    ] })
                  ] })
                ] }),
                mode === "percentage" ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Discount percentage" }),
                  /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: "admin-discounts__percentages",
                      role: "radiogroup",
                      "aria-label": "Discount percentage",
                      children: DISCOUNT_PERCENTAGES.map((value) => /* @__PURE__ */ jsxs(
                        "label",
                        {
                          className: percentage === value ? "is-selected" : "",
                          children: [
                            /* @__PURE__ */ jsx(
                              "input",
                              {
                                type: "radio",
                                name: "discountPercentage",
                                value,
                                checked: percentage === value,
                                onChange: () => setPercentage(value)
                              }
                            ),
                            /* @__PURE__ */ jsxs("span", { children: [
                              value,
                              "%"
                            ] })
                          ]
                        },
                        value
                      ))
                    }
                  )
                ] }) : /* @__PURE__ */ jsxs("label", { className: "admin-discounts__target", children: [
                  "Fixed discount per scooter (DH)",
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "number",
                      inputMode: "numeric",
                      min: FIXED_DISCOUNT_MIN_DH,
                      max: FIXED_DISCOUNT_MAX_DH,
                      step: "1",
                      value: amountDh,
                      onChange: (event) => setAmountDh(event.target.value),
                      placeholder: "150",
                      "aria-label": "Fixed discount amount in DH",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsx("small", { children: "Enter any whole-DH amount from 50 through 500." })
                ] }),
                /* @__PURE__ */ jsxs("label", { className: "admin-discounts__target", children: [
                  "Apply to",
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: targetValue,
                      onChange: (event) => setTargetValue(event.target.value),
                      "aria-label": "Discount target",
                      required: true,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Choose a scooter or all scooters" }),
                        /* @__PURE__ */ jsxs("option", { value: "all", children: [
                          "All published scooters (",
                          items.filter((item) => item.published).length,
                          ") \u2014 drafts excluded"
                        ] }),
                        items.map((item) => /* @__PURE__ */ jsxs("option", { value: String(item.id), children: [
                          item.name,
                          " \u2014 ",
                          item.price,
                          item.published ? "" : " (draft)"
                        ] }, item.id))
                      ]
                    }
                  )
                ] }),
                selected.length > 0 && /* @__PURE__ */ jsxs("div", { className: "admin-discounts__preview", "aria-live": "polite", children: [
                  /* @__PURE__ */ jsxs("p", { children: [
                    "Preview: ",
                    mode === "percentage" ? `${percentage}% off` : `${amountDh || "\u2014"} DH off each`,
                    " \xB7 ",
                    eligible.length,
                    " scooter",
                    eligible.length === 1 ? "" : "s"
                  ] }),
                  /* @__PURE__ */ jsx("ul", { children: preview.map(({ item, change }) => /* @__PURE__ */ jsxs("li", { children: [
                    /* @__PURE__ */ jsx("span", { children: item.name }),
                    change ? /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("del", { children: change.was }),
                      /* @__PURE__ */ jsx("strong", { children: change.price })
                    ] }) : /* @__PURE__ */ jsx("small", { children: "Skipped \u2014 price not confirmed or unsupported" })
                  ] }, item.id)) })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "admin-discounts__help", children: "Unconfirmed or too-low prices are skipped. Changing the type or amount replaces the discount from the original price; discounts do not stack. Remove discount restores the original price." }),
                /* @__PURE__ */ jsxs("div", { className: "admin-announcement__actions", children: [
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      className: "admin-primary",
                      type: "submit",
                      disabled: busy || !target || eligible.length === 0 || mode === "fixed" && !amountIsValid,
                      children: [
                        mode === "percentage" ? /* @__PURE__ */ jsx(Percent, { size: 15 }) : /* @__PURE__ */ jsx(Tag, { size: 15 }),
                        pending ? "Saving prices\u2026" : mode === "percentage" ? targetValue === "all" ? `Apply ${percentage}% to all eligible scooters` : `Apply ${percentage}% discount` : targetValue === "all" ? `Apply ${amountDh || "\u2014"} DH to all eligible scooters` : `Apply ${amountDh || "\u2014"} DH discount`
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      className: "admin-secondary",
                      type: "button",
                      disabled: busy || !target || removable.length === 0,
                      onClick: () => {
                        if (target) onApply({ target, percentage: 0 });
                      },
                      children: [
                        /* @__PURE__ */ jsx(RotateCcw, { size: 15 }),
                        " Remove discount"
                      ]
                    }
                  )
                ] })
              ] }),
              notice && /* @__PURE__ */ jsx("p", { className: "admin-notice", role: "status", children: notice }),
              error && /* @__PURE__ */ jsx("p", { className: "admin-error", role: "alert", children: error })
            ]
          }
        )
      ]
    }
  );
}
var EMPTY_FORM = {
  code: "",
  amountDh: "",
  scope: "all",
  productIds: []
};
var normalizeCode = (value) => value.toUpperCase();
var validCode = (value) => /^[A-Z0-9_-]{2,40}$/.test(value);
var formatDh = (amount) => `${amount.toLocaleString("fr-MA")} DH`;
var formatDate = (timestamp2) => new Date(timestamp2).toLocaleDateString(void 0, {
  year: "numeric",
  month: "short",
  day: "numeric"
});
function AdminPromoCodes({ items }) {
  const utils = trpc.useUtils();
  const query = trpc.promoCodes.list.useQuery(void 0, {
    retry: false
  });
  const createPromo = trpc.promoCodes.create.useMutation({
    onSuccess: async () => {
      await utils.promoCodes.list.invalidate();
      setNotice("Promo code created and active.");
      clearForm();
    }
  });
  const updatePromo = trpc.promoCodes.update.useMutation({
    onSuccess: async () => {
      await utils.promoCodes.list.invalidate();
      setNotice("Promo code changes saved.");
      clearForm();
    }
  });
  const [editing, setEditing] = useState(null);
  const [code, setCode] = useState(EMPTY_FORM.code);
  const [amountDh, setAmountDh] = useState(EMPTY_FORM.amountDh);
  const [scope, setScope] = useState(EMPTY_FORM.scope);
  const [productIds, setProductIds] = useState(EMPTY_FORM.productIds);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  function clearForm() {
    setEditing(null);
    setCode(EMPTY_FORM.code);
    setAmountDh(EMPTY_FORM.amountDh);
    setScope(EMPTY_FORM.scope);
    setProductIds(EMPTY_FORM.productIds);
    setSearch("");
  }
  const publishedItems = useMemo2(() => items.filter((item) => item.published), [items]);
  const filteredItems = useMemo2(() => {
    const term = search.trim().toLocaleLowerCase();
    return term ? publishedItems.filter((item) => item.name.toLocaleLowerCase().includes(term)) : publishedItems;
  }, [publishedItems, search]);
  const isPending = createPromo.isPending || updatePromo.isPending;
  const mutationError = createPromo.error ?? updatePromo.error;
  const errorMessage = query.error?.message ?? mutationError?.message;
  const canSubmit = validCode(code) && /^\d+$/.test(amountDh) && Number(amountDh) >= 100 && Number(amountDh) <= 600 && (scope === "all" || productIds.length > 0);
  const startEditing = (promo) => {
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    setEditing(promo);
    setCode(promo.code);
    setAmountDh(String(promo.amountDh));
    setScope(promo.scope);
    setProductIds([...promo.productIds]);
    setSearch("");
  };
  const submit = (event) => {
    event.preventDefault();
    if (!canSubmit || isPending) return;
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    const input = {
      code: normalizeCode(code),
      amountDh: Number(amountDh),
      scope,
      productIds: scope === "all" ? [] : Array.from(new Set(productIds)),
      active: editing?.active ?? true
    };
    if (editing) updatePromo.mutate({ id: editing.id, ...input });
    else createPromo.mutate(input);
  };
  const toggleActive = (promo) => {
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    updatePromo.mutate({
      id: promo.id,
      code: promo.code,
      amountDh: promo.amountDh,
      scope: promo.scope,
      productIds: promo.productIds,
      active: !promo.active
    });
  };
  const catalogById = new Map(items.map((item) => [item.id, item]));
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "admin-promo-codes",
      className: "admin-announcement admin-promo-codes",
      "aria-labelledby": "admin-promo-codes-title",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__intro", children: [
          /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Customer promo codes" }),
          /* @__PURE__ */ jsxs("h2", { id: "admin-promo-codes-title", children: [
            "A little extra",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("em", { children: "off the ride." })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Create fixed-amount codes for all published scooters or a hand-picked set. Codes stay active until paused." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__content", children: [
          /* @__PURE__ */ jsxs("form", { className: "admin-promo-codes__form", onSubmit: submit, children: [
            /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__form-head", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: editing ? "Edit code" : "New code" }),
                /* @__PURE__ */ jsx("h3", { children: editing ? editing.code : "Set up an offer" })
              ] }),
              editing && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "admin-promo-codes__text-button",
                  onClick: () => {
                    clearForm();
                    setNotice("");
                  },
                  children: "Cancel edit"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("fieldset", { disabled: isPending, children: [
              /* @__PURE__ */ jsxs("label", { className: "admin-promo-codes__field", children: [
                "Promo code",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    required: true,
                    minLength: 2,
                    maxLength: 40,
                    pattern: "[A-Z0-9_-]{2,40}",
                    autoCapitalize: "characters",
                    autoComplete: "off",
                    spellCheck: false,
                    value: code,
                    onChange: (event) => setCode(normalizeCode(event.target.value)),
                    placeholder: "RIDE-50",
                    "aria-describedby": "promo-code-hint"
                  }
                ),
                /* @__PURE__ */ jsx("small", { id: "promo-code-hint", children: "2\u201340 characters: A\u2013Z, 0\u20139, hyphen, underscore." })
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "admin-promo-codes__field", children: [
                "Amount off per scooter (DH)",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    required: true,
                    type: "number",
                    inputMode: "numeric",
                    min: "100",
                    max: "600",
                    step: "1",
                    value: amountDh,
                    onChange: (event) => setAmountDh(event.target.value),
                    placeholder: "150"
                  }
                ),
                /* @__PURE__ */ jsx("small", { children: "Any whole-DH amount from 100 to 600." })
              ] }),
              /* @__PURE__ */ jsxs("fieldset", { className: "admin-promo-codes__scope", children: [
                /* @__PURE__ */ jsx("legend", { children: "Applies to" }),
                /* @__PURE__ */ jsxs("label", { children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "radio",
                      name: "promoScope",
                      value: "all",
                      checked: scope === "all",
                      onChange: () => setScope("all")
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { children: "All published scooters" })
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "radio",
                      name: "promoScope",
                      value: "selected",
                      checked: scope === "selected",
                      onChange: () => setScope("selected")
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { children: "Selected scooters" })
                ] })
              ] }),
              scope === "selected" && /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__product-picker", children: [
                /* @__PURE__ */ jsxs("label", { className: "admin-promo-codes__field", htmlFor: "promo-product-search", children: [
                  "Find a scooter",
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      id: "promo-product-search",
                      type: "search",
                      value: search,
                      onChange: (event) => setSearch(event.target.value),
                      placeholder: "Search catalog"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "admin-promo-codes__products", role: "group", "aria-label": "Selected scooters", children: filteredItems.length ? filteredItems.map((item) => /* @__PURE__ */ jsxs("label", { className: "admin-promo-codes__product", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: productIds.includes(item.id),
                      onChange: (event) => setProductIds(
                        (current) => event.target.checked ? Array.from(/* @__PURE__ */ new Set([...current, item.id])) : current.filter((id) => id !== item.id)
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxs("span", { children: [
                    /* @__PURE__ */ jsx("b", { children: item.name }),
                    /* @__PURE__ */ jsx("small", { children: item.published ? item.price : `${item.price} \xB7 draft` })
                  ] })
                ] }, item.id)) : /* @__PURE__ */ jsx("p", { className: "admin-promo-codes__empty", children: "No scooters match that search." }) }),
                /* @__PURE__ */ jsxs("small", { children: [
                  productIds.length,
                  " scooter",
                  productIds.length === 1 ? "" : "s",
                  " selected"
                ] })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "admin-promo-codes__terms", children: "The discount is a fixed amount per eligible scooter, multiplied by quantity, and is an additional reduction from its current listed price. Only one code can be used per order. At checkout, the amount must be below the current listed price of every eligible scooter." }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "submit",
                  className: "admin-primary",
                  disabled: !canSubmit || isPending,
                  children: [
                    isPending ? /* @__PURE__ */ jsx(LoaderCircle, { size: 15, className: "admin-promo-codes__spinner" }) : editing ? /* @__PURE__ */ jsx(Check, { size: 15 }) : /* @__PURE__ */ jsx(Plus, { size: 15 }),
                    isPending ? "Saving code\u2026" : editing ? "Save code" : "Create promo code"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__list-wrap", children: [
            /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__list-heading", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Promo register" }),
                /* @__PURE__ */ jsx("h3", { children: "Current codes" })
              ] }),
              /* @__PURE__ */ jsxs("span", { children: [
                query.data?.length ?? 0,
                " total"
              ] })
            ] }),
            notice && /* @__PURE__ */ jsx("p", { className: "admin-notice", role: "status", children: notice }),
            errorMessage && /* @__PURE__ */ jsx("p", { className: "admin-error", role: "alert", children: errorMessage }),
            query.isLoading ? /* @__PURE__ */ jsxs("p", { className: "admin-promo-codes__state", children: [
              /* @__PURE__ */ jsx(LoaderCircle, { size: 16, className: "admin-promo-codes__spinner" }),
              " Loading promo codes\u2026"
            ] }) : query.error ? /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__state", children: [
              /* @__PURE__ */ jsx("p", { children: "Promo codes could not be loaded." }),
              /* @__PURE__ */ jsx("button", { type: "button", className: "admin-secondary", onClick: () => query.refetch(), disabled: query.isFetching, children: query.isFetching ? "Trying again\u2026" : "Try again" })
            ] }) : query.data?.length ? /* @__PURE__ */ jsx("ul", { className: "admin-promo-codes__list", children: query.data.map((promo) => {
              const scopeDescription = promo.scope === "all" ? "All published scooters" : promo.productIds.map((id) => catalogById.get(id)?.name ?? `Scooter #${id}`).join(", ") || "No scooters selected";
              return /* @__PURE__ */ jsxs("li", { className: !promo.active ? "is-paused" : "", children: [
                /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__code-row", children: [
                  /* @__PURE__ */ jsxs("span", { className: "admin-promo-codes__code", children: [
                    /* @__PURE__ */ jsx(Tag, { size: 14 }),
                    " ",
                    promo.code
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: `admin-promo-codes__status ${promo.active ? "is-active" : "is-paused"}`, children: promo.active ? "Active" : "Paused" })
                ] }),
                /* @__PURE__ */ jsxs("p", { className: "admin-promo-codes__amount", children: [
                  formatDh(promo.amountDh),
                  " ",
                  /* @__PURE__ */ jsx("small", { children: "off each" })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "admin-promo-codes__scope", children: scopeDescription }),
                /* @__PURE__ */ jsxs("p", { className: "admin-promo-codes__date", children: [
                  "Updated ",
                  formatDate(promo.updatedAtMs)
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__actions", children: [
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      type: "button",
                      className: "admin-secondary",
                      onClick: () => startEditing(promo),
                      disabled: isPending,
                      children: [
                        /* @__PURE__ */ jsx(Pencil, { size: 14 }),
                        " Edit"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: promo.active ? "admin-promo-codes__pause" : "admin-secondary",
                      onClick: () => toggleActive(promo),
                      disabled: isPending,
                      "aria-label": `${promo.active ? "Pause" : "Reactivate"} ${promo.code}`,
                      children: updatePromo.isPending && updatePromo.variables?.id === promo.id ? "Saving\u2026" : promo.active ? "Pause code" : "Reactivate"
                    }
                  )
                ] })
              ] }, promo.id);
            }) }) : /* @__PURE__ */ jsxs("div", { className: "admin-promo-codes__state admin-promo-codes__state--empty", children: [
              /* @__PURE__ */ jsx(Tag, { size: 21 }),
              /* @__PURE__ */ jsx("p", { children: "No promo codes yet." }),
              /* @__PURE__ */ jsx("small", { children: "Create one here; it will not affect catalog prices." })
            ] })
          ] })
        ] })
      ]
    }
  );
}
var number = (value) => value.toLocaleString("en-US");
var dayLabel = (value) => (/* @__PURE__ */ new Date(value + "T00:00:00Z")).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
var timeLabel = (value) => new Date(value).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
function AnalyticsReport({ data }) {
  const maxViews = Math.max(1, ...data.daily.map((day) => day.pageViews));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "admin-analytics__metrics", children: [
      { label: "Visits", value: data.totals.visits, hint: "Estimated browsing sessions", icon: Activity },
      { label: "Page views", value: data.totals.pageViews, hint: "Store pages opened", icon: BarChart3 },
      { label: "Daily visitor estimates", value: data.totals.estimatedVisitors, hint: "Sum of daily network/browser estimates", icon: Users },
      { label: "Active now", value: data.totals.activeNow, hint: "Seen in the last 5 minutes", icon: Activity }
    ].map(({ label, value, hint, icon: Icon }) => /* @__PURE__ */ jsxs("div", { className: "admin-analytics__metric", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx(Icon, { size: 15, "aria-hidden": "true" }),
        label
      ] }),
      /* @__PURE__ */ jsx("strong", { children: number(value) }),
      /* @__PURE__ */ jsx("small", { children: hint })
    ] }, label)) }),
    data.totals.pageViews === 0 && /* @__PURE__ */ jsxs("div", { className: "admin-analytics__empty", role: "status", children: [
      /* @__PURE__ */ jsx("strong", { children: "No visits recorded in this period yet." }),
      /* @__PURE__ */ jsx("p", { children: "This counter starts with this release. It counts only visitors who choose \u201CAllow statistics\u201D on the real interpanco.com website. It does not include past visits, visitors who decline, your signed-in admin session, or preview traffic." }),
      /* @__PURE__ */ jsx("p", { children: "To test it, open interpanco.com in a private/incognito window, choose \u201CAllow statistics\u201D, open a store page, then refresh this dashboard. Allow up to a minute for the update." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "admin-analytics__columns", children: [
      /* @__PURE__ */ jsxs("section", { className: "admin-analytics__box", "aria-labelledby": "analytics-trend-title", children: [
        /* @__PURE__ */ jsxs("h3", { id: "analytics-trend-title", children: [
          "Daily page views ",
          /* @__PURE__ */ jsx("small", { children: "UTC" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "admin-analytics__chart", role: "img", "aria-label": data.daily.length ? data.daily.map((day) => `${day.date}: ${day.pageViews} page views`).join("; ") : "No daily page views recorded", children: data.daily.map((day) => /* @__PURE__ */ jsxs("div", { className: "admin-analytics__bar", title: `${dayLabel(day.date)} \xB7 ${number(day.pageViews)} page views \xB7 ${number(day.visits)} visits`, children: [
          /* @__PURE__ */ jsx("span", { className: "admin-analytics__bar-value", children: number(day.pageViews) }),
          /* @__PURE__ */ jsx("div", { style: { height: `${Math.max(2, day.pageViews / maxViews * 100)}%` }, className: day.pageViews ? "" : "is-zero" }),
          /* @__PURE__ */ jsx("small", { children: dayLabel(day.date) })
        ] }, day.date)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "admin-analytics__box", "aria-labelledby": "analytics-cities-title", children: [
        /* @__PURE__ */ jsxs("h3", { id: "analytics-cities-title", children: [
          /* @__PURE__ */ jsx(MapPin, { size: 15, "aria-hidden": "true" }),
          " Top cities ",
          /* @__PURE__ */ jsx("small", { children: "Approximate" })
        ] }),
        data.cities.length ? /* @__PURE__ */ jsx("ol", { className: "admin-analytics__ranking", children: data.cities.map((city, index2) => /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsxs("span", { children: [
            city.city || "Unknown city",
            /* @__PURE__ */ jsx("small", { children: city.country || "Unknown country" })
          ] }),
          /* @__PURE__ */ jsxs("b", { children: [
            number(city.visits),
            /* @__PURE__ */ jsx("small", { children: "visits" })
          ] })
        ] }, `${city.city}-${city.country}-${index2}`)) }) : /* @__PURE__ */ jsx("p", { className: "admin-analytics__muted", children: "City information appears when visitors arrive. Unknown locations are shown honestly." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "admin-analytics__box", "aria-labelledby": "analytics-pages-title", children: [
      /* @__PURE__ */ jsx("h3", { id: "analytics-pages-title", children: "Most viewed pages" }),
      data.pages.length ? /* @__PURE__ */ jsx("ol", { className: "admin-analytics__ranking admin-analytics__ranking--pages", children: data.pages.map((page) => /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("span", { children: page.path }),
        /* @__PURE__ */ jsxs("b", { children: [
          number(page.pageViews),
          /* @__PURE__ */ jsx("small", { children: "views" })
        ] })
      ] }, page.path)) }) : /* @__PURE__ */ jsx("p", { className: "admin-analytics__muted", children: "No page activity in this period." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "admin-analytics__box admin-analytics__recent", "aria-labelledby": "analytics-recent-title", children: [
      /* @__PURE__ */ jsxs("h3", { id: "analytics-recent-title", children: [
        "Recent visitors ",
        /* @__PURE__ */ jsx("small", { children: "Latest 50 daily visitor records" })
      ] }),
      data.recent.length ? /* @__PURE__ */ jsx("div", { className: "admin-analytics__table-wrap", tabIndex: 0, role: "region", "aria-label": "Recent visitor activity, scroll horizontally on a phone", children: /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Last seen \xB7 UTC" }),
          /* @__PURE__ */ jsx("th", { children: "City / country" }),
          /* @__PURE__ */ jsx("th", { children: "Masked IP" }),
          /* @__PURE__ */ jsx("th", { children: "Device" }),
          /* @__PURE__ */ jsx("th", { children: "Last page" }),
          /* @__PURE__ */ jsx("th", { children: "Page views" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: data.recent.map((visitor) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { children: timeLabel(visitor.lastSeen) }),
          /* @__PURE__ */ jsxs("td", { children: [
            visitor.city || "Unknown city",
            /* @__PURE__ */ jsx("small", { children: visitor.country || "Unknown country" })
          ] }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("code", { children: visitor.maskedIp || "Unavailable" }) }),
          /* @__PURE__ */ jsx("td", { children: visitor.device }),
          /* @__PURE__ */ jsx("td", { className: "admin-analytics__path", children: visitor.path }),
          /* @__PURE__ */ jsx("td", { children: number(visitor.pageViews) })
        ] }, visitor.id)) })
      ] }) }) : /* @__PURE__ */ jsx("p", { className: "admin-analytics__muted", children: "No recent visitors recorded." })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "admin-analytics__privacy", children: [
      "Counts include only visitors who allow optional analytics. Private to the owner. IPs are masked before storage; records are retained for ",
      data.retentionDays,
      " days. No tracking cookies or GPS location requests. Cities may reflect a mobile provider or VPN, not the visitor\u2019s actual city. Visitors and sessions are estimates: shared networks can merge visitors, and the same visitor on different days is counted again. Authenticated owner visits, known bots, opt-outs and preview traffic are excluded."
    ] })
  ] });
}
function AdminAnalytics() {
  const [days, setDays] = useState(7);
  const query = trpc.analytics.summary.useQuery({ days }, { retry: false, refetchInterval: 3e4, refetchIntervalInBackground: false, staleTime: 1e4 });
  return /* @__PURE__ */ jsxs("section", { id: "admin-analytics", className: "admin-analytics", "aria-labelledby": "admin-analytics-title", children: [
    /* @__PURE__ */ jsxs("div", { className: "admin-analytics__heading", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Visitor analytics / owner only" }),
        /* @__PURE__ */ jsxs("h2", { id: "admin-analytics-title", children: [
          "Your store,",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "in numbers." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "See consenting visits to Interpanco, where visitors are approximately located, and which pages they open." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "admin-analytics__controls", children: [
        /* @__PURE__ */ jsx("div", { role: "group", "aria-label": "Analytics date range", children: [1, 7, 30].map((value) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": days === value, onClick: () => setDays(value), children: value === 1 ? "Today" : `Last ${value} days` }, value)) }),
        /* @__PURE__ */ jsxs("button", { type: "button", className: "admin-secondary", disabled: query.isFetching, onClick: () => query.refetch(), children: [
          /* @__PURE__ */ jsx(RefreshCw, { size: 14, "aria-hidden": "true" }),
          query.isFetching ? "Refreshing\u2026" : "Refresh"
        ] }),
        /* @__PURE__ */ jsx("small", { children: "Refreshes every 30 seconds \xB7 UTC" })
      ] })
    ] }),
    query.isLoading ? /* @__PURE__ */ jsx("p", { role: "status", className: "admin-analytics__empty", children: "Loading visitor analytics\u2026" }) : query.error ? /* @__PURE__ */ jsxs("div", { role: "alert", className: "admin-error", children: [
      /* @__PURE__ */ jsx("p", { children: "Visitor analytics are temporarily unavailable. Existing products and checkout are unchanged." }),
      /* @__PURE__ */ jsx("p", { children: query.error.message }),
      /* @__PURE__ */ jsx("button", { className: "admin-secondary", type: "button", onClick: () => query.refetch(), children: "Try again" })
    ] }) : query.data ? /* @__PURE__ */ jsx(AnalyticsReport, { data: query.data }) : null
  ] });
}
var imageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif"
];
var defaultAnnouncementForm = {
  enabled: true,
  messages: [
    "Cash on Delivery available",
    "Electric scooters for everyday rides",
    "Interpanco / electric mobility"
  ],
  backgroundColor: "#3d513d",
  textColor: "#f6f5f2",
  fontStyle: "mono",
  rotationSeconds: 4
};
var blankForm = (displayOrder = 1) => ({
  slug: "",
  name: "",
  category: "",
  price: "",
  was: "",
  tag: "",
  image: "",
  gallery: "",
  colors: "",
  description: "",
  highlights: "",
  published: true,
  displayOrder: String(displayOrder)
});
var slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var lines = (value) => value.split("\n").map((item) => item.trim()).filter(Boolean);
var formFromItem = (item) => ({
  id: item.id,
  slug: item.slug,
  name: item.name,
  category: item.category,
  price: item.price,
  was: item.was ?? "",
  tag: item.tag ?? "",
  image: item.image,
  gallery: item.gallery.join("\n"),
  colors: item.colors.map((color) => `${color.name} | ${color.color} | ${color.image}`).join("\n"),
  description: item.description,
  highlights: item.highlights.join("\n"),
  published: item.published,
  displayOrder: String(item.displayOrder)
});
function OwnerLogin() {
  const utils = trpc.useUtils();
  const login = trpc.adminAuth.login.useMutation({
    onSuccess: async () => {
      await utils.adminAuth.status.invalidate();
    }
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return /* @__PURE__ */ jsxs("main", { className: "admin-shell admin-state", children: [
    /* @__PURE__ */ jsxs(Link, { href: "/", className: "admin-back", children: [
      /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
      " Back to storefront"
    ] }),
    /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Private catalog desk" }),
    /* @__PURE__ */ jsxs("h1", { children: [
      "Sign in to",
      /* @__PURE__ */ jsx("br", {}),
      /* @__PURE__ */ jsx("em", { children: "manage Interpanco." })
    ] }),
    /* @__PURE__ */ jsx("p", { children: "Use the owner email and password stored securely in Vercel. This access is separate from Manus and is not saved in GitHub." }),
    /* @__PURE__ */ jsxs(
      "form",
      {
        className: "admin-login",
        onSubmit: (event) => {
          event.preventDefault();
          login.mutate({ email, password });
        },
        children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "Owner email",
            /* @__PURE__ */ jsx(
              "input",
              {
                required: true,
                type: "email",
                autoComplete: "username",
                value: email,
                onChange: (event) => setEmail(event.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Password",
            /* @__PURE__ */ jsx(
              "input",
              {
                required: true,
                type: "password",
                autoComplete: "current-password",
                value: password,
                onChange: (event) => setPassword(event.target.value)
              }
            )
          ] }),
          login.error && /* @__PURE__ */ jsx("p", { className: "admin-error", children: login.error.message }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              className: "admin-primary",
              disabled: login.isPending,
              type: "submit",
              children: [
                /* @__PURE__ */ jsx(LockKeyhole, { size: 15 }),
                " ",
                login.isPending ? "Signing in\u2026" : "Open catalog desk"
              ]
            }
          )
        ]
      }
    )
  ] });
}
function Admin() {
  const authStatus = trpc.adminAuth.status.useQuery(void 0, {
    retry: false
  });
  const isAdmin = Boolean(authStatus.data?.signedIn);
  const configuration = authStatus.data?.configuration;
  const incompleteConfiguration = configuration ? [
    !configuration.email && "ADMIN_EMAIL",
    !configuration.password && "ADMIN_PASSWORD",
    !configuration.sessionSecret && "ADMIN_SESSION_SECRET"
  ].filter((item) => Boolean(item)) : [];
  const catalogQuery = trpc.catalog.adminList.useQuery(void 0, {
    enabled: isAdmin,
    retry: false
  });
  const announcementQuery = trpc.announcements.publicConfig.useQuery();
  const subscribersQuery = trpc.newsletter.adminList.useQuery(void 0, {
    enabled: isAdmin,
    retry: false
  });
  const [form, setForm] = useState(blankForm());
  const [creatingFirst, setCreatingFirst] = useState(false);
  const [notice, setNotice] = useState("");
  const [discountNotice, setDiscountNotice] = useState("");
  const [preparingImage, setPreparingImage] = useState(false);
  const [announcementForm, setAnnouncementForm] = useState(
    defaultAnnouncementForm
  );
  const utils = trpc.useUtils();
  const refresh = async () => utils.catalog.adminList.invalidate();
  const createItem = trpc.catalog.create.useMutation({
    onSuccess: async (item) => {
      await refresh();
      setForm(formFromItem(item));
      setCreatingFirst(false);
      setNotice("Product added to the catalog.");
    }
  });
  const updateItem = trpc.catalog.update.useMutation({
    onSuccess: async (item) => {
      await refresh();
      setForm(formFromItem(item));
      setNotice("Catalog changes saved.");
    }
  });
  const removeItem = trpc.catalog.remove.useMutation({
    onSuccess: async () => {
      await refresh();
      setForm(blankForm());
      setNotice("Product removed from the catalog.");
    }
  });
  const uploadImage = trpc.catalog.uploadImage.useMutation({
    onSuccess: ({ url }) => {
      setForm((current) => ({
        ...current,
        image: url,
        gallery: current.gallery.trim() ? current.gallery : url
      }));
      setNotice(
        "Image uploaded to Interpanco storage. Save the product to publish it."
      );
    },
    onError: (error) => setNotice(
      `Upload failed: ${error.message} You can try the image again; no external image website is required.`
    )
  });
  const importCatalog = trpc.catalog.importCurrentCatalog.useMutation({
    onSuccess: async (items2) => {
      await refresh();
      if (items2[0]) setForm(formFromItem(items2[0]));
      setCreatingFirst(false);
      setNotice(
        "Current product catalog imported. You can now edit each product."
      );
    }
  });
  const saveAnnouncement = trpc.announcements.update.useMutation({
    onSuccess: (config) => {
      setAnnouncementForm(config);
      setNotice("Announcement bar saved.");
    }
  });
  const unsubscribe = trpc.newsletter.adminUnsubscribe.useMutation({
    onSuccess: async (result) => {
      await utils.newsletter.adminList.invalidate();
      setNotice(`${result.email} marked unsubscribed.`);
    }
  });
  const logout = trpc.adminAuth.logout.useMutation({
    onSuccess: async () => {
      await utils.adminAuth.status.invalidate();
    }
  });
  const applyDiscount = trpc.catalog.applyDiscount.useMutation({
    onMutate: () => setDiscountNotice(""),
    onSuccess: async (result) => {
      setForm((current) => {
        const changed = result.updated.find((item) => item.id === current.id);
        return changed ? { ...current, price: changed.price, was: changed.was ?? "" } : current;
      });
      const action = result.percentage === 0 ? "Discount removed from" : result.amountDh !== null ? `${result.amountDh} DH fixed discount applied to` : `${result.percentage}% discount applied to`;
      const skippedReason = result.percentage === 0 ? "no valid discount" : result.amountDh !== null ? "unconfirmed price or discount is too high" : "unconfirmed or unsupported price";
      const summary = `${action} ${result.updated.length} scooter${result.updated.length === 1 ? "" : "s"}.${result.skipped.length ? ` ${result.skipped.length} skipped (${skippedReason}).` : ""}`;
      setDiscountNotice(summary);
      await Promise.all([refresh(), utils.catalog.publicList.invalidate()]);
    }
  });
  useEffect(() => {
    if (announcementQuery.data) setAnnouncementForm(announcementQuery.data);
  }, [announcementQuery.data]);
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!imageTypes.includes(file.type)) {
      setNotice("Choose a JPEG, PNG, WebP, or AVIF image.");
      return;
    }
    setPreparingImage(true);
    setNotice(
      file.size > MAX_PRODUCT_IMAGE_BYTES ? "Preparing a smaller high-quality copy of your photo\u2026" : "Preparing image\u2026"
    );
    try {
      const prepared = await prepareProductImage(file);
      uploadImage.mutate(
        {
          fileName: prepared.fileName,
          contentType: prepared.contentType,
          data: prepared.data
        },
        {
          onSuccess: () => setNotice(
            prepared.compressed ? `Image compressed to ${(prepared.finalBytes / 1e6).toFixed(2)} MB and uploaded to Interpanco storage. Save the product to publish it.` : "Image uploaded to Interpanco storage. Save the product to publish it."
          )
        }
      );
    } catch (error) {
      setNotice(
        error instanceof Error ? error.message : "The image could not be prepared. Please try again."
      );
    } finally {
      setPreparingImage(false);
    }
  };
  const submit = (event) => {
    event.preventDefault();
    const colors = lines(form.colors).map((line) => {
      const [name, color, image] = line.split("|").map((value) => value.trim());
      return {
        name: name || "Graphite",
        color: color || "#343b3e",
        image: image || form.image
      };
    });
    const item = {
      slug: form.slug || slugify(form.name),
      name: form.name,
      category: form.category,
      price: form.price,
      was: form.was || void 0,
      tag: form.tag || void 0,
      image: form.image,
      gallery: lines(form.gallery).length ? lines(form.gallery) : [form.image],
      colors,
      swatches: colors.map((color) => color.color),
      description: form.description,
      highlights: lines(form.highlights),
      published: form.published,
      displayOrder: Number(form.displayOrder) || 0
    };
    if (form.id) updateItem.mutate({ id: form.id, item });
    else createItem.mutate(item);
  };
  if (authStatus.isLoading)
    return /* @__PURE__ */ jsxs("main", { className: "admin-shell admin-state", children: [
      /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Interpanco / Admin" }),
      /* @__PURE__ */ jsxs("h1", { children: [
        "Opening the",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "catalog ledger." })
      ] })
    ] });
  if (!authStatus.data?.configured)
    return /* @__PURE__ */ jsxs("main", { className: "admin-shell admin-state", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", className: "admin-back", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Back to storefront"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Private catalog desk" }),
      /* @__PURE__ */ jsxs("h1", { children: [
        "One secure",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "step remains." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: incompleteConfiguration.length ? /* @__PURE__ */ jsxs(Fragment, { children: [
        "Interpanco cannot read a valid Production value for",
        " ",
        /* @__PURE__ */ jsx("code", { children: incompleteConfiguration.join(", ") }),
        ". In the",
        " ",
        /* @__PURE__ */ jsx("strong", { children: "panco-storefront" }),
        " Vercel project, save it as a Production environment value and redeploy. The password must be at least 12 characters and the session secret at least 32 characters."
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        "Before first sign-in, add ",
        /* @__PURE__ */ jsx("code", { children: "ADMIN_EMAIL" }),
        ",",
        " ",
        /* @__PURE__ */ jsx("code", { children: "ADMIN_PASSWORD" }),
        ", and ",
        /* @__PURE__ */ jsx("code", { children: "ADMIN_SESSION_SECRET" }),
        " ",
        "as encrypted environment values in the Interpanco Vercel project. Use a password of at least 12 characters and a random session value of at least 32 characters. Do not place either value in GitHub."
      ] }) })
    ] });
  if (!isAdmin) return /* @__PURE__ */ jsx(OwnerLogin, {});
  if (catalogQuery.isLoading)
    return /* @__PURE__ */ jsxs("main", { className: "admin-shell admin-state", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", className: "admin-back", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Back to storefront"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Private catalog desk" }),
      /* @__PURE__ */ jsxs("h1", { children: [
        "Opening the",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "product catalog." })
      ] })
    ] });
  if (catalogQuery.error) {
    const needsSchema = /catalog_items|does not exist|doesn't exist|table.*not found/i.test(
      catalogQuery.error.message
    );
    return /* @__PURE__ */ jsxs("main", { className: "admin-shell admin-state", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", className: "admin-back", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " Back to storefront"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Private catalog desk" }),
      /* @__PURE__ */ jsx("h1", { children: needsSchema ? /* @__PURE__ */ jsxs(Fragment, { children: [
        "One database",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "setup remains." })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        "The ledger",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "is unavailable." })
      ] }) }),
      needsSchema ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("p", { children: "Interpanco can reach your Production database, but its product tables have not been installed yet. On a computer, open your TiDB Cloud SQL Editor, select the database used by Interpanco, then run the downloaded setup file once. Return here and tap Try again." }),
        /* @__PURE__ */ jsxs("a", { className: "admin-primary", href: "/panco-tidb-schema.sql", download: true, children: [
          "Download database setup ",
          /* @__PURE__ */ jsx(ChevronRight, { size: 16 })
        ] })
      ] }) : /* @__PURE__ */ jsx("p", { children: catalogQuery.error.message }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: "admin-secondary",
          onClick: () => catalogQuery.refetch(),
          children: [
            "Try again ",
            /* @__PURE__ */ jsx(ChevronRight, { size: 16 })
          ]
        }
      )
    ] });
  }
  const items = catalogQuery.data ?? [];
  const saving = createItem.isPending || updateItem.isPending || removeItem.isPending || importCatalog.isPending || uploadImage.isPending || saveAnnouncement.isPending || applyDiscount.isPending || preparingImage;
  const mutationError = createItem.error ?? updateItem.error ?? removeItem.error ?? importCatalog.error ?? uploadImage.error ?? saveAnnouncement.error ?? unsubscribe.error;
  const subscribers = subscribersQuery.data ?? [];
  return /* @__PURE__ */ jsxs("main", { className: "admin-shell", children: [
    /* @__PURE__ */ jsxs("header", { className: "admin-header", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", className: "admin-brand", children: [
        /* @__PURE__ */ jsx("span", { children: "I" }),
        " Interpanco"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { children: "Catalog desk / owner access" }),
        /* @__PURE__ */ jsxs("a", { href: "#admin-analytics", className: "admin-discounts-link", children: [
          /* @__PURE__ */ jsx(BarChart3, { size: 14 }),
          " Visitors"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#admin-discounts", className: "admin-discounts-link", children: [
          /* @__PURE__ */ jsx(Percent, { size: 14 }),
          " Discounts"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#admin-promo-codes", className: "admin-discounts-link", children: [
          /* @__PURE__ */ jsx(Tag, { size: 14 }),
          " Promo codes"
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: () => logout.mutate(),
            "aria-label": "Sign out",
            children: /* @__PURE__ */ jsx(LogOut, { size: 16 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "admin-intro", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Private catalog desk" }),
        /* @__PURE__ */ jsxs("h1", { children: [
          "Products,",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "ready for the road." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Add new scooter products, update supplier-confirmed details, control publication, and review consented newsletter subscribers." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "admin-intro__meta", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx(ClipboardList, { size: 17 }),
          " ",
          items.length,
          " managed products"
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx(Check, { size: 17 }),
          " Owner-only access"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(AdminAnalytics, {}),
    /* @__PURE__ */ jsx(
      AdminDiscounts,
      {
        items,
        selectedId: form.id,
        busy: saving,
        pending: applyDiscount.isPending,
        notice: discountNotice,
        error: applyDiscount.error?.message,
        onApply: (input) => applyDiscount.mutate(input)
      }
    ),
    /* @__PURE__ */ jsx(AdminPromoCodes, { items }),
    /* @__PURE__ */ jsxs("section", { className: "admin-announcement", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Announcement bar" }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Messages in",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "motion." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "These messages rotate above the storefront navigation. Add one message or as many as you need." })
      ] }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: (event) => {
            event.preventDefault();
            saveAnnouncement.mutate({
              ...announcementForm,
              messages: announcementForm.messages.map((message) => message.trim()).filter(Boolean)
            });
          },
          children: [
            /* @__PURE__ */ jsxs("label", { className: "admin-toggle", children: [
              "Show announcement bar",
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: announcementForm.enabled,
                    onChange: (event) => setAnnouncementForm((current) => ({
                      ...current,
                      enabled: event.target.checked
                    }))
                  }
                ),
                " ",
                "Visible to customers"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "admin-announcement__appearance", children: [
              /* @__PURE__ */ jsxs("label", { children: [
                "Bar color",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "color",
                    value: announcementForm.backgroundColor,
                    onChange: (event) => setAnnouncementForm((current) => ({
                      ...current,
                      backgroundColor: event.target.value
                    }))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Text color",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "color",
                    value: announcementForm.textColor,
                    onChange: (event) => setAnnouncementForm((current) => ({
                      ...current,
                      textColor: event.target.value
                    }))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Font",
                /* @__PURE__ */ jsxs(
                  "select",
                  {
                    value: announcementForm.fontStyle,
                    onChange: (event) => setAnnouncementForm((current) => ({
                      ...current,
                      fontStyle: event.target.value
                    })),
                    children: [
                      /* @__PURE__ */ jsx("option", { value: "mono", children: "Studio mono" }),
                      /* @__PURE__ */ jsx("option", { value: "serif", children: "Editorial serif" }),
                      /* @__PURE__ */ jsx("option", { value: "sans", children: "Clean sans" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Change every (seconds)",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "number",
                    min: "2",
                    max: "20",
                    value: announcementForm.rotationSeconds,
                    onChange: (event) => setAnnouncementForm((current) => ({
                      ...current,
                      rotationSeconds: Number(event.target.value) || 4
                    }))
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "admin-announcement__messages", children: announcementForm.messages.map((message, index2) => /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  "aria-label": `Announcement message ${index2 + 1}`,
                  value: message,
                  onChange: (event) => setAnnouncementForm((current) => ({
                    ...current,
                    messages: current.messages.map(
                      (item, itemIndex) => itemIndex === index2 ? event.target.value : item
                    )
                  })),
                  placeholder: "Announcement message"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  disabled: announcementForm.messages.length === 1,
                  onClick: () => setAnnouncementForm((current) => ({
                    ...current,
                    messages: current.messages.filter(
                      (_, itemIndex) => itemIndex !== index2
                    )
                  })),
                  children: "Remove"
                }
              )
            ] }, index2)) }),
            /* @__PURE__ */ jsxs("div", { className: "admin-announcement__actions", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  className: "admin-secondary",
                  disabled: announcementForm.messages.length >= 12,
                  onClick: () => setAnnouncementForm((current) => ({
                    ...current,
                    messages: [...current.messages, ""]
                  })),
                  children: [
                    /* @__PURE__ */ jsx(Plus, { size: 15 }),
                    " Add message"
                  ]
                }
              ),
              /* @__PURE__ */ jsxs("button", { className: "admin-primary", type: "submit", disabled: saving, children: [
                saveAnnouncement.isPending ? "Saving\u2026" : "Save announcement bar",
                " ",
                /* @__PURE__ */ jsx(Save, { size: 15 })
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "admin-announcement admin-subscribers", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: "Newsletter list" }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Consented",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "correspondence." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Subscribers opt in from the public site. This desk records consent and can stop future email; it does not send campaigns automatically." })
      ] }),
      /* @__PURE__ */ jsx("div", { children: subscribersQuery.isLoading ? /* @__PURE__ */ jsx("p", { children: "Opening the subscriber list\u2026" }) : subscribersQuery.error ? /* @__PURE__ */ jsx("p", { className: "admin-error", children: subscribersQuery.error.message }) : /* @__PURE__ */ jsx("div", { className: "admin-subscriber-list", children: subscribers.length ? subscribers.map((subscriber) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx(Mail, { size: 14 }),
          " ",
          subscriber.email
        ] }),
        /* @__PURE__ */ jsx("small", { children: subscriber.status }),
        subscriber.status === "subscribed" && /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "admin-secondary",
            disabled: unsubscribe.isPending,
            onClick: () => unsubscribe.mutate({ email: subscriber.email }),
            children: "Unsubscribe"
          }
        )
      ] }, subscriber.id)) : /* @__PURE__ */ jsx("p", { children: "No newsletter subscribers yet." }) }) })
    ] }),
    items.length === 0 && !creatingFirst ? /* @__PURE__ */ jsxs("section", { className: "admin-import", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(PackagePlus, { size: 27 }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Start your scooter catalog",
          /* @__PURE__ */ jsx("br", {}),
          "your way."
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Create your first product from scratch, or import the current catalog to edit its products." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "admin-import__actions", children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "admin-secondary",
            type: "button",
            disabled: saving,
            onClick: () => {
              setCreatingFirst(true);
              setForm(blankForm(1));
              setNotice("");
            },
            children: [
              "Create first product ",
              /* @__PURE__ */ jsx(Plus, { size: 16 })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "admin-primary",
            type: "button",
            disabled: saving,
            onClick: () => importCatalog.mutate(),
            children: [
              saving ? "Importing\u2026" : "Import current catalog",
              " ",
              /* @__PURE__ */ jsx(ChevronRight, { size: 16 })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxs("section", { className: "admin-workspace", children: [
      items.length > 0 && /* @__PURE__ */ jsxs("aside", { className: "admin-list", children: [
        /* @__PURE__ */ jsxs("div", { className: "admin-list__head", children: [
          /* @__PURE__ */ jsx("p", { children: "Catalog products" }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                setCreatingFirst(false);
                setForm(
                  blankForm(
                    Math.max(0, ...items.map((item) => item.displayOrder)) + 1
                  )
                );
                setNotice("");
              },
              children: [
                /* @__PURE__ */ jsx(Plus, { size: 15 }),
                " New product"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "admin-list__items", children: items.map((item) => /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: form.id === item.id ? "is-selected" : "",
            onClick: () => {
              setCreatingFirst(false);
              setForm(formFromItem(item));
              setNotice("");
            },
            children: [
              /* @__PURE__ */ jsx("img", { src: item.image, alt: "" }),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: item.name }),
                /* @__PURE__ */ jsxs("small", { children: [
                  item.published ? "Published" : "Draft",
                  " /",
                  " ",
                  item.category
                ] })
              ] }),
              /* @__PURE__ */ jsx(Pencil, { size: 14 })
            ]
          },
          item.id
        )) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "admin-editor", children: [
        /* @__PURE__ */ jsxs("div", { className: "admin-editor__head", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "admin-eyebrow", children: form.id ? "Edit product" : "New product" }),
            /* @__PURE__ */ jsx("h2", { children: form.name || "Untitled product" })
          ] }),
          form.id && /* @__PURE__ */ jsxs(
            "button",
            {
              className: "admin-delete",
              type: "button",
              disabled: saving,
              onClick: () => {
                if (window.confirm(`Remove ${form.name} from the catalog?`))
                  removeItem.mutate({ id: form.id });
              },
              children: [
                /* @__PURE__ */ jsx(Trash2, { size: 15 }),
                " Remove"
              ]
            }
          )
        ] }),
        notice && /* @__PURE__ */ jsx("p", { className: "admin-notice", children: notice }),
        mutationError && /* @__PURE__ */ jsx("p", { className: "admin-error", children: mutationError.message }),
        !form.id && /* @__PURE__ */ jsx("p", { className: "admin-notice", children: "Starter prices and images are illustrative only. Replace them with confirmed supplier details before publishing; no specifications or sale claims are implied." }),
        /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "admin-form", children: [
          /* @__PURE__ */ jsxs("div", { className: "admin-form__grid", children: [
            /* @__PURE__ */ jsxs("label", { children: [
              "Product name",
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  value: form.name,
                  onChange: (event) => {
                    setField("name", event.target.value);
                    if (!form.slug)
                      setField("slug", slugify(event.target.value));
                  },
                  placeholder: "Example: Interpanco Urban"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Slug",
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  value: form.slug,
                  onChange: (event) => setField("slug", slugify(event.target.value)),
                  placeholder: "panco-urban"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Category",
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  value: form.category,
                  onChange: (event) => setField("category", event.target.value),
                  placeholder: "Urban electric scooter"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Price",
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  value: form.price,
                  onChange: (event) => setField("price", event.target.value),
                  placeholder: "2,490 MAD"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Previous price ",
              /* @__PURE__ */ jsx("small", { children: "Optional" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  value: form.was,
                  onChange: (event) => setField("was", event.target.value),
                  placeholder: "Leave blank unless verified"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Tag ",
              /* @__PURE__ */ jsx("small", { children: "Optional" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  value: form.tag,
                  onChange: (event) => setField("tag", event.target.value),
                  placeholder: "Preview model"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "admin-span-two admin-image-field", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "primary-image-url", children: "Primary image URL" }),
              /* @__PURE__ */ jsxs("div", { className: "admin-image-field__controls", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "primary-image-url",
                    required: true,
                    value: form.image,
                    onChange: (event) => setField("image", event.target.value),
                    placeholder: "https://\u2026 or upload below"
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "label",
                  {
                    className: "admin-secondary admin-upload-button",
                    htmlFor: "primary-image-upload",
                    children: [
                      /* @__PURE__ */ jsx(Upload, { size: 15 }),
                      " ",
                      preparingImage ? "Preparing image\u2026" : uploadImage.isPending ? "Uploading to Interpanco\u2026" : "Upload to Interpanco storage"
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    className: "admin-upload-input",
                    id: "primary-image-upload",
                    type: "file",
                    accept: imageTypes.join(","),
                    onChange: handleImageUpload,
                    disabled: saving
                  }
                )
              ] }),
              form.image && /* @__PURE__ */ jsx(
                "img",
                {
                  className: "admin-image-preview",
                  src: form.image,
                  alt: "Primary product preview"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Display order",
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  type: "number",
                  min: "0",
                  value: form.displayOrder,
                  onChange: (event) => setField("displayOrder", event.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "admin-toggle", children: [
              "Visibility",
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: form.published,
                    onChange: (event) => setField("published", event.target.checked)
                  }
                ),
                " ",
                "Publish to storefront"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "admin-span-two", children: [
              "Gallery image URLs ",
              /* @__PURE__ */ jsx("small", { children: "One URL per line" }),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  required: true,
                  value: form.gallery,
                  onChange: (event) => setField("gallery", event.target.value),
                  placeholder: "https://\u2026"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "admin-span-two", children: [
              "Color variants",
              " ",
              /* @__PURE__ */ jsx("small", { children: "One per line: Name | #hex | image URL" }),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  value: form.colors,
                  onChange: (event) => setField("colors", event.target.value),
                  placeholder: "Graphite | #343b3e | https://\u2026"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "admin-span-two", children: [
              "Description and product details",
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  required: true,
                  value: form.description,
                  onChange: (event) => setField("description", event.target.value),
                  placeholder: "Describe the model using confirmed supplier information\u2026"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "admin-span-two", children: [
              "Specifications & highlights",
              " ",
              /* @__PURE__ */ jsx("small", { children: "One detail per line; use confirmed model information only" }),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  required: true,
                  value: form.highlights,
                  onChange: (event) => setField("highlights", event.target.value),
                  placeholder: "Confirm model-specific equipment with supplier"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "admin-form__foot", children: [
            /* @__PURE__ */ jsx("p", { children: "Product photos are resized proportionally and compressed before upload. No external image-hosting website is needed." }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                className: "admin-primary",
                type: "submit",
                disabled: saving,
                children: [
                  saving ? "Saving\u2026" : form.id ? "Save product changes" : "Add product",
                  " ",
                  /* @__PURE__ */ jsx(Save, { size: 15 })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
var contactCopy = {
  en: {
    eyebrow: "Interpanco customer care",
    title: "Let\u2019s make the\nright ride simple.",
    intro: "For a scooter question, model details, or an order inquiry, write to the Interpanco team directly.",
    formTitle: "Send a note",
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    phonePlaceholder: "+212 \u2026",
    topic: "Topic",
    message: "Your message",
    submit: "Send to Interpanco",
    sent: "Message received.",
    sentNote: "Your note has reached the Interpanco team. We\u2019ll help confirm the model and details you asked about.",
    back: "Back to scooters",
    priceInquiry: "Price and availability",
    priceMessage: (name) => `Please confirm the current price and availability of ${name}.`,
    partInquiry: "Spare parts and compatibility",
    partMessage: (part, name) => `Please confirm whether the ${part} fits my ${name ?? "scooter"} and whether it is currently available.`,
    topics: [
      "Order question",
      "Price and availability",
      "Model specifications",
      "Battery and riding care",
      "General inquiry",
      "Spare parts and compatibility"
    ]
  },
  fr: {
    eyebrow: "Service client Interpanco",
    title: "Choisissons\nle bon trajet.",
    intro: "Pour une question sur une trottinette, les d\xE9tails d\u2019un mod\xE8le ou une commande, \xE9crivez directement \xE0 l\u2019\xE9quipe Interpanco.",
    formTitle: "Envoyer un message",
    name: "Nom complet",
    email: "Adresse e-mail",
    phone: "Num\xE9ro de t\xE9l\xE9phone",
    phonePlaceholder: "+212 \u2026",
    topic: "Sujet",
    message: "Votre message",
    submit: "Envoyer \xE0 Interpanco",
    sent: "Message re\xE7u.",
    sentNote: "Votre message est arriv\xE9 chez Interpanco. Nous vous aiderons \xE0 confirmer le mod\xE8le et les d\xE9tails demand\xE9s.",
    back: "Retour aux trottinettes",
    priceInquiry: "Prix et disponibilit\xE9",
    priceMessage: (name) => `Veuillez confirmer le prix actuel et la disponibilit\xE9 de ${name}.`,
    partInquiry: "Pi\xE8ces d\xE9tach\xE9es et compatibilit\xE9",
    partMessage: (part, name) => `Veuillez confirmer si la pi\xE8ce ${part} est compatible avec ma trottinette ${name ?? ""} et si elle est actuellement disponible.`,
    topics: [
      "Question de commande",
      "Prix et disponibilit\xE9",
      "Sp\xE9cifications du mod\xE8le",
      "Batterie et conduite",
      "Demande g\xE9n\xE9rale",
      "Pi\xE8ces d\xE9tach\xE9es et compatibilit\xE9"
    ]
  },
  ar: {
    eyebrow: "\u062E\u062F\u0645\u0629 \u0639\u0645\u0644\u0627\u0621 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    title: "\u0644\u0646\u062C\u0639\u0644 \u0627\u062E\u062A\u064A\u0627\u0631\n\u0627\u0644\u0645\u0634\u0648\u0627\u0631 \u0623\u0633\u0647\u0644.",
    intro: "\u0644\u0633\u0624\u0627\u0644 \u0639\u0646 \u0633\u0643\u0648\u062A\u0631 \u0623\u0648 \u062A\u0641\u0627\u0635\u064A\u0644 \u0637\u0631\u0627\u0632 \u0623\u0648 \u0637\u0644\u0628\u060C \u0627\u0643\u062A\u0628 \u0645\u0628\u0627\u0634\u0631\u0629 \u0625\u0644\u0649 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648.",
    formTitle: "\u0623\u0631\u0633\u0644 \u0631\u0633\u0627\u0644\u0629",
    name: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",
    email: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
    phone: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",
    phonePlaceholder: "+212 \u2026",
    topic: "\u0627\u0644\u0645\u0648\u0636\u0648\u0639",
    message: "\u0631\u0633\u0627\u0644\u062A\u0643",
    submit: "\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    sent: "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0631\u0633\u0627\u0644\u062A\u0643.",
    sentNote: "\u0648\u0635\u0644\u062A \u0631\u0633\u0627\u0644\u062A\u0643 \u0625\u0644\u0649 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648. \u0633\u0646\u0633\u0627\u0639\u062F\u0643 \u0641\u064A \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u064A \u062A\u0633\u0623\u0644 \u0639\u0646\u0647\u0627.",
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    priceInquiry: "\u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u062A\u0648\u0641\u0631",
    priceMessage: (name) => `\u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u062D\u0627\u0644\u064A \u0648\u0645\u062F\u0649 \u062A\u0648\u0641\u0631 ${name}.`,
    partInquiry: "\u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0648\u0627\u0644\u062A\u0648\u0627\u0641\u0642",
    partMessage: (part, name) => `\u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0627\u0641\u0642 \u0642\u0637\u0639\u0629 ${part} \u0645\u0639 ${name ?? "\u0627\u0644\u0633\u0643\u0648\u062A\u0631"} \u0648\u0645\u062F\u0649 \u062A\u0648\u0641\u0631\u0647\u0627 \u062D\u0627\u0644\u064A\u0627\u064B.`,
    topics: [
      "\u0633\u0624\u0627\u0644 \u0639\u0646 \u0637\u0644\u0628",
      "\u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u062A\u0648\u0641\u0631",
      "\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0637\u0631\u0627\u0632",
      "\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0642\u064A\u0627\u062F\u0629",
      "\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0627\u0645",
      "\u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0648\u0627\u0644\u062A\u0648\u0627\u0641\u0642"
    ]
  }
};
function Contact() {
  const { locale, direction } = useLocale();
  const copy2 = contactCopy[locale];
  const { products } = useManagedCatalog();
  const search = useSearch();
  const query = new URLSearchParams(search);
  const productSlug = query.get("product");
  const partFamily = query.get("part");
  const inquiryProduct = productSlug ? (partFamily ? partsFinderModels(products) : products).find(
    (product) => product.slug === productSlug
  ) : void 0;
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(
    () => partFamily ? copy2.partInquiry : inquiryProduct ? copy2.priceInquiry : copy2.topics[0]
  );
  const [message, setMessage] = useState(
    () => partFamily ? copy2.partMessage(partFamily, inquiryProduct?.name) : inquiryProduct ? copy2.priceMessage(inquiryProduct.name) : ""
  );
  const submit = trpc.contact.submit.useMutation({
    onSuccess: () => setSent(true)
  });
  useEffect(() => {
    if (partFamily) {
      setTopic(copy2.partInquiry);
      setMessage(copy2.partMessage(partFamily, inquiryProduct?.name));
    } else if (inquiryProduct) {
      setTopic(copy2.priceInquiry);
      setMessage(copy2.priceMessage(inquiryProduct.name));
    } else {
      setTopic(copy2.topics[0]);
      setMessage("");
    }
  }, [copy2, inquiryProduct?.slug, inquiryProduct?.name, partFamily]);
  const isArabic = locale === "ar";
  const isFrench = locale === "fr";
  return /* @__PURE__ */ jsxs("div", { className: "contact-page", dir: direction, children: [
    /* @__PURE__ */ jsxs("div", { className: "contact-page__bar", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 14 }),
        " ",
        copy2.back
      ] }),
      /* @__PURE__ */ jsx("span", { children: isArabic ? "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u062A\u0627\u062D" : isFrench ? "Paiement \xE0 la livraison disponible" : "Cash on Delivery available" }),
      /* @__PURE__ */ jsx("span", { children: "Interpanco / Contact" })
    ] }),
    /* @__PURE__ */ jsxs("header", { className: "contact-page__nav", children: [
      /* @__PURE__ */ jsx(Link, { href: "/", className: "contact-page__brand", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
      /* @__PURE__ */ jsxs("nav", { children: [
        /* @__PURE__ */ jsx(Link, { href: "/#shop", children: isArabic ? "\u0627\u0644\u0645\u062A\u062C\u0631" : isFrench ? "Boutique" : "Shop" }),
        /* @__PURE__ */ jsx(Link, { href: "/#story", children: isArabic ? "\u0639\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : isFrench ? "\xC0 propos d\u2019Interpanco" : "About Interpanco" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { className: "contact-page__main", children: [
      /* @__PURE__ */ jsxs("section", { className: "contact-page__intro", children: [
        /* @__PURE__ */ jsx("p", { className: "detail-kicker", children: copy2.eyebrow }),
        /* @__PURE__ */ jsx("h1", { children: copy2.title.split("\n").map((line) => /* @__PURE__ */ jsxs("span", { children: [
          line,
          /* @__PURE__ */ jsx("br", {})
        ] }, line)) }),
        /* @__PURE__ */ jsx("p", { children: copy2.intro }),
        /* @__PURE__ */ jsxs("div", { className: "contact-page__notes", children: [
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx(Mail, { size: 18 }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("b", { children: isArabic ? "\u0631\u0633\u0627\u0644\u0629 \u0645\u0628\u0627\u0634\u0631\u0629" : isFrench ? "Message direct" : "Direct message" }),
              /* @__PURE__ */ jsx("span", { children: isArabic ? "\u062A\u0635\u0644 \u0631\u0633\u0627\u0644\u062A\u0643 \u0625\u0644\u0649 \u0645\u0643\u062A\u0628 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648." : isFrench ? "Votre message arrive directement au bureau Interpanco." : "Your note reaches the Interpanco desk directly." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx(MessageSquareText, { size: 18 }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("b", { children: isArabic ? "\u0631\u062F \u0645\u062F\u0631\u0648\u0633" : isFrench ? "R\xE9ponse attentive" : "A considered reply" }),
              /* @__PURE__ */ jsx("span", { children: isArabic ? "\u0623\u0636\u0641 \u0631\u0642\u0645 \u0637\u0644\u0628\u0643 \u0625\u0630\u0627 \u0643\u0646\u062A \u062A\u0633\u0623\u0644 \u0639\u0646 \u0637\u0644\u0628 \u0642\u0627\u0626\u0645." : isFrench ? "Ajoutez votre r\xE9f\xE9rence si votre message concerne une commande." : "Include an order reference if your note concerns an existing request." })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("section", { className: "contact-page__form-card", children: sent ? /* @__PURE__ */ jsxs("div", { className: "contact-page__success", children: [
        /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Check, { size: 20 }) }),
        /* @__PURE__ */ jsx("h2", { children: copy2.sent }),
        /* @__PURE__ */ jsx("p", { children: copy2.sentNote }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setSent(false), children: [
          copy2.formTitle,
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }) : /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: (event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            submit.mutate({
              customerName: String(form.get("customerName") ?? ""),
              email: String(form.get("email") ?? ""),
              phone: String(form.get("phone") ?? ""),
              topic: String(form.get("topic") ?? ""),
              message: String(form.get("message") ?? "")
            });
          },
          children: [
            /* @__PURE__ */ jsxs("p", { className: "contact-page__form-title", children: [
              /* @__PURE__ */ jsx(Send, { size: 15 }),
              " ",
              copy2.formTitle
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              copy2.name,
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  name: "customerName",
                  placeholder: copy2.name,
                  autoComplete: "name"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              copy2.email,
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: true,
                  type: "email",
                  name: "email",
                  placeholder: "name@example.com",
                  autoComplete: "email"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              copy2.phone,
              /* @__PURE__ */ jsx(
                "input",
                {
                  required: Boolean(partFamily),
                  type: "tel",
                  name: "phone",
                  placeholder: copy2.phonePlaceholder,
                  autoComplete: "tel",
                  maxLength: 40,
                  dir: "ltr"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              copy2.topic,
              /* @__PURE__ */ jsx(
                "select",
                {
                  name: "topic",
                  value: topic,
                  onChange: (event) => setTopic(event.target.value),
                  children: copy2.topics.map((item) => /* @__PURE__ */ jsx("option", { children: item }, item))
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              copy2.message,
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  required: true,
                  name: "message",
                  rows: 6,
                  value: message,
                  onChange: (event) => setMessage(event.target.value),
                  placeholder: isArabic ? "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643 \u0647\u0646\u0627" : isFrench ? "\xC9crivez votre message ici" : "Write your message here"
                }
              )
            ] }),
            submit.error && /* @__PURE__ */ jsx("p", { className: "contact-page__error", role: "alert", children: submit.error.message }),
            /* @__PURE__ */ jsxs("button", { type: "submit", disabled: submit.isPending, children: [
              submit.isPending ? "\u2026" : copy2.submit,
              " ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
            ] })
          ]
        }
      ) })
    ] })
  ] });
}
var WHATSAPP_CONTACT_URL = "https://wa.me/saadpan";
var BISON_REFERENCE_PHOTO = "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EJkqsUGYtPuAxksd.jpg";
var BISON_REFERENCE_PARTS = [
  {
    "id": "roue-avant-complete-ecoxtrem-bison",
    "name": "Roue avant compl\xE8te Ecoxtrem Bison \u2014 jante 3 branches, pneu 85/65-6,5 mont\xE9",
    "family": "wheels",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/uAYqamVIKQlerCSO.webp",
    "sourceUrl": "https://lupeo.fr/produit/roue-avant-complete-ecoxtrem-bison/"
  },
  {
    "id": "levier-de-frein-sonnette-ecoxtrem-bison",
    "name": "Levier de frein \xE0 sonnette Ecoxtrem Bison \u2014 161 mm, connecteur plat 2 broches",
    "family": "brakes",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/jpVKDnJIPrFCxoHZ.webp",
    "sourceUrl": "https://lupeo.fr/produit/levier-de-frein-sonnette-ecoxtrem-bison/"
  },
  {
    "id": "levier-de-frein-ecoxtrem-bison",
    "name": "Levier de frein Ecoxtrem Bison \u2014 175 mm, tendeur et capteur, connecteur rond \xE9tanche",
    "family": "brakes",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/BbgYlrlUmqAaaeYr.webp",
    "sourceUrl": "https://lupeo.fr/produit/levier-de-frein-ecoxtrem-bison/"
  },
  {
    "id": "bras-de-fourche-ecoxtrem-bison",
    "name": "Bras de fourche Ecoxtrem Bison \u2014 gauche, droit ou la paire, 345 mm",
    "family": "suspension",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/MGsTMFxlcDWJyOrc.webp",
    "sourceUrl": "https://lupeo.fr/produit/bras-de-fourche-ecoxtrem-bison/"
  },
  {
    "id": "amortisseurs-avant-ecoxtrem-bison-rouges",
    "name": "Amortisseurs avant Ecoxtrem Bison rouges \u2014 la paire, entraxe 127 mm",
    "family": "suspension",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/PHXNJcwnknkPOSiV.webp",
    "sourceUrl": "https://lupeo.fr/produit/amortisseurs-avant-ecoxtrem-bison-rouges/"
  },
  {
    "id": "amortisseurs-avant-ecoxtrem-bison-bleus",
    "name": "Amortisseurs avant Ecoxtrem Bison bleus \u2014 la paire, entraxe 127 mm",
    "family": "suspension",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/BrXgPVZJWtpBOzgE.webp",
    "sourceUrl": "https://lupeo.fr/produit/amortisseurs-avant-ecoxtrem-bison-bleus/"
  },
  {
    "id": "tringle-garde-boue-ecoxtrem-bison",
    "name": "Tringle de garde-boue Ecoxtrem Bison \u2014 arceau 160 mm, bague et collier fournis",
    "family": "bodywork",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/UbVIjPgaqIvqeoWQ.webp",
    "sourceUrl": "https://lupeo.fr/produit/tringle-garde-boue-ecoxtrem-bison/"
  },
  {
    "id": "support-garde-boue-avant-droit-ecoxtrem-bison",
    "name": "Support de garde-boue avant droit Ecoxtrem Bison \u2014 148 mm, entraxe 27 mm",
    "family": "bodywork",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/jiifWdGUhXNYcdlP.webp",
    "sourceUrl": "https://lupeo.fr/produit/support-garde-boue-avant-droit-ecoxtrem-bison/"
  },
  {
    "id": "support-garde-boue-avant-gauche-ecoxtrem-bison",
    "name": "Support de garde-boue avant gauche Ecoxtrem Bison \u2014 148 mm, entraxe 27 mm",
    "family": "bodywork",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EHpRgPnobNnlmFLY.webp",
    "sourceUrl": "https://lupeo.fr/produit/support-garde-boue-avant-gauche-ecoxtrem-bison/"
  },
  {
    "id": "garde-boue-avant-ecoxtrem-bison",
    "name": "Garde-boue avant Ecoxtrem Bison \u2014 carter court, visserie inox fournie",
    "family": "bodywork",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/ZUVtwEVEZhktZQIT.webp",
    "sourceUrl": "https://lupeo.fr/produit/garde-boue-avant-ecoxtrem-bison/"
  },
  {
    "id": "garde-boue-arriere-ecoxtrem-bison",
    "name": "Garde-boue arri\xE8re Ecoxtrem Bison \u2014 carter large avec logement de feu",
    "family": "bodywork",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/moNGAFWozxDivUDI.webp",
    "sourceUrl": "https://lupeo.fr/produit/garde-boue-arriere-ecoxtrem-bison/"
  },
  {
    "id": "bequille-ecoxtrem-bison",
    "name": "B\xE9quille Ecoxtrem Bison \u2014 150 mm, ressort de rappel et visserie inox",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/squYcmNhYmVbxbpY.webp",
    "sourceUrl": "https://lupeo.fr/produit/bequille-ecoxtrem-bison/"
  },
  {
    "id": "chape-de-pliage-ecoxtrem-bison",
    "name": "Chape de pliage Ecoxtrem Bison \u2014 pi\xE8ce de fixation du m\xE2t, deux per\xE7ages",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/RWXqxoshxzLNhjLw.webp",
    "sourceUrl": "https://lupeo.fr/produit/chape-de-pliage-ecoxtrem-bison/"
  },
  {
    "id": "levier-blocage-pliage-ecoxtrem-bison",
    "name": "Levier de blocage du pliage Ecoxtrem Bison \u2014 143 mm, anneau rouge, ressort et platine",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/GvpMxwpFhYMoKJQH.webp",
    "sourceUrl": "https://lupeo.fr/produit/levier-blocage-pliage-ecoxtrem-bison/"
  },
  {
    "id": "jeu-de-direction-ecoxtrem-bison",
    "name": "Jeu de direction Ecoxtrem Bison \u2014 cuvette, roulement et bague",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/QwoAzvrWEdUYbKRG.webp",
    "sourceUrl": "https://lupeo.fr/produit/jeu-de-direction-ecoxtrem-bison/"
  },
  {
    "id": "pivot-de-direction-ecoxtrem-bison",
    "name": "Pivot de direction Ecoxtrem Bison \u2014 tube filet\xE9 150 mm, \xD8 30 mm",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/YkFKDQpObryvUnAv.webp",
    "sourceUrl": "https://lupeo.fr/produit/pivot-de-direction-ecoxtrem-bison/"
  },
  {
    "id": "bloc-de-pliage-ecoxtrem-bison",
    "name": "Bloc de pliage Ecoxtrem Bison \u2014 cartouche de direction compl\xE8te, axe et visserie fournis",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/wAYQIUSVrqpPPSly.webp",
    "sourceUrl": "https://lupeo.fr/produit/bloc-de-pliage-ecoxtrem-bison/"
  },
  {
    "id": "mat-ecoxtrem-bison",
    "name": "M\xE2t Ecoxtrem Bison \u2014 colonne de direction 69 cm, charni\xE8re soud\xE9e, livr\xE9 nu",
    "family": "frame",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/dyJSgTxKacMfSmzo.webp",
    "sourceUrl": "https://lupeo.fr/produit/mat-ecoxtrem-bison/"
  },
  {
    "id": "batterie-ecoxtrem-bison-48v-13ah",
    "name": "Batterie Ecoxtrem Bison \u2014 48 V 13 Ah, 624 Wh, bo\xEEtier 385 mm, connecteur XT60",
    "family": "battery",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/PlLJgSRwqVkDqJqw.webp",
    "sourceUrl": "https://lupeo.fr/produit/batterie-ecoxtrem-bison-48v-13ah/"
  },
  {
    "id": "faisceau-communication-ecoxtrem-bison",
    "name": "Faisceau de communication Ecoxtrem Bison \u2014 162 cm, quatre prises \xE9tanches",
    "family": "wiring",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EBGqwwIGwhPByrAZ.webp",
    "sourceUrl": "https://lupeo.fr/produit/faisceau-communication-ecoxtrem-bison/"
  },
  {
    "id": "controleur-ecoxtrem-bison-48v-18a",
    "name": "Contr\xF4leur Ecoxtrem Bison \u2014 48 V 18 A, pilotage FOC, coupure basse \xE0 38 V",
    "family": "controller",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/eoLuyKxUHPZFUUYZ.webp",
    "sourceUrl": "https://lupeo.fr/produit/controleur-ecoxtrem-bison-48v-18a/"
  },
  {
    "id": "moteur-roue-arriere-ecoxtrem-bison",
    "name": "Moteur-roue arri\xE8re Ecoxtrem Bison 800 W 48 V",
    "family": "motor",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/gIjtceovSZMtSEOu.webp",
    "sourceUrl": "https://lupeo.fr/produit/moteur-roue-arriere-ecoxtrem-bison/"
  },
  {
    "id": "levier-frein-ecran-lcd-ecoxtrem-bison",
    "name": "Levier de frein \xE0 \xE9cran LCD Ecoxtrem Bison \u2014 165 mm, commodo int\xE9gr\xE9, collier 22 mm",
    "family": "display",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/SaqLjEVVjjGnzFYR.webp",
    "sourceUrl": "https://lupeo.fr/produit/levier-frein-ecran-lcd-ecoxtrem-bison/"
  },
  {
    "id": "poignees-ecoxtrem-bison",
    "name": "Poign\xE9es Ecoxtrem Bison \u2014 la paire, caoutchouc nervur\xE9 \xE0 bague de serrage",
    "family": "handlebar",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/qTWaIkTyKQKXcVAa.webp",
    "sourceUrl": "https://lupeo.fr/produit/poignees-ecoxtrem-bison/"
  },
  {
    "id": "contacteur-a-cle-ecoxtrem-bison",
    "name": "Contacteur \xE0 cl\xE9 Ecoxtrem Bison \u2014 barillet, deux cl\xE9s et connecteur \xE9tanche",
    "family": "handlebar",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/aomrvCaNPueKjctd.webp",
    "sourceUrl": "https://lupeo.fr/produit/contacteur-a-cle-ecoxtrem-bison/"
  },
  {
    "id": "gachette-accelerateur-ecoxtrem-bison",
    "name": "G\xE2chette d'acc\xE9l\xE9rateur Ecoxtrem Bison \u2014 collier 23 mm, connecteur \xE9tanche 3 broches",
    "family": "handlebar",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/TzLhKmJFOaTEPdkz.webp",
    "sourceUrl": "https://lupeo.fr/produit/gachette-accelerateur-ecoxtrem-bison/"
  },
  {
    "id": "bandeau-lumineux-ecoxtrem-bison",
    "name": "Bandeau lumineux Ecoxtrem Bison \u2014 ruban souple rouge 40 cm, 50 \xE0 72 V",
    "family": "lights",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/zJOZtPQvKajXDYVO.webp",
    "sourceUrl": "https://lupeo.fr/produit/bandeau-lumineux-ecoxtrem-bison/"
  },
  {
    "id": "feu-arriere-ecoxtrem-bison",
    "name": "Feu arri\xE8re Ecoxtrem Bison \u2014 catadioptre lumineux, c\xE2ble 43 cm, 5 \xE0 72 V",
    "family": "lights",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/ByevYGDYgEvGvWEi.webp",
    "sourceUrl": "https://lupeo.fr/produit/feu-arriere-ecoxtrem-bison/"
  },
  {
    "id": "phare-avant-double-ecoxtrem-bison",
    "name": "Phare avant double Ecoxtrem Bison \u2014 deux optiques orientables, c\xE2ble 90 cm",
    "family": "lights",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/cbhahMEUqEZdQOML.webp",
    "sourceUrl": "https://lupeo.fr/produit/phare-avant-double-ecoxtrem-bison/"
  },
  {
    "id": "reflecteur-ecoxtrem-bison",
    "name": "R\xE9flecteur Ecoxtrem Bison \u2014 catadioptre orange \xD8 44 mm, tige et \xE9crou fournis",
    "family": "lights",
    "image": "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/lHFvxsTwAAEgeQGi.webp",
    "sourceUrl": "https://lupeo.fr/produit/reflecteur-ecoxtrem-bison/"
  }
];
var zones = [
  { id: "rolling", icon: CircleDot, en: "Tires & wheels", fr: "Pneus & roues", ar: "\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0639\u062C\u0644\u0627\u062A" },
  { id: "braking", icon: ShieldCheck, en: "Brakes & suspension", fr: "Freinage & suspensions", ar: "\u0627\u0644\u0641\u0631\u0627\u0645\u0644 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0642" },
  { id: "frame", icon: Wrench, en: "Steering & folding", fr: "Direction & pliage", ar: "\u0627\u0644\u062A\u0648\u062C\u064A\u0647 \u0648\u0627\u0644\u0637\u064A" },
  { id: "electrical", icon: Bolt, en: "Battery & controller", fr: "Batterie & contr\xF4leur", ar: "\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0648\u062D\u062F\u0629 \u0627\u0644\u062A\u062D\u0643\u0645" },
  { id: "controls", icon: Gauge, en: "Controls & display", fr: "Commandes et \xE9cran", ar: "\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u062A\u062D\u0643\u0645 \u0648\u0627\u0644\u0634\u0627\u0634\u0629" },
  { id: "lighting", icon: Lightbulb, en: "Lighting & visibility", fr: "\xC9clairage et visibilit\xE9", ar: "\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u0627\u0644\u0631\u0624\u064A\u0629" }
];
var families = [
  { id: "wheels", zone: "rolling", icon: CircleDot, en: "Wheels & rims", fr: "Roues & jantes", ar: "\u0627\u0644\u0639\u062C\u0644\u0627\u062A \u0648\u0627\u0644\u062C\u0646\u0648\u0637" },
  { id: "brakes", zone: "braking", icon: ShieldCheck, en: "Brakes", fr: "Freins", ar: "\u0627\u0644\u0641\u0631\u0627\u0645\u0644" },
  { id: "suspension", zone: "braking", icon: Cog, en: "Suspension & shock absorbers", fr: "Suspensions & amortisseurs", ar: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0648\u0645\u0645\u062A\u0635\u0627\u062A \u0627\u0644\u0635\u062F\u0645\u0627\u062A" },
  { id: "bodywork", zone: "frame", icon: PackageSearch, en: "Bodywork & plastics", fr: "Carrosserie & plastiques", ar: "\u0627\u0644\u063A\u0637\u0627\u0621 \u0648\u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629" },
  { id: "frame", zone: "frame", icon: Wrench, en: "Folding & frame", fr: "Pliage & ch\xE2ssis", ar: "\u0627\u0644\u0637\u064A \u0648\u0627\u0644\u0647\u064A\u0643\u0644" },
  { id: "battery", zone: "electrical", icon: BatteryCharging, en: "Batteries", fr: "Batteries", ar: "\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0627\u062A" },
  { id: "wiring", zone: "electrical", icon: Cable, en: "Wiring & connectors", fr: "C\xE2blage et connecteurs", ar: "\u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u0648\u0627\u0644\u0645\u0648\u0635\u0644\u0627\u062A" },
  { id: "controller", zone: "electrical", icon: Cpu, en: "Controllers", fr: "Contr\xF4leurs", ar: "\u0648\u062D\u062F\u0627\u062A \u0627\u0644\u062A\u062D\u0643\u0645" },
  { id: "motor", zone: "electrical", icon: Cog, en: "Motors", fr: "Moteurs", ar: "\u0627\u0644\u0645\u062D\u0631\u0643\u0627\u062A" },
  { id: "display", zone: "controls", icon: Gauge, en: "Display & dashboard", fr: "\xC9cran et tableau de bord", ar: "\u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u0644\u0648\u062D\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629" },
  { id: "handlebar", zone: "controls", icon: Cog, en: "Handlebar & switches", fr: "Guidon et commandes", ar: "\u0627\u0644\u0645\u0642\u0648\u062F \u0648\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062A\u062D\u0643\u0645" },
  { id: "lights", zone: "lighting", icon: Lightbulb, en: "Lights & reflectors", fr: "Feux et r\xE9flecteurs", ar: "\u0627\u0644\u0623\u0636\u0648\u0627\u0621 \u0648\u0627\u0644\u0639\u0627\u0643\u0633\u0627\u062A" }
];
var copy$4 = {
  en: {
    back: "Back to scooters",
    shop: "Shop scooters",
    contact: "Contact",
    crumb: "Parts finder",
    eyebrow: "INTERPANCO \xB7 AFTER-SALES",
    title: "Find the right part.",
    titleAccent: "For your ride.",
    intro: "Choose your scooter, then tell us which area or part you\u2019re looking for. Our team will check compatibility and current availability with you.",
    chooseModel: "Your scooter model",
    modelHint: "Select the exact model shown on your product page.",
    modelCount: "models in the Interpanco catalog",
    finderLabel: "PARTS FINDER",
    notice: "We confirm each part individually",
    noticeBody: "Parts, compatibility, and availability have not yet been verified in the online catalog. Send us a request and Interpanco will check before you order.",
    selectorTitle: "Where do you need a part?",
    selectorIntro: "Select a zone on the scooter or choose one below.",
    families: "Browse part families",
    partCount: "part families",
    allParts: "All families",
    inquiryTitle: "Ask about this part",
    inquiryBody: "We don\u2019t show unverified parts or prices. Ask Interpanco to confirm whether this part fits your selected model and is currently available.",
    referenceNotice: "Reference photos only\u2014not confirmed fitment, stock or pricing for this exact 800W or 1000W model. Ask Interpanco to verify the version and availability before ordering.",
    ask: "Ask Interpanco",
    model: "Selected model",
    noModel: "No scooter models are available right now.",
    compatibility: "Compatibility note",
    compatibilityBody: "Model names and appearances can be similar while fittings differ. Please provide your scooter\u2019s exact model and version; our team will confirm compatibility before any purchase.",
    help: "Not sure which part?",
    helpBody: "Describe the issue and share a photo in your message. We\u2019ll help identify what to check.",
    selectModel: "Select a model",
    noImage: "Product photo unavailable",
    zoneLabels: ["Wheels", "Brakes", "Frame", "Electrical", "Controls", "Lights"]
  },
  fr: {
    back: "Retour aux trottinettes",
    shop: "Voir les trottinettes",
    contact: "Contact",
    crumb: "Trouver mes pi\xE8ces",
    eyebrow: "INTERPANCO \xB7 SERVICE APR\xC8S-VENTE",
    title: "Trouvez la bonne pi\xE8ce.",
    titleAccent: "Pour votre trajet.",
    intro: "Choisissez votre trottinette, puis indiquez la zone ou la pi\xE8ce recherch\xE9e. Notre \xE9quipe v\xE9rifiera avec vous la compatibilit\xE9 et la disponibilit\xE9 actuelle.",
    chooseModel: "Votre mod\xE8le de trottinette",
    modelHint: "S\xE9lectionnez le mod\xE8le exact indiqu\xE9 sur sa fiche produit.",
    modelCount: "mod\xE8les au catalogue Interpanco",
    finderLabel: "TROUVER MES PI\xC8CES",
    notice: "Chaque pi\xE8ce est confirm\xE9e individuellement",
    noticeBody: "Les pi\xE8ces, leur compatibilit\xE9 et leur disponibilit\xE9 ne sont pas encore v\xE9rifi\xE9es dans le catalogue en ligne. Envoyez-nous une demande : Interpanco v\xE9rifiera avant toute commande.",
    selectorTitle: "Quelle pi\xE8ce voulez-vous remplacer ?",
    selectorIntro: "Choisissez une zone sur la trottinette ou dans la liste ci-dessous.",
    families: "Parcourir les familles de pi\xE8ces",
    partCount: "familles de pi\xE8ces",
    allParts: "Toutes les familles",
    inquiryTitle: "Demander cette pi\xE8ce",
    inquiryBody: "Nous n\u2019affichons pas de pi\xE8ces ni de prix non v\xE9rifi\xE9s. Demandez \xE0 Interpanco de confirmer la compatibilit\xE9 avec votre mod\xE8le et la disponibilit\xE9 actuelle.",
    referenceNotice: "Photos de r\xE9f\xE9rence uniquement : compatibilit\xE9, stock et prix non confirm\xE9s pour ces versions 800W ou 1000W. Interpanco v\xE9rifiera le mod\xE8le exact et la disponibilit\xE9 avant toute commande.",
    ask: "Demander \xE0 Interpanco",
    model: "Mod\xE8le s\xE9lectionn\xE9",
    noModel: "Aucun mod\xE8le de trottinette n\u2019est disponible pour le moment.",
    compatibility: "\xC0 propos de la compatibilit\xE9",
    compatibilityBody: "Deux mod\xE8les peuvent se ressembler sans avoir les m\xEAmes fixations. Indiquez le nom exact et la version de votre trottinette ; notre \xE9quipe v\xE9rifiera la compatibilit\xE9 avant tout achat.",
    help: "Vous ne savez pas quelle pi\xE8ce choisir ?",
    helpBody: "D\xE9crivez le probl\xE8me et joignez une photo \xE0 votre message. Nous vous aiderons \xE0 identifier les points \xE0 v\xE9rifier.",
    selectModel: "Choisir un mod\xE8le",
    noImage: "Photo produit indisponible",
    zoneLabels: ["Roues", "Freins", "Ch\xE2ssis", "\xC9lectrique", "Commandes", "\xC9clairage"]
  },
  ar: {
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    shop: "\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A",
    contact: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
    crumb: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639",
    eyebrow: "\u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \xB7 \u062E\u062F\u0645\u0629 \u0645\u0627 \u0628\u0639\u062F \u0627\u0644\u0628\u064A\u0639",
    title: "\u0627\u0639\u062B\u0631 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.",
    titleAccent: "\u0644\u0633\u0643\u0648\u062A\u0631\u0643.",
    intro: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u062B\u0645 \u062D\u062F\u0651\u062F \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0623\u0648 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u062A\u064A \u062A\u0628\u062D\u062B \u0639\u0646\u0647\u0627. \u0633\u064A\u062A\u062D\u0642\u0642 \u0641\u0631\u064A\u0642\u0646\u0627 \u0645\u0646 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0627\u0644\u062D\u0627\u0644\u064A \u0645\u0639\u0643.",
    chooseModel: "\u0637\u0631\u0627\u0632 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    modelHint: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u062F\u0642\u064A\u0642 \u0643\u0645\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C.",
    modelCount: "\u0637\u0631\u0627\u0632\u0627\u062A \u0641\u064A \u0643\u062A\u0627\u0644\u0648\u062C \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    finderLabel: "\u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639",
    notice: "\u0646\u0624\u0643\u062F \u0643\u0644 \u0642\u0637\u0639\u0629 \u0639\u0644\u0649 \u062D\u062F\u0629",
    noticeBody: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0628\u0639\u062F \u0645\u0646 \u0627\u0644\u0642\u0637\u0639 \u0623\u0648 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0623\u0648 \u0627\u0644\u062A\u0648\u0641\u0631 \u0641\u064A \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A. \u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0627\u064B \u0648\u0633\u064A\u062A\u062D\u0642\u0642 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    selectorTitle: "\u0623\u064A\u0646 \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0642\u0637\u0639\u0629\u061F",
    selectorIntro: "\u0627\u062E\u062A\u0631 \u0645\u0646\u0637\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0623\u0648 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0623\u062F\u0646\u0627\u0647.",
    families: "\u062A\u0635\u0641\u0651\u062D \u0641\u0626\u0627\u062A \u0627\u0644\u0642\u0637\u0639",
    partCount: "\u0641\u0626\u0629 \u0642\u0637\u0639",
    allParts: "\u0643\u0644 \u0627\u0644\u0641\u0626\u0627\u062A",
    inquiryTitle: "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629",
    inquiryBody: "\u0644\u0627 \u0646\u0639\u0631\u0636 \u0642\u0637\u0639\u0627\u064B \u0623\u0648 \u0623\u0633\u0639\u0627\u0631\u0627\u064B \u063A\u064A\u0631 \u0645\u0624\u0643\u062F\u0629. \u0627\u0637\u0644\u0628 \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u062A\u0623\u0643\u064A\u062F \u0645\u0644\u0627\u0621\u0645\u0629 \u0627\u0644\u0642\u0637\u0639\u0629 \u0644\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \u0648\u0645\u062F\u0649 \u062A\u0648\u0641\u0631\u0647\u0627 \u062D\u0627\u0644\u064A\u0627\u064B.",
    referenceNotice: "\u0647\u0630\u0647 \u0635\u0648\u0631 \u0645\u0631\u062C\u0639\u064A\u0629 \u0641\u0642\u0637\u061B \u0644\u0645 \u064A\u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0623\u0648 \u0627\u0644\u0645\u062E\u0632\u0648\u0646 \u0623\u0648 \u0627\u0644\u0633\u0639\u0631 \u0644\u0637\u0631\u0627\u0632\u064A 800W \u06481000W. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0646\u0633\u062E\u0629 \u0648\u0627\u0644\u062A\u0648\u0641\u0631 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    ask: "\u0627\u0633\u0623\u0644 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    model: "\u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u0645\u062D\u062F\u062F",
    noModel: "\u0644\u0627 \u062A\u062A\u0648\u0641\u0631 \u0637\u0631\u0627\u0632\u0627\u062A \u0633\u0643\u0648\u062A\u0631 \u062D\u0627\u0644\u064A\u0627\u064B.",
    compatibility: "\u0645\u0644\u0627\u062D\u0638\u0629 \u062D\u0648\u0644 \u0627\u0644\u062A\u0648\u0627\u0641\u0642",
    compatibilityBody: "\u0642\u062F \u062A\u062A\u0634\u0627\u0628\u0647 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0641\u064A \u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0634\u0643\u0644 \u0645\u0639 \u0627\u062E\u062A\u0644\u0627\u0641 \u0627\u0644\u0645\u062B\u0628\u062A\u0627\u062A. \u064A\u0631\u062C\u0649 \u062A\u0632\u0648\u064A\u062F\u0646\u0627 \u0628\u0627\u0644\u0637\u0631\u0627\u0632 \u0648\u0627\u0644\u0646\u0633\u062E\u0629 \u0628\u062F\u0642\u0629\u061B \u0648\u0633\u064A\u062A\u062D\u0642\u0642 \u0641\u0631\u064A\u0642\u0646\u0627 \u0645\u0646 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621.",
    help: "\u063A\u064A\u0631 \u0645\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0642\u0637\u0639\u0629\u061F",
    helpBody: "\u0627\u0634\u0631\u062D \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0648\u0623\u0631\u0641\u0642 \u0635\u0648\u0631\u0629 \u0641\u064A \u0631\u0633\u0627\u0644\u062A\u0643\u060C \u0648\u0633\u0646\u0633\u0627\u0639\u062F\u0643 \u0641\u064A \u062A\u062D\u062F\u064A\u062F \u0645\u0627 \u064A\u062C\u0628 \u0641\u062D\u0635\u0647.",
    selectModel: "\u0627\u062E\u062A\u0631 \u0637\u0631\u0627\u0632\u0627\u064B",
    noImage: "\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",
    zoneLabels: ["\u0627\u0644\u0639\u062C\u0644\u0627\u062A", "\u0627\u0644\u0641\u0631\u0627\u0645\u0644", "\u0627\u0644\u0647\u064A\u0643\u0644", "\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621", "\u0627\u0644\u062A\u062D\u0643\u0645", "\u0627\u0644\u0625\u0636\u0627\u0621\u0629"]
  }
};
function productPath(slug) {
  return `/trouver-mes-pieces/${encodeURIComponent(slug)}`;
}
function contactPath(product, family, locale) {
  const query = new URLSearchParams({ product: product.slug, part: family[locale], lang: locale });
  return `/contact?${query.toString()}`;
}
function PartsFinder() {
  const [, params] = useRoute("/trouver-mes-pieces/:slug");
  const [location, navigate] = useLocation();
  const { locale, direction } = useLocale();
  const text2 = copy$4[locale];
  const { products } = useManagedCatalog();
  const availableModels = useMemo2(() => partsFinderModels(products), [products]);
  const defaultProduct = availableModels.find((item) => /bison-gt-800w|bison.*800/i.test(`${item.slug} ${item.name}`)) ?? availableModels[0];
  const routeSlug = params?.slug;
  const selectedProduct = (routeSlug ? availableModels.find((item) => item.slug === routeSlug) : defaultProduct) ?? defaultProduct;
  const unknownModel = Boolean(routeSlug && !availableModels.some((item) => item.slug === routeSlug));
  const localizedProduct = selectedProduct;
  const isBisonReference = selectedProduct?.slug === "bison-gt-800w" || selectedProduct?.slug === "bison-gt-1000w";
  const modelPhoto = selectedProduct?.slug === "bison-gt-800w" ? BISON_REFERENCE_PHOTO : selectedProduct?.image;
  const accessories = products.filter((item) => /accessor|accessoire|ملحق/i.test(item.category) && !/preview|illustrative/i.test(item.tag ?? ""));
  const [zoneId, setZoneId] = useState("rolling");
  const [familyId, setFamilyId] = useState("wheels");
  const [showAllFamilies, setShowAllFamilies] = useState(true);
  const [referenceFilter, setReferenceFilter] = useState(null);
  const activeZone = zones.find((zone) => zone.id === zoneId) ?? zones[0];
  const visibleFamilies = showAllFamilies ? families : families.filter((family) => family.zone === zoneId);
  const activeFamily = visibleFamilies.find((family) => family.id === familyId) ?? visibleFamilies[0] ?? families[0];
  const referenceParts = BISON_REFERENCE_PARTS.filter((part) => !referenceFilter || (referenceFilter.startsWith("zone:") ? families.find((family) => family.id === part.family)?.zone === referenceFilter.slice(5) : part.family === referenceFilter));
  const setZone = (id) => {
    setZoneId(id);
    setShowAllFamilies(false);
    setReferenceFilter(`zone:${id}`);
    const nextFamily = families.find((family) => family.zone === id);
    if (nextFamily) setFamilyId(nextFamily.id);
  };
  const selectModel = (slug) => {
    setReferenceFilter(null);
    setShowAllFamilies(true);
    navigate(`${productPath(slug)}?lang=${locale}`);
  };
  const isFinderRoot = location === "/trouver-mes-pieces";
  const modelCount = availableModels.length;
  if (unknownModel || !selectedProduct || !localizedProduct) return /* @__PURE__ */ jsxs("main", { className: "parts-page parts-page--empty", dir: direction, children: [
    /* @__PURE__ */ jsx(Link, { href: "/", className: "parts-brand", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
    /* @__PURE__ */ jsx("p", { children: text2.noModel }),
    /* @__PURE__ */ jsx(Link, { href: "/trouver-mes-pieces", children: text2.back })
  ] });
  return /* @__PURE__ */ jsxs("div", { className: "parts-page", dir: direction, children: [
    /* @__PURE__ */ jsxs("div", { className: "parts-topline", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        " ",
        text2.back
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        "INTERPANCO / ",
        text2.crumb
      ] }),
      /* @__PURE__ */ jsxs(Link, { href: "/contact", children: [
        text2.contact,
        /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("header", { className: "parts-nav", children: [
      /* @__PURE__ */ jsx(Link, { href: "/", className: "parts-brand", "aria-label": "Interpanco home", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Main navigation", children: [
        /* @__PURE__ */ jsx(Link, { href: "/#shop", children: text2.shop }),
        /* @__PURE__ */ jsx(Link, { href: "/trouver-mes-pieces", "aria-current": isFinderRoot ? "page" : void 0, children: text2.crumb }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", children: text2.contact })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsxs("nav", { className: "parts-breadcrumb", "aria-label": locale === "fr" ? "Fil d\u2019Ariane" : locale === "ar" ? "\u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0635\u0641\u062D" : "Breadcrumb", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", children: locale === "fr" ? "Accueil" : locale === "ar" ? "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" : "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { size: 11 }),
        /* @__PURE__ */ jsx(Link, { href: "/trouver-mes-pieces", children: text2.crumb }),
        /* @__PURE__ */ jsx(ChevronRight, { size: 11 }),
        /* @__PURE__ */ jsx("span", { children: selectedProduct.name })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "parts-hero", children: [
        /* @__PURE__ */ jsx("span", { className: "parts-hero__watermark", "aria-hidden": "true", children: isBisonReference ? "BISON" : selectedProduct.name }),
        /* @__PURE__ */ jsxs("div", { className: "parts-hero__copy", children: [
          /* @__PURE__ */ jsxs("p", { className: "parts-kicker", children: [
            /* @__PURE__ */ jsx("span", {}),
            text2.eyebrow
          ] }),
          /* @__PURE__ */ jsx("p", { className: "parts-hero__subtitle", children: locale === "fr" ? "Pi\xE8ces d\xE9tach\xE9es" : locale === "ar" ? "\u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631" : "Spare parts" }),
          /* @__PURE__ */ jsx("h1", { children: selectedProduct.name }),
          /* @__PURE__ */ jsx("p", { className: "parts-hero__intro", children: text2.intro }),
          /* @__PURE__ */ jsxs("a", { href: "#parts-zone-title", className: "parts-hero__action", children: [
            text2.crumb,
            /* @__PURE__ */ jsx(ArrowRight, { size: 17 })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "parts-model-control", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "parts-model", children: text2.chooseModel }),
            /* @__PURE__ */ jsx("select", { id: "parts-model", value: selectedProduct.slug, onChange: (event) => selectModel(event.target.value), children: availableModels.map((model) => /* @__PURE__ */ jsx("option", { value: model.slug, children: model.name }, model.slug)) }),
            /* @__PURE__ */ jsx("small", { children: text2.modelHint })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "parts-proof-row", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("b", { children: String(modelCount).padStart(2, "0") }),
              /* @__PURE__ */ jsx("small", { children: text2.modelCount })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "parts-proof-row__divider" }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("b", { children: String(zones.length).padStart(2, "0") }),
              /* @__PURE__ */ jsx("small", { children: locale === "fr" ? "zones de recherche" : locale === "ar" ? "\u0645\u0646\u0627\u0637\u0642 \u0644\u0644\u0628\u062D\u062B" : "search areas" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "parts-hero__visual", children: [
          /* @__PURE__ */ jsx("div", { className: "parts-hero__orbit", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxs("div", { className: "parts-hero__model-label", children: [
            /* @__PURE__ */ jsx("span", { children: text2.finderLabel }),
            /* @__PURE__ */ jsx("b", { children: localizedProduct.name })
          ] }),
          modelPhoto ? /* @__PURE__ */ jsx("img", { className: "parts-hero__scooter", src: modelPhoto, alt: localizedProduct.name, fetchPriority: "high" }) : /* @__PURE__ */ jsx("div", { className: "parts-hero__no-image", children: text2.noImage }),
          /* @__PURE__ */ jsxs("div", { className: "parts-hero__stat parts-hero__stat--families", children: [
            /* @__PURE__ */ jsx("b", { children: "12" }),
            /* @__PURE__ */ jsx("small", { children: text2.partCount })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "parts-hero__stat parts-hero__stat--zones", children: [
            /* @__PURE__ */ jsx("b", { children: "06" }),
            /* @__PURE__ */ jsx("small", { children: locale === "fr" ? "zones de recherche" : locale === "ar" ? "\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0628\u062D\u062B" : "search zones" })
          ] }),
          isBisonReference && /* @__PURE__ */ jsxs("div", { className: "parts-hero__stat parts-hero__stat--reference", children: [
            /* @__PURE__ */ jsx("b", { children: "30" }),
            /* @__PURE__ */ jsx("small", { children: locale === "fr" ? "rep\xE8res visuels" : locale === "ar" ? "\u0645\u0631\u062C\u0639\u0627\u064B \u0628\u0635\u0631\u064A\u0627\u064B" : "visual references" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "parts-selector", "aria-labelledby": "parts-zone-title", children: [
        /* @__PURE__ */ jsxs("div", { className: "parts-section-heading", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "parts-kicker", children: [
              "01 / ",
              text2.finderLabel
            ] }),
            /* @__PURE__ */ jsx("h2", { id: "parts-zone-title", children: text2.selectorTitle }),
            /* @__PURE__ */ jsx("p", { children: text2.selectorIntro })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "parts-index", children: [
            String(zones.findIndex((zone) => zone.id === zoneId) + 1).padStart(2, "0"),
            " ",
            /* @__PURE__ */ jsx("i", { children: "/ 06" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "parts-zone-layout", children: [
          /* @__PURE__ */ jsxs("div", { className: "parts-scooter-map", "aria-label": text2.selectorTitle, children: [
            /* @__PURE__ */ jsx("div", { className: "parts-map-circle" }),
            /* @__PURE__ */ jsx("img", { src: modelPhoto, alt: "" }),
            zones.map((zone, index2) => {
              const ZoneIcon = zone.icon;
              return /* @__PURE__ */ jsxs("button", { type: "button", className: `parts-hotspot parts-hotspot--${index2 + 1}${zoneId === zone.id ? " is-active" : ""}`, "aria-label": zone[locale], "aria-pressed": zoneId === zone.id, onClick: () => setZone(zone.id), children: [
                /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(ZoneIcon, { size: 17 }) }),
                /* @__PURE__ */ jsx("small", { children: text2.zoneLabels[index2] })
              ] }, zone.id);
            }),
            /* @__PURE__ */ jsxs("div", { className: "parts-map-caption", children: [
              localizedProduct.name,
              " ",
              /* @__PURE__ */ jsx("span", { children: "\xB7" }),
              " ",
              activeZone[locale]
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "parts-zone-list", role: "group", "aria-label": text2.selectorTitle, children: zones.map((zone, index2) => {
            const ZoneIcon = zone.icon;
            return /* @__PURE__ */ jsxs("button", { type: "button", "aria-pressed": zoneId === zone.id, className: zoneId === zone.id ? "is-active" : "", onClick: () => setZone(zone.id), children: [
              /* @__PURE__ */ jsxs("span", { className: "parts-zone-number", children: [
                "0",
                index2 + 1
              ] }),
              /* @__PURE__ */ jsx(ZoneIcon, { size: 19 }),
              /* @__PURE__ */ jsx("span", { children: zone[locale] }),
              /* @__PURE__ */ jsx(ChevronRight, { size: 15 })
            ] }, zone.id);
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "parts-families", "aria-labelledby": "parts-families-title", children: [
        /* @__PURE__ */ jsxs("div", { className: "parts-section-heading parts-section-heading--families", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "parts-kicker", children: [
              "02 / ",
              text2.families
            ] }),
            /* @__PURE__ */ jsx("h2", { id: "parts-families-title", children: text2.families })
          ] }),
          /* @__PURE__ */ jsxs("button", { className: "parts-count", type: "button", "aria-pressed": showAllFamilies && !referenceFilter, onClick: () => {
            setShowAllFamilies(true);
            setReferenceFilter(null);
          }, children: [
            text2.allParts,
            " \xB7 ",
            families.length
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "parts-family-grid", children: visibleFamilies.map((family, index2) => {
          const FamilyIcon = family.icon;
          return /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => {
            setFamilyId(family.id);
            setZoneId(family.zone);
            setReferenceFilter(family.id);
          }, "aria-pressed": activeFamily.id === family.id, className: `parts-family-card${activeFamily.id === family.id ? " is-active" : ""}`, children: [
            /* @__PURE__ */ jsx("span", { className: "parts-family-card__number", children: isBisonReference ? BISON_REFERENCE_PARTS.filter((part) => part.family === family.id).length : String(index2 + 1).padStart(2, "0") }),
            /* @__PURE__ */ jsx(FamilyIcon, { size: 24, strokeWidth: 1.5 }),
            /* @__PURE__ */ jsx("b", { children: family[locale] }),
            /* @__PURE__ */ jsx("span", { className: "parts-family-card__arrow", children: /* @__PURE__ */ jsx(ArrowRight, { size: 15 }) })
          ] }, family.id);
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "parts-inquiry", "aria-live": "polite", children: [
          /* @__PURE__ */ jsx("div", { className: "parts-inquiry__icon", children: /* @__PURE__ */ jsx(PackageSearch, { size: 25 }) }),
          /* @__PURE__ */ jsxs("div", { className: "parts-inquiry__copy", children: [
            /* @__PURE__ */ jsx("p", { className: "parts-kicker", children: text2.inquiryTitle }),
            /* @__PURE__ */ jsxs("h3", { children: [
              activeFamily[locale],
              " ",
              /* @__PURE__ */ jsxs("span", { children: [
                "\xB7 ",
                localizedProduct.name
              ] })
            ] }),
            /* @__PURE__ */ jsx("p", { children: text2.inquiryBody })
          ] }),
          /* @__PURE__ */ jsxs(Link, { href: contactPath(selectedProduct, activeFamily, locale), children: [
            text2.ask,
            /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
          ] })
        ] })
      ] }),
      isBisonReference && /* @__PURE__ */ jsxs("section", { className: "parts-reference", "aria-labelledby": "parts-reference-title", children: [
        /* @__PURE__ */ jsxs("div", { className: "parts-reference__heading", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "parts-kicker", children: [
              "BISON / ",
              locale === "fr" ? "CATALOGUE VISUEL" : locale === "ar" ? "\u0643\u062A\u0627\u0644\u0648\u062C \u0628\u0635\u0631\u064A" : "VISUAL CATALOGUE"
            ] }),
            /* @__PURE__ */ jsx("h2", { id: "parts-reference-title", children: locale === "fr" ? "Les pi\xE8ces de votre Bison" : locale === "ar" ? "\u0642\u0637\u0639 \u0633\u0643\u0648\u062A\u0631 Bison" : "Parts for your Bison" })
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => {
            setReferenceFilter(null);
            setShowAllFamilies(true);
          }, children: [
            locale === "fr" ? "Voir les 30 r\xE9f\xE9rences" : locale === "ar" ? "\u0639\u0631\u0636 30 \u0645\u0631\u062C\u0639\u0627\u064B" : "View all 30 references",
            /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "parts-reference__notice", children: [
          /* @__PURE__ */ jsx(ShieldCheck, { size: 16 }),
          text2.referenceNotice
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "parts-reference__toolbar", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            referenceParts.length,
            " ",
            locale === "fr" ? "r\xE9f\xE9rences affich\xE9es" : locale === "ar" ? "\u0645\u0631\u0627\u062C\u0639 \u0645\u0639\u0631\u0648\u0636\u0629" : "references shown"
          ] }),
          referenceFilter && /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setReferenceFilter(null), children: locale === "fr" ? "Effacer le filtre" : locale === "ar" ? "\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u062A\u0631" : "Clear filter" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "parts-reference__grid", children: referenceParts.map((part) => {
          const family = families.find((item) => item.id === part.family);
          const query = new URLSearchParams({ product: selectedProduct.slug, part: part.name.split(" \u2014 ")[0], lang: locale });
          return /* @__PURE__ */ jsx("article", { className: "parts-reference-card", children: /* @__PURE__ */ jsxs(Link, { href: `/contact?${query.toString()}`, children: [
            /* @__PURE__ */ jsx("div", { className: "parts-reference-card__image", children: /* @__PURE__ */ jsx("img", { src: part.image, alt: part.name, loading: "lazy", decoding: "async" }) }),
            /* @__PURE__ */ jsxs("div", { className: "parts-reference-card__body", children: [
              /* @__PURE__ */ jsx("span", { children: family[locale] }),
              /* @__PURE__ */ jsx("h3", { children: part.name }),
              /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "R\xE9f\xE9rence \xE0 confirmer" : locale === "ar" ? "\u0645\u0631\u062C\u0639 \u064A\u062D\u062A\u0627\u062C \u0644\u0644\u062A\u0623\u0643\u064A\u062F" : "Reference to confirm" }),
              /* @__PURE__ */ jsxs("b", { children: [
                locale === "fr" ? "Demander cette pi\xE8ce" : locale === "ar" ? "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629" : "Ask about this part",
                /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
              ] })
            ] })
          ] }) }, part.id);
        }) })
      ] }),
      /* @__PURE__ */ jsx("section", { className: "parts-accessories", "aria-labelledby": "parts-accessories-title", children: /* @__PURE__ */ jsxs("details", { children: [
        /* @__PURE__ */ jsxs("summary", { children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("small", { children: locale === "fr" ? "\xC0 D\xC9COUVRIR" : locale === "ar" ? "\u0627\u0643\u062A\u0634\u0641" : "EXPLORE" }),
            /* @__PURE__ */ jsx("h2", { id: "parts-accessories-title", children: locale === "fr" ? "Accessoires du catalogue Interpanco" : locale === "ar" ? "\u0645\u0644\u062D\u0642\u0627\u062A \u0643\u062A\u0627\u0644\u0648\u062C \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648" : "Accessories in the Interpanco catalogue" })
          ] }),
          /* @__PURE__ */ jsx(ChevronRight, { size: 22 })
        ] }),
        /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "Uniquement les accessoires d\xE9j\xE0 publi\xE9s dans notre boutique. V\xE9rifiez leur usage et leur compatibilit\xE9 avec l\u2019\xE9quipe Interpanco." : locale === "ar" ? "\u0641\u0642\u0637 \u0627\u0644\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0628\u0627\u0644\u0641\u0639\u0644 \u0641\u064A \u0645\u062A\u062C\u0631\u0646\u0627. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648." : "Only accessories already published in our store. Confirm their intended use and fit with the Interpanco team." }),
        accessories.length ? /* @__PURE__ */ jsx("div", { className: "parts-accessories__grid", children: accessories.map((item) => /* @__PURE__ */ jsxs(Link, { href: `/products/${encodeURIComponent(item.slug)}?lang=${locale}`, children: [
          /* @__PURE__ */ jsx("img", { src: item.image, alt: item.name, loading: "lazy" }),
          /* @__PURE__ */ jsx("b", { children: item.name }),
          /* @__PURE__ */ jsxs("span", { children: [
            text2.shop,
            /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
          ] })
        ] }, item.slug)) }) : /* @__PURE__ */ jsxs(Link, { className: "parts-accessories__empty", href: "/contact", children: [
          text2.ask,
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("section", { className: "parts-guide", "aria-labelledby": "parts-guide-title", children: [
        /* @__PURE__ */ jsx("p", { className: "parts-kicker", children: "DIAGNOSTIC \u2192 PI\xC8CE \u2192 MONTAGE" }),
        /* @__PURE__ */ jsx("h2", { id: "parts-guide-title", children: locale === "fr" ? `Reconna\xEEtre sa ${selectedProduct.name}, et demander la bonne pi\xE8ce` : locale === "ar" ? `\u062D\u062F\u062F \u0637\u0631\u0627\u0632 ${selectedProduct.name} \u0648\u0627\u0637\u0644\u0628 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629` : `Identify your ${selectedProduct.name}, and ask for the right part` }),
        /* @__PURE__ */ jsxs("div", { className: "parts-guide__columns", children: [
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx("h3", { children: locale === "fr" ? "Le mod\xE8le exact, pas seulement le nom" : locale === "ar" ? "\u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u062F\u0642\u064A\u0642\u060C \u0648\u0644\u064A\u0633 \u0627\u0644\u0627\u0633\u0645 \u0641\u0642\u0637" : "The exact model, not just the name" }),
            /* @__PURE__ */ jsx("p", { children: text2.compatibilityBody }),
            /* @__PURE__ */ jsx("h3", { children: locale === "fr" ? "Les cotes qui d\xE9cident, pi\xE8ce par pi\xE8ce" : locale === "ar" ? "\u0627\u0644\u0642\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062D\u062F\u062F \u0627\u0644\u0642\u0637\u0639\u0629" : "Measurements decide which part fits" }),
            /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "Photographiez la pi\xE8ce d\xE9pos\xE9e, ses fixations et la dimension inscrite sur le pneu. Pour les freins, montrez le disque et l\u2019\xE9trier. Pour la direction ou le pliage, comparez l\u2019axe, l\u2019entraxe et le c\xF4t\xE9 gauche ou droit avant de choisir." : locale === "ar" ? "\u0635\u0648\u0651\u0631 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0646\u0642\u0627\u0637 \u062A\u062B\u0628\u064A\u062A\u0647\u0627 \u0648\u0627\u0644\u0642\u064A\u0627\u0633 \u0627\u0644\u0645\u0643\u062A\u0648\u0628 \u0639\u0644\u0649 \u0627\u0644\u0625\u0637\u0627\u0631. \u0623\u0638\u0647\u0631 \u0642\u0631\u0635 \u0627\u0644\u0641\u0631\u0627\u0645\u0644 \u0648\u0627\u0644\u0643\u0627\u0644\u064A\u0628\u0631\u060C \u0648\u0642\u0627\u0631\u0646 \u0645\u062D\u0627\u0648\u0631 \u0627\u0644\u062A\u0648\u062C\u064A\u0647 \u0648\u0627\u0644\u0637\u064A \u0642\u0628\u0644 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0628\u062F\u064A\u0644." : "Photograph the part, its mounting points and the tire size printed on the sidewall. Show the brake disc and caliper; compare steering and folding pivots and mounting distances before choosing a replacement." })
          ] }),
          /* @__PURE__ */ jsxs("article", { children: [
            /* @__PURE__ */ jsx("h3", { children: locale === "fr" ? "Les rep\xE8res \xE9lectriques" : locale === "ar" ? "\u0645\u0631\u0627\u062C\u0639 \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A" : "Electrical reference points" }),
            /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "Relevez la tension indiqu\xE9e sur la batterie et le chargeur. Photographiez l\u2019\xE9tiquette du contr\xF4leur et les prises en bout de c\xE2ble, avec le nombre de broches et leur forme. Les versions Bison 800W et 1000W ne doivent pas \xEAtre confondues." : locale === "ar" ? "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062C\u0647\u062F \u0627\u0644\u0645\u0643\u062A\u0648\u0628 \u0639\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0634\u0627\u062D\u0646\u060C \u0648\u0635\u0648\u0651\u0631 \u0645\u0644\u0635\u0642 \u0648\u062D\u062F\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u0648\u0634\u0643\u0644 \u0627\u0644\u0645\u0648\u0635\u0644\u0627\u062A \u0648\u0639\u062F\u062F \u0623\u0637\u0631\u0627\u0641\u0647\u0627. \u0644\u0627 \u062A\u062E\u0644\u0637 \u0628\u064A\u0646 \u0625\u0635\u062F\u0627\u0631\u064A Bison 800W \u06481000W." : "Read the voltage on the battery and charger, and photograph the controller label, connector shapes and pin counts. Do not treat Bison 800W and 1000W versions as interchangeable." }),
            /* @__PURE__ */ jsx("h3", { children: locale === "fr" ? "Avant le montage" : locale === "ar" ? "\u0642\u0628\u0644 \u0627\u0644\u062A\u0631\u0643\u064A\u0628" : "Before fitting" }),
            /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "Coupez l\u2019alimentation et confiez les op\xE9rations \xE9lectriques ou de freinage \xE0 un r\xE9parateur qualifi\xE9. Faites confirmer la r\xE9f\xE9rence et les instructions du fabricant avant toute r\xE9paration." : locale === "ar" ? "\u0627\u0641\u0635\u0644 \u0627\u0644\u0637\u0627\u0642\u0629 \u0648\u0627\u062A\u0631\u0643 \u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0641\u0631\u0627\u0645\u0644 \u0644\u0641\u0646\u064A \u0645\u0624\u0647\u0644. \u0623\u0643\u062F \u0627\u0644\u0645\u0631\u062C\u0639 \u0648\u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0639\u0629 \u0642\u0628\u0644 \u0623\u064A \u0625\u0635\u0644\u0627\u062D." : "Switch off power and have electrical or brake work performed by a qualified repairer. Confirm the reference and manufacturer instructions before any repair." })
          ] })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "parts-guide__faq-title", children: locale === "fr" ? "Questions fr\xE9quentes" : locale === "ar" ? "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629" : "Frequently asked questions" }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx("summary", { children: locale === "fr" ? "Comment \xEAtre s\xFBr de choisir la bonne pi\xE8ce ?" : locale === "ar" ? "\u0643\u064A\u0641 \u0623\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629\u061F" : "How do I choose the right part?" }),
          /* @__PURE__ */ jsx("p", { children: text2.compatibilityBody })
        ] }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx("summary", { children: locale === "fr" ? "Les pi\xE8ces 800W et 1000W sont-elles identiques ?" : locale === "ar" ? "\u0647\u0644 \u0642\u0637\u0639 800W \u06481000W \u0645\u062A\u0637\u0627\u0628\u0642\u0629\u061F" : "Are 800W and 1000W parts the same?" }),
          /* @__PURE__ */ jsx("p", { children: locale === "fr" ? "Pas automatiquement. Le nom et l\u2019apparence ne suffisent pas : notre \xE9quipe v\xE9rifie la version, les dimensions et les connecteurs avec vous." : locale === "ar" ? "\u0644\u064A\u0633 \u0628\u0627\u0644\u0636\u0631\u0648\u0631\u0629. \u0646\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0625\u0635\u062F\u0627\u0631 \u0648\u0627\u0644\u0642\u064A\u0627\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u0648\u0635\u0644\u0627\u062A \u0645\u0639\u0643." : "Not automatically. Our team checks the version, measurements and connectors with you." })
        ] }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx("summary", { children: locale === "fr" ? "Les pi\xE8ces affich\xE9es sont-elles en stock ?" : locale === "ar" ? "\u0647\u0644 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0645\u062A\u0648\u0641\u0631\u0629\u061F" : "Are the pictured parts in stock?" }),
          /* @__PURE__ */ jsx("p", { children: text2.noticeBody })
        ] }),
        /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx("summary", { children: text2.help }),
          /* @__PURE__ */ jsx("p", { children: text2.helpBody }),
          /* @__PURE__ */ jsxs("a", { href: WHATSAPP_CONTACT_URL, target: "_blank", rel: "noopener noreferrer", children: [
            "WhatsApp",
            /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "parts-assurance", children: [
        /* @__PURE__ */ jsxs("article", { children: [
          /* @__PURE__ */ jsx("span", { children: "03 /" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: text2.compatibility }),
            /* @__PURE__ */ jsx("p", { children: text2.compatibilityBody })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("article", { children: [
          /* @__PURE__ */ jsx("span", { children: "04 /" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: text2.help }),
            /* @__PURE__ */ jsx("p", { children: text2.helpBody }),
            /* @__PURE__ */ jsxs("a", { href: WHATSAPP_CONTACT_URL, target: "_blank", rel: "noopener noreferrer", children: [
              "WhatsApp",
              /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "parts-footer", children: [
      /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "light" }) }),
      /* @__PURE__ */ jsxs("span", { children: [
        "\xA9 ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Interpanco"
      ] }),
      /* @__PURE__ */ jsxs(Link, { href: "/#shop", children: [
        text2.shop,
        /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
      ] })
    ] })
  ] });
}
var copy$3 = {
  en: {
    back: "Back to the shop",
    eyebrow: "INTERPANCO \xB7 MODEL SELECTOR",
    title: "Which scooter do you ride?",
    intro: "Choose the exact model from the Interpanco shop to continue to its parts guide.",
    search: "Search by brand or model",
    searchPlaceholder: "Try Bison, KuKirin, Teverun\u2026",
    brands: "Browse brands",
    models: "Models in our shop",
    all: "All brands",
    found: "models shown",
    empty: "No scooter matches that search.",
    emptyHint: "Try another brand or model name.",
    unavailable: "The scooter catalog is temporarily unavailable.",
    unavailableHint: "Please return to the shop and try again shortly.",
    loading: "Loading the Interpanco scooter catalog\u2026",
    parts: "Find parts for this model",
    product: "View scooter details",
    exact: "Use the exact name and version shown on your scooter.",
    noImage: "Product photo unavailable",
    select: "Choose a scooter",
    footer: "Only scooters currently listed in the Interpanco shop appear here."
  },
  fr: {
    back: "Retour \xE0 la boutique",
    eyebrow: "INTERPANCO \xB7 CHOIX DU MOD\xC8LE",
    title: "Quel mod\xE8le conduisez-vous ?",
    intro: "Choisissez le mod\xE8le exact dans la boutique Interpanco pour ouvrir son guide de pi\xE8ces.",
    search: "Rechercher par marque ou mod\xE8le",
    searchPlaceholder: "Essayez Bison, KuKirin, Teverun\u2026",
    brands: "Parcourir les marques",
    models: "Mod\xE8les de notre boutique",
    all: "Toutes les marques",
    found: "mod\xE8les affich\xE9s",
    empty: "Aucune trottinette ne correspond \xE0 cette recherche.",
    emptyHint: "Essayez une autre marque ou un autre mod\xE8le.",
    unavailable: "Le catalogue de trottinettes est temporairement indisponible.",
    unavailableHint: "Retournez \xE0 la boutique et r\xE9essayez dans un instant.",
    loading: "Chargement du catalogue Interpanco\u2026",
    parts: "Trouver les pi\xE8ces de ce mod\xE8le",
    product: "Voir la trottinette",
    exact: "Utilisez le nom et la version exacts inscrits sur votre trottinette.",
    noImage: "Photo du produit indisponible",
    select: "Choisir une trottinette",
    footer: "Seuls les mod\xE8les actuellement publi\xE9s dans la boutique Interpanco sont affich\xE9s."
  },
  ar: {
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062A\u062C\u0631",
    eyebrow: "\u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \xB7 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0637\u0631\u0627\u0632",
    title: "\u0645\u0627 \u0637\u0631\u0627\u0632 \u0627\u0644\u0633\u0643\u0648\u062A\u0631 \u0627\u0644\u0630\u064A \u0644\u062F\u064A\u0643\u061F",
    intro: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0637\u0631\u0627\u0632 \u0627\u0644\u062F\u0642\u064A\u0642 \u0645\u0646 \u0645\u062A\u062C\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u062F\u0644\u064A\u0644 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0627\u0644\u062E\u0627\u0635 \u0628\u0647.",
    search: "\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0645\u0627\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0637\u0631\u0627\u0632",
    searchPlaceholder: "\u062C\u0631\u0651\u0628 Bison \u0623\u0648 KuKirin \u0623\u0648 Teverun\u2026",
    brands: "\u062A\u0635\u0641\u0651\u062D \u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A",
    models: "\u0637\u0631\u0627\u0632\u0627\u062A \u0641\u064A \u0645\u062A\u062C\u0631\u0646\u0627",
    all: "\u0643\u0644 \u0627\u0644\u0645\u0627\u0631\u0643\u0627\u062A",
    found: "\u0637\u0631\u0627\u0632\u0627\u062A \u0645\u0639\u0631\u0648\u0636\u0629",
    empty: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0633\u0643\u0648\u062A\u0631 \u064A\u0637\u0627\u0628\u0642 \u0628\u062D\u062B\u0643.",
    emptyHint: "\u062C\u0631\u0651\u0628 \u0645\u0627\u0631\u0643\u0629 \u0623\u0648 \u0637\u0631\u0627\u0632\u0627\u064B \u0622\u062E\u0631.",
    unavailable: "\u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0645\u0624\u0642\u062A\u0627\u064B.",
    unavailableHint: "\u0639\u062F \u0625\u0644\u0649 \u0627\u0644\u0645\u062A\u062C\u0631 \u0648\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.",
    loading: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0644\u0648\u062C \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648\u2026",
    parts: "\u0627\u0639\u062B\u0631 \u0639\u0644\u0649 \u0642\u0637\u0639 \u0647\u0630\u0627 \u0627\u0644\u0637\u0631\u0627\u0632",
    product: "\u0639\u0631\u0636 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0633\u0643\u0648\u062A\u0631",
    exact: "\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0625\u0635\u062F\u0627\u0631 \u0627\u0644\u062F\u0642\u064A\u0642\u064A\u0646 \u0627\u0644\u0638\u0627\u0647\u0631\u064A\u0646 \u0639\u0644\u0649 \u0633\u0643\u0648\u062A\u0631\u0643.",
    noImage: "\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",
    select: "\u0627\u062E\u062A\u0631 \u0633\u0643\u0648\u062A\u0631\u064B\u0627",
    footer: "\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0641\u0642\u0637 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u062D\u0627\u0644\u064A\u0627\u064B \u0641\u064A \u0645\u062A\u062C\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648."
  }
};
function brandOf(category, name) {
  return category && !/electric scooter|trottinette/i.test(category) ? category.trim().toUpperCase() : name.trim().split(/\s+/)[0].toUpperCase();
}
function ScooterSelector() {
  const { locale, direction } = useLocale();
  const text2 = copy$3[locale];
  const { products, isUsingManagedCatalog, isLoading } = useManagedCatalog();
  const models = useMemo2(
    () => isUsingManagedCatalog ? partsFinderModels(products) : [],
    [isUsingManagedCatalog, products]
  );
  const brands = useMemo2(
    () => Array.from(
      new Set(models.map((model) => brandOf(model.category, model.name)))
    ).sort((a, b) => a.localeCompare(b)),
    [models]
  );
  const [selectedBrand, setSelectedBrand] = useState("");
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase();
  const visibleModels = models.filter((model) => {
    const brand = brandOf(model.category, model.name);
    const matchesBrand = !selectedBrand || selectedBrand === brand;
    const matchesQuery = !query || `${brand} ${model.name} ${model.category}`.toLocaleLowerCase().includes(query);
    return matchesBrand && matchesQuery;
  });
  const isUnavailable = !isLoading && !isUsingManagedCatalog;
  return /* @__PURE__ */ jsxs("div", { className: "scooter-selector", dir: direction, children: [
    /* @__PURE__ */ jsxs("div", { className: "selector-topline", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        text2.back
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        "INTERPANCO / ",
        text2.select
      ] }),
      /* @__PURE__ */ jsxs(Link, { href: "/trouver-mes-pieces", children: [
        text2.parts,
        /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("header", { className: "selector-nav", children: [
      /* @__PURE__ */ jsx(Link, { href: "/", "aria-label": "Interpanco home", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
      /* @__PURE__ */ jsxs("nav", { children: [
        /* @__PURE__ */ jsx(Link, { href: "/ma-trottinette", children: text2.select }),
        /* @__PURE__ */ jsx(Link, { href: "/trouver-mes-pieces", children: text2.parts }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", children: "Contact" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsxs("section", { className: "selector-hero", children: [
        /* @__PURE__ */ jsxs("div", { className: "selector-hero__copy", children: [
          /* @__PURE__ */ jsxs("p", { className: "selector-kicker", children: [
            /* @__PURE__ */ jsx("span", {}),
            text2.eyebrow
          ] }),
          /* @__PURE__ */ jsx("h1", { children: text2.title }),
          /* @__PURE__ */ jsx("p", { className: "selector-hero__intro", children: text2.intro }),
          /* @__PURE__ */ jsxs("label", { className: "selector-search", children: [
            /* @__PURE__ */ jsx(Search, { size: 19 }),
            /* @__PURE__ */ jsx("span", { className: "sr-only", children: text2.search }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "search",
                value: search,
                onChange: (event) => {
                  setSearch(event.target.value);
                  setSelectedBrand("");
                },
                placeholder: text2.searchPlaceholder,
                autoComplete: "off"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "selector-exact", children: [
            /* @__PURE__ */ jsx(Sparkles, { size: 14 }),
            text2.exact
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "selector-hero__visual", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("div", { className: "selector-orbit" }),
          /* @__PURE__ */ jsxs("div", { className: "selector-hero__tile selector-hero__tile--one", children: [
            /* @__PURE__ */ jsx(Zap, { size: 34 }),
            /* @__PURE__ */ jsx("span", { children: "INTERPANCO" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "selector-hero__tile selector-hero__tile--two", children: [
            /* @__PURE__ */ jsx("b", { children: String(models.length).padStart(2, "0") }),
            /* @__PURE__ */ jsx("span", { children: text2.models })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "selector-hero__brandmark", children: "RIDE / SELECT / REPAIR" })
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsx("section", { className: "selector-empty", role: "status", children: /* @__PURE__ */ jsx("h2", { children: text2.loading }) }) : isUnavailable ? /* @__PURE__ */ jsxs("section", { className: "selector-empty", children: [
        /* @__PURE__ */ jsx("h2", { children: text2.unavailable }),
        /* @__PURE__ */ jsx("p", { children: text2.unavailableHint }),
        /* @__PURE__ */ jsxs(Link, { href: "/", children: [
          text2.back,
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs(
          "section",
          {
            className: "selector-brands",
            "aria-labelledby": "selector-brands-title",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "selector-section-head", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("p", { className: "selector-kicker", children: [
                    "01 / ",
                    text2.brands
                  ] }),
                  /* @__PURE__ */ jsx("h2", { id: "selector-brands-title", children: text2.brands })
                ] }),
                /* @__PURE__ */ jsx("span", { children: String(brands.length).padStart(2, "0") })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "selector-brand-grid", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: !selectedBrand ? "is-active" : "",
                    "aria-pressed": !selectedBrand,
                    onClick: () => setSelectedBrand(""),
                    children: [
                      text2.all,
                      /* @__PURE__ */ jsxs("small", { children: [
                        models.length,
                        " ",
                        text2.models.toLocaleLowerCase()
                      ] })
                    ]
                  }
                ),
                brands.map((brand, index2) => /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: selectedBrand === brand ? "is-active" : "",
                    "aria-pressed": selectedBrand === brand,
                    onClick: () => {
                      setSelectedBrand(brand);
                      setSearch("");
                    },
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "selector-brand-grid__index", children: String(index2 + 1).padStart(2, "0") }),
                      /* @__PURE__ */ jsx("b", { children: brand }),
                      /* @__PURE__ */ jsxs("small", { children: [
                        models.filter(
                          (model) => brandOf(model.category, model.name) === brand
                        ).length,
                        " ",
                        text2.models.toLocaleLowerCase()
                      ] }),
                      /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
                    ]
                  },
                  brand
                ))
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "section",
          {
            className: "selector-models",
            "aria-labelledby": "selector-models-title",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "selector-section-head", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("p", { className: "selector-kicker", children: [
                    "02 / ",
                    text2.select
                  ] }),
                  /* @__PURE__ */ jsx("h2", { id: "selector-models-title", children: selectedBrand || text2.models })
                ] }),
                /* @__PURE__ */ jsx("span", { children: String(visibleModels.length).padStart(2, "0") })
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "selector-result-count", "aria-live": "polite", children: [
                visibleModels.length,
                " ",
                text2.found
              ] }),
              visibleModels.length ? /* @__PURE__ */ jsx("div", { className: "selector-model-grid", children: visibleModels.map((model, index2) => /* @__PURE__ */ jsxs("article", { className: "selector-model-card", children: [
                /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: `/trouver-mes-pieces/${encodeURIComponent(model.slug)}?lang=${locale}`,
                    className: "selector-model-card__image",
                    children: [
                      /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: model.image,
                          alt: model.name,
                          loading: index2 > 3 ? "lazy" : "eager",
                          decoding: "async"
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { children: brandOf(model.category, model.name) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "selector-model-card__body", children: [
                  /* @__PURE__ */ jsx("p", { children: brandOf(model.category, model.name) }),
                  /* @__PURE__ */ jsx("h3", { children: model.name }),
                  /* @__PURE__ */ jsxs(
                    Link,
                    {
                      className: "selector-model-card__parts",
                      href: `/trouver-mes-pieces/${encodeURIComponent(model.slug)}?lang=${locale}`,
                      children: [
                        text2.parts,
                        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "selector-model-card__product",
                      href: `/products/${encodeURIComponent(model.slug)}?lang=${locale}`,
                      children: text2.product
                    }
                  )
                ] })
              ] }, model.slug)) }) : /* @__PURE__ */ jsxs("div", { className: "selector-empty", children: [
                /* @__PURE__ */ jsx("h2", { children: text2.empty }),
                /* @__PURE__ */ jsx("p", { children: text2.emptyHint }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSearch("");
                      setSelectedBrand("");
                    },
                    children: text2.all
                  }
                )
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "selector-footer", children: [
      /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "light" }) }),
      /* @__PURE__ */ jsx("p", { children: text2.footer }),
      /* @__PURE__ */ jsxs(Link, { href: "/trouver-mes-pieces", children: [
        text2.parts,
        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
      ] })
    ] })
  ] });
}
var copy$2 = {
  en: {
    home: "Home",
    scooters: "Electric scooters",
    title: "Electric wheelchairs",
    intro: "Explore J&J Mobility powered wheelchairs. Each listing shows its product photo, confirmed card specifications and retail price.",
    label: "J&J Mobility collection",
    details: "View product details",
    back: "Back to Interpanco",
    empty: "Wheelchairs will appear here when their listings are published.",
    info: "Specifications shown are taken from the supplied model cards. Ask Interpanco to confirm availability and delivery details before ordering."
  },
  fr: {
    home: "Accueil",
    scooters: "Trottinettes \xE9lectriques",
    title: "Fauteuils roulants \xE9lectriques",
    intro: "D\xE9couvrez les fauteuils roulants \xE9lectriques J&J Mobility. Chaque fiche pr\xE9sente une photo, les caract\xE9ristiques indiqu\xE9es sur sa carte et le prix public.",
    label: "Collection J&J Mobility",
    details: "Voir les d\xE9tails",
    back: "Retour \xE0 Interpanco",
    empty: "Les fauteuils appara\xEEtront ici lorsque leurs fiches seront publi\xE9es.",
    info: "Les caract\xE9ristiques proviennent des cartes produit fournies. Contactez Interpanco pour confirmer la disponibilit\xE9 et la livraison avant de commander."
  },
  ar: {
    home: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
    scooters: "\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629",
    title: "\u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629",
    intro: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0646 J&J Mobility. \u062A\u0639\u0631\u0636 \u0643\u0644 \u0628\u0637\u0627\u0642\u0629 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0648\u0627\u0631\u062F\u0629 \u0641\u064A \u0628\u0637\u0627\u0642\u062A\u0647 \u0648\u0633\u0639\u0631 \u0627\u0644\u0628\u064A\u0639.",
    label: "\u062A\u0634\u0643\u064A\u0644\u0629 J&J Mobility",
    details: "\u0639\u0631\u0636 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C",
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    empty: "\u0633\u062A\u0638\u0647\u0631 \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0647\u0646\u0627 \u0628\u0639\u062F \u0646\u0634\u0631 \u0645\u0646\u062A\u062C\u0627\u062A\u0647\u0627.",
    info: "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0645\u0623\u062E\u0648\u0630\u0629 \u0645\u0646 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0642\u0629. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0641\u0631 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628."
  }
};
function Wheelchairs() {
  const { products, isLoading } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const [activeLocale, setActiveLocale] = useState(locale);
  const text2 = copy$2[activeLocale];
  const items = products.filter(isWheelchairProduct).map((product) => localizeProduct(product, activeLocale));
  const changeLocale = (value) => {
    setActiveLocale(value);
    setLocale(value);
  };
  return /* @__PURE__ */ jsxs("div", { className: "wheelchairs-page", dir: direction, children: [
    /* @__PURE__ */ jsxs("header", { className: "wheelchairs-header", children: [
      /* @__PURE__ */ jsx(Link, { className: "wheelchairs-brand", href: "/", "aria-label": "Interpanco home", children: /* @__PURE__ */ jsx(PancoLogo, { variant: "dark" }) }),
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Main navigation", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", children: text2.home }),
        /* @__PURE__ */ jsx(Link, { href: "/#shop", children: text2.scooters }),
        /* @__PURE__ */ jsx(Link, { href: "/wheelchairs", "aria-current": "page", children: text2.title }),
        /* @__PURE__ */ jsx(Link, { href: "/contact", children: "Contact" })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "wheelchairs-language", children: [
        /* @__PURE__ */ jsx(Globe2, { size: 15 }),
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Language" }),
        /* @__PURE__ */ jsxs("select", { "aria-label": "Language", value: activeLocale, onChange: (event) => changeLocale(event.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "en", children: "EN" }),
          /* @__PURE__ */ jsx("option", { value: "fr", children: "FR" }),
          /* @__PURE__ */ jsx("option", { value: "ar", children: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsxs("section", { className: "wheelchairs-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "wheelchairs-eyebrow", children: text2.label }),
        /* @__PURE__ */ jsx("h1", { children: text2.title }),
        /* @__PURE__ */ jsx("p", { children: text2.intro })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "wheelchairs-grid", "aria-label": text2.title, children: [
        items.map((item, index2) => /* @__PURE__ */ jsxs("article", { className: "wheelchair-card", children: [
          /* @__PURE__ */ jsxs(Link, { className: "wheelchair-card__image", href: `/products/${item.slug}`, "aria-label": `${text2.details}: ${item.name}`, children: [
            /* @__PURE__ */ jsx("img", { src: item.image, alt: item.name, loading: index2 < 2 ? "eager" : "lazy", decoding: "async" }),
            /* @__PURE__ */ jsxs("span", { children: [
              text2.details,
              /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "wheelchair-card__body", children: [
            /* @__PURE__ */ jsx("p", { className: "wheelchair-card__category", children: item.category }),
            /* @__PURE__ */ jsx("h2", { children: /* @__PURE__ */ jsx(Link, { href: `/products/${item.slug}`, children: item.name }) }),
            /* @__PURE__ */ jsx("p", { className: "wheelchair-card__description", children: item.description }),
            /* @__PURE__ */ jsx("ul", { children: item.highlights.map((highlight) => /* @__PURE__ */ jsx("li", { children: highlight }, highlight)) }),
            /* @__PURE__ */ jsx("div", { className: "wheelchair-card__price", children: /* @__PURE__ */ jsx(CatalogPrice, { price: item.price, currentAs: "b" }) }),
            /* @__PURE__ */ jsxs(Link, { className: "wheelchair-card__link", href: `/products/${item.slug}`, children: [
              text2.details,
              /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
            ] })
          ] })
        ] }, item.slug)),
        !isLoading && items.length === 0 && /* @__PURE__ */ jsx("p", { className: "wheelchairs-empty", children: text2.empty })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "wheelchairs-note", children: text2.info })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "wheelchairs-footer", children: [
      /* @__PURE__ */ jsxs(Link, { href: "/", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 15 }),
        text2.back
      ] }),
      /* @__PURE__ */ jsx("span", { children: "\xA9 2026 Interpanco" }),
      /* @__PURE__ */ jsxs(Link, { href: "/#shop", children: [
        text2.scooters,
        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
      ] })
    ] })
  ] });
}
var ANALYTICS_CONSENT_KEY = "interpanco-analytics-consent";
var ANALYTICS_PREFERENCE_EVENT = "interpanco-analytics-preference";
function isTrackedStorePath(path2) {
  return path2 === "/" || /^\/(wheelchairs|contact|ma-trottinette|trouver-mes-pieces)$/.test(path2) || /^\/(products|trouver-mes-pieces)\/[a-z0-9][a-z0-9-]{0,190}$/.test(path2);
}
function canTrackVisitor(browser) {
  return ["www.interpanco.com", "interpanco.com"].includes(browser.hostname) && browser.protocol === "https:" && browser.consent === "allow" && browser.doNotTrack !== "1" && browser.doNotTrack !== "yes" && !browser.globalPrivacyControl;
}
function getVisitorConsent() {
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "allow" || value === "deny" ? value : "unset";
  } catch {
    return "deny";
  }
}
function setVisitorConsent(value) {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    window.dispatchEvent(new Event(ANALYTICS_PREFERENCE_EVENT));
    return true;
  } catch {
    return false;
  }
}
var copy$1 = {
  en: {
    back: "Back to Interpanco",
    eyebrow: "Privacy / visitor analytics",
    title: "A clearer store. Less personal data.",
    intro: "Interpanco uses first-party visit statistics to understand how its storefront is used. These statistics are private to the signed-in store owner.",
    collectedTitle: "What the visit statistics contain",
    collected: "Public page paths, visit and page-view counts, times, a broad device category, an approximate city/country and a masked IP address. Your full IP and raw browser user-agent are not stored in the analytics table. URL queries, order details and contact-form content are not sent by the analytics tracker.",
    locationTitle: "Locations are approximate",
    location: "The hosting provider, Vercel, estimates city and country from your network IP. We do not ask for GPS or browser location permission. A mobile network, shared connection or VPN can show another city, or no city at all.",
    retentionTitle: "Short-lived, first-party statistics",
    retention: "Visitor records are kept within a rolling 30-day window. No advertising or analytics tracking cookies are used. A daily-changing keyed network/browser estimate helps count visits; it cannot tell us the exact number of people. The same person may be counted again on another day and people on a shared network may be grouped. No external IP-lookup service is contacted.",
    choiceTitle: "Your choice",
    choice: "We respect Do Not Track and Global Privacy Control signals. You can also stop this browser from sending future analytics visits below. This choice does not affect shopping, checkout or contact forms. Your preference is saved in this browser\u2019s local storage; clearing browser data resets it.",
    enabled: "You have allowed optional visit statistics in this browser.",
    disabled: "You have declined visit statistics in this browser.",
    unset: "No choice is saved. Visit statistics stay off unless you allow them.",
    stop: "Decline visit statistics",
    allow: "Allow visit statistics",
    error: "This browser could not save the preference. Visit statistics remain off.",
    contact: "For privacy questions, contact Interpanco.",
    contactLink: "Contact the store"
  },
  fr: {
    back: "Retour \xE0 Interpanco",
    eyebrow: "Confidentialit\xE9 / statistiques de visite",
    title: "Une boutique plus claire. Moins de donn\xE9es personnelles.",
    intro: "Interpanco utilise des statistiques internes pour comprendre l\u2019utilisation de sa boutique. Elles sont accessibles uniquement au propri\xE9taire connect\xE9.",
    collectedTitle: "Donn\xE9es contenues dans les statistiques",
    collected: "Pages publiques consult\xE9es, nombres de visites et de pages vues, horaires, cat\xE9gorie g\xE9n\xE9rale d\u2019appareil, ville/pays approximatifs et adresse IP partiellement masqu\xE9e. L\u2019adresse IP compl\xE8te et l\u2019identifiant brut du navigateur ne sont pas stock\xE9s dans la table statistique. Les param\xE8tres d\u2019URL, les commandes et le contenu du formulaire de contact ne sont pas envoy\xE9s par le suivi statistique.",
    locationTitle: "Des emplacements approximatifs",
    location: "L\u2019h\xE9bergeur Vercel estime la ville et le pays \xE0 partir de l\u2019adresse IP du r\xE9seau. Aucune autorisation GPS ou de g\xE9olocalisation du navigateur n\u2019est demand\xE9e. Un r\xE9seau mobile, une connexion partag\xE9e ou un VPN peut indiquer une autre ville, ou aucune ville.",
    retentionTitle: "Statistiques internes de courte dur\xE9e",
    retention: "Les donn\xE9es de visiteurs sont limit\xE9es aux 30 derniers jours. Aucun cookie publicitaire ou de suivi statistique n\u2019est utilis\xE9. Une estimation r\xE9seau/navigateur chiffr\xE9e qui change chaque jour permet d\u2019estimer les visites, pas le nombre exact de personnes. Une m\xEAme personne peut \xEAtre compt\xE9e \xE0 nouveau un autre jour et un r\xE9seau partag\xE9 peut regrouper plusieurs personnes. Aucun service externe de recherche IP n\u2019est contact\xE9.",
    choiceTitle: "Votre choix",
    choice: "Nous respectons Do Not Track et Global Privacy Control. Vous pouvez aussi arr\xEAter l\u2019envoi de nouvelles visites depuis ce navigateur. Ce choix ne change pas les achats, le paiement ou les formulaires de contact. Il est enregistr\xE9 dans le stockage local du navigateur ; effacer ses donn\xE9es r\xE9initialise ce choix.",
    enabled: "Vous avez autoris\xE9 les statistiques facultatives dans ce navigateur.",
    disabled: "Vous avez refus\xE9 les statistiques de visite dans ce navigateur.",
    unset: "Aucun choix n\u2019est enregistr\xE9. Les statistiques restent d\xE9sactiv\xE9es tant que vous ne les autorisez pas.",
    stop: "Refuser les statistiques",
    allow: "Autoriser les statistiques",
    error: "Le navigateur n\u2019a pas pu enregistrer ce choix. Les statistiques restent d\xE9sactiv\xE9es.",
    contact: "Pour toute question sur la confidentialit\xE9, contactez Interpanco.",
    contactLink: "Contacter la boutique"
  },
  ar: {
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    eyebrow: "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 / \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A",
    title: "\u0645\u062A\u062C\u0631 \u0623\u0648\u0636\u062D. \u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0623\u0642\u0644.",
    intro: "\u062A\u0633\u062A\u062E\u062F\u0645 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0632\u064A\u0627\u0631\u0627\u062A \u062F\u0627\u062E\u0644\u064A\u0629 \u0644\u0641\u0647\u0645 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u062A\u062C\u0631. \u0644\u0627 \u064A\u0637\u0644\u0639 \u0639\u0644\u064A\u0647\u0627 \u0625\u0644\u0627 \u0635\u0627\u062D\u0628 \u0627\u0644\u0645\u062A\u062C\u0631 \u0628\u0639\u062F \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644.",
    collectedTitle: "\u0645\u0627 \u062A\u062A\u0636\u0645\u0646\u0647 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A",
    collected: "\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0645\u0629 \u0648\u0639\u062F\u062F \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0648\u0627\u0644\u0623\u0648\u0642\u0627\u062A \u0648\u0641\u0626\u0629 \u0639\u0627\u0645\u0629 \u0644\u0644\u062C\u0647\u0627\u0632 \u0648\u0645\u062F\u064A\u0646\u0629 \u0648\u0628\u0644\u062F \u062A\u0642\u0631\u064A\u0628\u064A\u0627\u0646 \u0648\u0639\u0646\u0648\u0627\u0646 IP \u0645\u062E\u0641\u064A \u062C\u0632\u0626\u064A\u0627\u064B. \u0644\u0627 \u0646\u062E\u0632\u0646 \u0639\u0646\u0648\u0627\u0646 IP \u0627\u0644\u0643\u0627\u0645\u0644 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u062E\u0627\u0645 \u0641\u064A \u062C\u062F\u0648\u0644 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A. \u0644\u0627 \u064A\u0631\u0633\u0644 \u0645\u062A\u062A\u0628\u0639 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0623\u0648 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0623\u0648 \u0645\u062D\u062A\u0648\u0649 \u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0627\u062A\u0635\u0627\u0644.",
    locationTitle: "\u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u062A\u0642\u0631\u064A\u0628\u064A\u0629",
    location: "\u064A\u0642\u062F\u0651\u0631 \u0645\u0632\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0636\u0627\u0641\u0629 Vercel \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u0627\u0644\u0628\u0644\u062F \u0645\u0646 \u0639\u0646\u0648\u0627\u0646 IP \u0644\u0644\u0634\u0628\u0643\u0629. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0625\u0630\u0646 GPS \u0623\u0648 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0642\u062F \u062A\u0634\u064A\u0631 \u0634\u0628\u0643\u0629 \u0627\u0644\u0647\u0627\u062A\u0641 \u0623\u0648 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0645\u0634\u062A\u0631\u0643 \u0623\u0648 VPN \u0625\u0644\u0649 \u0645\u062F\u064A\u0646\u0629 \u0623\u062E\u0631\u0649 \u0623\u0648 \u0644\u0627 \u062A\u0648\u0641\u0631 \u0645\u062F\u064A\u0646\u0629.",
    retentionTitle: "\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u062F\u0627\u062E\u0644\u064A\u0629 \u0642\u0635\u064A\u0631\u0629 \u0627\u0644\u0645\u062F\u0629",
    retention: "\u062A\u0642\u062A\u0635\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0632\u0648\u0627\u0631 \u0639\u0644\u0649 \u0622\u062E\u0631 30 \u064A\u0648\u0645\u0627\u064B. \u0644\u0627 \u0646\u0633\u062A\u062E\u062F\u0645 \u0645\u0644\u0641\u0627\u062A \u062A\u0639\u0631\u064A\u0641 \u0627\u0631\u062A\u0628\u0627\u0637 \u0644\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0623\u0648 \u0627\u0644\u062A\u062A\u0628\u0639 \u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A. \u064A\u0633\u0627\u0639\u062F \u062A\u0642\u062F\u064A\u0631 \u0644\u0644\u0634\u0628\u0643\u0629 \u0648\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0628\u0645\u0641\u062A\u0627\u062D \u064A\u062A\u063A\u064A\u0631 \u064A\u0648\u0645\u064A\u0627\u064B \u0641\u064A \u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A\u060C \u0648\u0644\u064A\u0633 \u0645\u0639\u0631\u0641\u0629 \u0639\u062F\u062F \u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0628\u062F\u0642\u0629. \u0642\u062F \u064A\u064F\u062D\u0633\u0628 \u0627\u0644\u0634\u062E\u0635 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0641\u064A \u064A\u0648\u0645 \u0622\u062E\u0631 \u0648\u0642\u062F \u062A\u0636\u0645 \u0627\u0644\u0634\u0628\u0643\u0629 \u0627\u0644\u0645\u0634\u062A\u0631\u0643\u0629 \u0639\u062F\u0629 \u0623\u0634\u062E\u0627\u0635. \u0644\u0627 \u0646\u062A\u0635\u0644 \u0628\u062E\u062F\u0645\u0629 \u062E\u0627\u0631\u062C\u064A\u0629 \u0644\u0644\u0628\u062D\u062B \u0639\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 IP.",
    choiceTitle: "\u0627\u062E\u062A\u064A\u0627\u0631\u0643",
    choice: "\u0646\u062D\u062A\u0631\u0645 \u0625\u0634\u0627\u0631\u0627\u062A Do Not Track \u0648Global Privacy Control. \u0648\u064A\u0645\u0643\u0646\u0643 \u0623\u064A\u0636\u0627\u064B \u0625\u064A\u0642\u0627\u0641 \u0625\u0631\u0633\u0627\u0644 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0633\u062A\u0642\u0628\u0644\u064A\u0629 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0644\u0627 \u064A\u0624\u062B\u0631 \u0630\u0644\u0643 \u0639\u0644\u0649 \u0627\u0644\u062A\u0633\u0648\u0642 \u0623\u0648 \u0627\u0644\u062F\u0641\u0639 \u0623\u0648 \u0646\u0645\u0627\u0630\u062C \u0627\u0644\u0627\u062A\u0635\u0627\u0644. \u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0641\u064A \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u062D\u0644\u064A \u0644\u0644\u0645\u062A\u0635\u0641\u062D \u0648\u064A\u064F\u0639\u0627\u062F \u0636\u0628\u0637\u0647 \u0639\u0646\u062F \u0645\u0633\u062D \u0628\u064A\u0627\u0646\u0627\u062A\u0647.",
    enabled: "\u0644\u0642\u062F \u0633\u0645\u062D\u062A \u0628\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",
    disabled: "\u0644\u0642\u062F \u0631\u0641\u0636\u062A \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",
    unset: "\u0644\u0645 \u064A\u064F\u062D\u0641\u0638 \u0627\u062E\u062A\u064A\u0627\u0631. \u062A\u0638\u0644 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u062A\u0648\u0642\u0641\u0629 \u062D\u062A\u0649 \u062A\u0633\u0645\u062D \u0628\u0647\u0627.",
    stop: "\u0631\u0641\u0636 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A",
    allow: "\u0627\u0644\u0633\u0645\u0627\u062D \u0628\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A",
    error: "\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631. \u062A\u0638\u0644 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u062A\u0648\u0642\u0641\u0629.",
    contact: "\u0644\u0644\u0623\u0633\u0626\u0644\u0629 \u062D\u0648\u0644 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629\u060C \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648.",
    contactLink: "\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0645\u062A\u062C\u0631"
  }
};
function Privacy() {
  const { locale, direction } = useLocale();
  const text2 = copy$1[locale];
  const [consent, setConsent] = useState("unset");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    setConsent(getVisitorConsent());
    setReady(true);
  }, []);
  return /* @__PURE__ */ jsxs("main", { className: "analytics-privacy-page", dir: direction, children: [
    /* @__PURE__ */ jsxs(Link, { href: `/?lang=${locale}`, className: "analytics-privacy-back", children: [
      /* @__PURE__ */ jsx(ArrowLeft, { size: 15, "aria-hidden": "true" }),
      text2.back
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "analytics-privacy-eyebrow", children: [
      /* @__PURE__ */ jsx(ShieldCheck, { size: 16, "aria-hidden": "true" }),
      text2.eyebrow
    ] }),
    /* @__PURE__ */ jsx("h1", { children: text2.title }),
    /* @__PURE__ */ jsx("p", { className: "analytics-privacy-intro", children: text2.intro }),
    [[text2.collectedTitle, text2.collected], [text2.locationTitle, text2.location], [text2.retentionTitle, text2.retention]].map(([title, body]) => /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("h2", { children: title }),
      /* @__PURE__ */ jsx("p", { children: body })
    ] }, title)),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("h2", { children: text2.choiceTitle }),
      /* @__PURE__ */ jsx("p", { children: text2.choice }),
      /* @__PURE__ */ jsx("p", { role: "status", children: ready ? consent === "allow" ? text2.enabled : consent === "deny" ? text2.disabled : text2.unset : "\u2026" }),
      /* @__PURE__ */ jsxs("div", { className: "analytics-privacy-actions", children: [
        consent !== "deny" && /* @__PURE__ */ jsx("button", { type: "button", disabled: !ready, onClick: () => {
          const saved = setVisitorConsent("deny");
          setError(!saved);
          if (saved) setConsent("deny");
        }, children: text2.stop }),
        consent !== "allow" && /* @__PURE__ */ jsx("button", { type: "button", disabled: !ready, onClick: () => {
          const saved = setVisitorConsent("allow");
          setError(!saved);
          if (saved) setConsent("allow");
        }, children: text2.allow })
      ] }),
      error && /* @__PURE__ */ jsx("p", { role: "alert", children: text2.error })
    ] }),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("p", { children: text2.contact }),
      /* @__PURE__ */ jsx(Link, { href: `/contact?lang=${locale}`, children: text2.contactLink })
    ] })
  ] });
}
function VisitorTracker() {
  const [path2] = useLocation();
  useEffect(() => {
    if (!isTrackedStorePath(path2)) return;
    let sent = false;
    const track = () => {
      const browser = navigator;
      if (sent || document.visibilityState !== "visible" || !canTrackVisitor({ hostname: window.location.hostname, protocol: window.location.protocol, doNotTrack: browser.doNotTrack || browser.msDoNotTrack, globalPrivacyControl: browser.globalPrivacyControl, consent: getVisitorConsent() })) return;
      sent = true;
      void fetch("/api/analytics/visit", { method: "POST", credentials: "same-origin", keepalive: true, headers: { "Content-Type": "application/json", "X-Interpanco-Analytics-Consent": "1" }, body: JSON.stringify({ path: path2 }), signal: AbortSignal.timeout(5e3) }).catch(() => {
      });
    };
    const timer = window.setTimeout(track, 250);
    document.addEventListener("visibilitychange", track);
    window.addEventListener(ANALYTICS_PREFERENCE_EVENT, track);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", track);
      window.removeEventListener(ANALYTICS_PREFERENCE_EVENT, track);
    };
  }, [path2]);
  return null;
}
function AnalyticsPrivacyFooter() {
  const [path2] = useLocation();
  const { locale } = useLocale();
  if (!isTrackedStorePath(path2)) return null;
  const copy2 = {
    en: { text: "Privacy-friendly visit statistics \xB7 approximate cities \xB7 masked IPs", link: "Privacy & analytics choices" },
    fr: { text: "Statistiques de visite respectueuses de la vie priv\xE9e \xB7 villes approximatives \xB7 IP masqu\xE9es", link: "Confidentialit\xE9 et choix statistiques" },
    ar: { text: "\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0632\u064A\u0627\u0631\u0627\u062A \u062A\u0631\u0627\u0639\u064A \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \xB7 \u0645\u062F\u0646 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \xB7 \u0639\u0646\u0627\u0648\u064A\u0646 IP \u0645\u062E\u0641\u064A\u0629 \u062C\u0632\u0626\u064A\u0627\u064B", link: "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u0648\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A" }
  }[locale];
  return /* @__PURE__ */ jsxs("div", { className: "analytics-privacy-footer", children: [
    /* @__PURE__ */ jsx("span", { children: copy2.text }),
    /* @__PURE__ */ jsx(Link, { href: `/privacy?lang=${locale}`, children: copy2.link })
  ] });
}
var copy = {
  en: { title: "Help improve Interpanco?", body: "Optional visit statistics use a masked IP and approximate city. No tracking cookies or GPS. You can change your choice at any time.", privacy: "Details", allow: "Allow statistics", deny: "No thanks" },
  fr: { title: "Am\xE9liorer Interpanco ?", body: "Les statistiques facultatives utilisent une IP masqu\xE9e et une ville approximative. Sans cookie de suivi ni GPS. Vous pouvez changer d\u2019avis \xE0 tout moment.", privacy: "D\xE9tails", allow: "Autoriser", deny: "Non merci" },
  ar: { title: "\u0647\u0644 \u062A\u0633\u0627\u0639\u062F\u0646\u0627 \u0639\u0644\u0649 \u062A\u062D\u0633\u064A\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648\u061F", body: "\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u0639\u0646\u0648\u0627\u0646 IP \u0645\u062E\u0641\u064A\u0627\u064B \u062C\u0632\u0626\u064A\u0627\u064B \u0648\u0645\u062F\u064A\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u062F\u0648\u0646 \u0645\u0644\u0641\u0627\u062A \u062A\u062A\u0628\u0639 \u0623\u0648 GPS. \u064A\u0645\u0643\u0646\u0643 \u062A\u063A\u064A\u064A\u0631 \u0627\u062E\u062A\u064A\u0627\u0631\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.", privacy: "\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", allow: "\u0627\u0644\u0633\u0645\u0627\u062D \u0628\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A", deny: "\u0644\u0627 \u0634\u0643\u0631\u0627\u064B" }
};
function AnalyticsConsentBanner() {
  const [path2] = useLocation();
  const { locale } = useLocale();
  const [consent, setConsent] = useState("unset");
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    const update = () => setConsent(getVisitorConsent());
    update();
    window.addEventListener(ANALYTICS_PREFERENCE_EVENT, update);
    return () => window.removeEventListener(ANALYTICS_PREFERENCE_EVENT, update);
  }, []);
  if (!isTrackedStorePath(path2) || consent !== "unset") return null;
  const text2 = copy[locale];
  const choose = (value) => {
    const saved = setVisitorConsent(value);
    setSaveError(!saved);
    if (saved) setConsent(value);
  };
  return /* @__PURE__ */ jsxs("aside", { className: "analytics-consent-banner", "aria-label": "Analytics preference", dir: locale === "ar" ? "rtl" : "ltr", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("strong", { children: text2.title }),
      /* @__PURE__ */ jsxs("p", { children: [
        text2.body,
        " ",
        /* @__PURE__ */ jsx(Link, { href: `/privacy?lang=${locale}`, children: text2.privacy })
      ] }),
      saveError && /* @__PURE__ */ jsx("small", { role: "alert", children: "Your browser could not save this choice. Enable Do Not Track or Global Privacy Control to block analytics." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "analytics-consent-banner__actions", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => choose("deny"), children: text2.deny }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => choose("allow"), children: text2.allow })
    ] })
  ] });
}
function Head() {
  const [path2] = useLocation();
  const search = useSearch();
  const { locale } = useLocale();
  const { products, isUsingManagedCatalog, isLoading } = useManagedCatalog();
  useEffect(() => {
    if (/^\/products\//i.test(path2) && isLoading) return;
    const head = buildPageSeo(path2 + (search ? "?" + search : ""), locale, products, isUsingManagedCatalog);
    document.title = head.title;
    const setMeta = (key, value, property = false) => {
      const attr = property ? "property" : "name";
      let element = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.content = value;
    };
    setMeta("description", head.description);
    setMeta("robots", head.notFound || head.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta("og:title", head.title, true);
    setMeta("og:description", head.description, true);
    setMeta("og:type", "website", true);
    setMeta("og:site_name", SITE_NAME, true);
    setMeta("og:locale", { en: "en_US", fr: "fr_MA", ar: "ar_MA" }[locale], true);
    setMeta("twitter:title", head.title);
    setMeta("twitter:description", head.description);
    setMeta("twitter:card", head.ogImage ? "summary_large_image" : "summary");
    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], meta[property="og:url"], meta[property="og:image"], meta[property="og:image:alt"], meta[name="twitter:image"], script[data-interpanco-seo]').forEach((element) => element.remove());
    if (head.canonicalPath) {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = SITE_ORIGIN + head.canonicalPath;
      document.head.appendChild(link);
      setMeta("og:url", link.href, true);
      if (!head.noindex && !head.notFound) {
        const canonicalPath = head.canonicalPath.split("?")[0];
        for (const language of [...SEO_LOCALES, "x-default"]) {
          const alternate = document.createElement("link");
          alternate.rel = "alternate";
          alternate.hreflang = language;
          alternate.href = SITE_ORIGIN + (language === "x-default" ? canonicalPath : localizedPath(canonicalPath, language));
          document.head.appendChild(alternate);
        }
      }
    }
    if (head.ogImage) {
      setMeta("og:image", head.ogImage, true);
      setMeta("og:image:alt", head.ogImageAlt || SITE_NAME, true);
      setMeta("twitter:image", head.ogImage);
    }
    for (const data of head.structuredData ?? []) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.interpancoSeo = "";
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    }
  }, [path2, search, locale, products, isUsingManagedCatalog, isLoading]);
  return null;
}
function Router() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
  }, [location]);
  return /* @__PURE__ */ jsxs(Switch, { children: [
    /* @__PURE__ */ jsx(Route, { path: "/", component: Home }),
    /* @__PURE__ */ jsx(Route, { path: "/wheelchairs", component: Wheelchairs }),
    /* @__PURE__ */ jsx(Route, { path: "/products/:slug", component: ProductDetail }),
    /* @__PURE__ */ jsx(Route, { path: "/ma-trottinette", component: ScooterSelector }),
    /* @__PURE__ */ jsx(Route, { path: "/trouver-mes-pieces/:slug", component: PartsFinder }),
    /* @__PURE__ */ jsx(Route, { path: "/trouver-mes-pieces", component: PartsFinder }),
    /* @__PURE__ */ jsx(Route, { path: "/contact", component: Contact }),
    /* @__PURE__ */ jsx(Route, { path: "/privacy", component: Privacy }),
    /* @__PURE__ */ jsx(Route, { path: "/admin", component: Admin }),
    /* @__PURE__ */ jsx(Route, { path: "/404", component: NotFound }),
    /* @__PURE__ */ jsx(Route, { component: NotFound })
  ] });
}
function App({ initialLocale = "en" }) {
  return /* @__PURE__ */ jsx(ErrorBoundary, { children: /* @__PURE__ */ jsx(ThemeProvider, { defaultTheme: "light", children: /* @__PURE__ */ jsx(LocaleProvider, { initialLocale, children: /* @__PURE__ */ jsxs(TooltipProvider, { children: [
    /* @__PURE__ */ jsx(Head, {}),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Router, {}),
    /* @__PURE__ */ jsx(VisitorTracker, {}),
    /* @__PURE__ */ jsx(AnalyticsPrivacyFooter, {}),
    /* @__PURE__ */ jsx(AnalyticsConsentBanner, {})
  ] }) }) }) });
}
async function prefetchForPath(url, qc, prefetch) {
  const path2 = decodedPath(url);
  const locale = localeFromUrl(url);
  const isPublic = path2 === "/" || path2.toLowerCase() === "/contact" || path2.toLowerCase() === "/ma-trottinette" || path2.toLowerCase() === "/wheelchairs" || /^\/products\/[^/]+$/i.test(path2) || /^\/trouver-mes-pieces(?:\/[^/]+)?$/i.test(path2);
  if (!isPublic) return buildPageSeo(url, locale);
  const records = await prefetch.catalog();
  qc.setQueryData(getQueryKey(trpc.catalog.publicList, void 0, "query"), records);
  if (path2 === "/") {
    const announcement = await prefetch.announcement();
    qc.setQueryData(getQueryKey(trpc.announcements.publicConfig, void 0, "query"), announcement);
  }
  const managed = records.length > 0;
  const products = managed ? records.map(normalizeProductMedia) : catalogProducts;
  return buildPageSeo(url, locale, products, managed);
}
async function render(url, prefetch) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false, staleTime: 3e4 } } });
  try {
    const qi = url.indexOf("?");
    const ssrPath = qi === -1 ? url : url.slice(0, qi);
    const ssrSearch = qi === -1 ? "" : url.slice(qi + 1);
    const head = await prefetchForPath(url, queryClient, prefetch);
    const state = dehydrate(queryClient);
    const client = trpc.createClient({ links: [httpBatchLink({ url: "/api/trpc", transformer: superjson })] });
    const html = renderToString(
      /* @__PURE__ */ jsx(trpc.Provider, { client, queryClient, children: /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(HydrationBoundary, { state, children: /* @__PURE__ */ jsx(Router$1, { ssrPath, ssrSearch, children: /* @__PURE__ */ jsx(App, { initialLocale: localeFromUrl(url) }) }) }) }) })
    );
    return { html, head, dehydratedState: state };
  } finally {
    queryClient.clear();
  }
}

// server/catalogStore.ts
import { asc, desc as desc2, eq as eq2 } from "drizzle-orm";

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

// shared/scooterCatalog.ts
var scooterImages2 = {
  hero: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EXZTxNTZvndqGJRa.webp",
  urban: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/GoREmTnXwQjJXJEp.webp",
  cityPro: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/IFVLAACfzcbkqyVq.webp",
  foldX: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/TiuyDgFgmHZhfcPv.webp",
  cargo: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/aNNIDHGzrQwMdXff.webp"
};
var scooterProducts2 = [
  {
    slug: "panco-urban",
    name: "Interpanco Urban",
    category: "Urban electric scooter",
    price: "2,490 MAD",
    image: scooterImages2.urban,
    gallery: [scooterImages2.urban],
    swatches: ["#343b3e"],
    colors: [{ name: "Graphite", color: "#343b3e", image: scooterImages2.urban }],
    tag: "Preview model",
    description: "An urban electric-scooter concept for everyday journeys. Tell us about your route so we can help you choose the right model. Illustrative image and starter price; the exact equipment and availability must be confirmed before ordering.",
    highlights: ["Urban mobility selection", "Confirm range, motor and battery with our team", "Check rider weight limit and route suitability", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-city-pro",
    name: "Interpanco City Pro",
    category: "Commuter electric scooter",
    price: "3,990 MAD",
    image: scooterImages2.cityPro,
    gallery: [scooterImages2.cityPro],
    swatches: ["#222826"],
    colors: [{ name: "Black", color: "#222826", image: scooterImages2.cityPro }],
    tag: "Preview model",
    description: "A commuter-focused electric-scooter concept. Compare comfort, battery capacity and braking equipment against your daily journey. Illustrative image and starter price; specifications and availability are confirmed by the Interpanco team.",
    highlights: ["Commuter mobility selection", "Ask about braking and lighting equipment", "Confirm battery capacity and charging requirements", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-fold-x",
    name: "Interpanco Fold X",
    category: "Folding electric scooter",
    price: "2,990 MAD",
    image: scooterImages2.foldX,
    gallery: [scooterImages2.foldX],
    swatches: ["#b3b6b3"],
    colors: [{ name: "Silver", color: "#b3b6b3", image: scooterImages2.foldX }],
    tag: "Preview model",
    description: "A folding electric-scooter concept for journeys with limited storage space. Check the folded dimensions, weight and locking mechanism of the actual model before choosing. Illustrative image and starter price; final details are confirmed before dispatch.",
    highlights: ["Folding mobility selection", "Confirm actual folded size and carrying weight", "Check the manufacturer\u2019s folding and locking instructions", "Illustrative model \u2014 final equipment to be confirmed"]
  },
  {
    slug: "panco-cargo",
    name: "Interpanco Cargo",
    category: "Utility electric scooter",
    price: "4,990 MAD",
    image: scooterImages2.cargo,
    gallery: [scooterImages2.cargo],
    swatches: ["#566257"],
    colors: [{ name: "Olive", color: "#566257", image: scooterImages2.cargo }],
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
  const image = isUsableImageReference(item.image) ? item.image : scooterImages2.urban;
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
async function listCatalogItems(publicOnly = false, strict = false) {
  const db = await getDb();
  if (!db) {
    if (strict) throw new Error("Catalog database is unavailable.");
    return [];
  }
  try {
    const rows = publicOnly ? await db.select().from(catalogItems).where(eq2(catalogItems.published, true)).orderBy(desc2(catalogItems.createdAt), asc(catalogItems.displayOrder)) : await db.select().from(catalogItems).orderBy(asc(catalogItems.displayOrder), desc2(catalogItems.createdAt));
    return rows.map(mapCatalogItem);
  } catch (error) {
    if (publicOnly && !strict) {
      console.warn("[Catalog] Public catalog unavailable; returning an empty result:", error);
      return [];
    }
    throw error;
  }
}

// client/src/lib/catalog.ts
var isUsableProductImage2 = (path2) => {
  if (typeof path2 !== "string" || !path2.trim()) return false;
  if (path2.startsWith("/panco-media/") || path2.startsWith("/manus-storage/")) return true;
  try {
    const parsed = new URL(path2);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};
var pancoAssetUrl2 = (path2) => {
  if (path2.startsWith("/panco-media/")) return path2;
  if (path2.startsWith("/manus-storage/panco/catalog/")) return path2;
  const legacyStoragePath = "/" + ["manus", "storage"].join("-") + "/";
  if (path2.startsWith(legacyStoragePath)) return path2.replace(legacyStoragePath, "/panco-media/");
  try {
    const parsed = new URL(path2);
    if (parsed.pathname.startsWith("/manus-storage/panco/catalog/")) return path2;
    if (parsed.pathname.startsWith(legacyStoragePath)) return parsed.pathname.replace(legacyStoragePath, "/panco-media/");
  } catch {
  }
  return path2;
};
var normalizeProductMedia2 = (product) => {
  const image = isUsableProductImage2(product.image) ? pancoAssetUrl2(product.image) : "";
  const gallery = product.gallery.map(pancoAssetUrl2).filter(isUsableProductImage2);
  const fallback = image || gallery[0] || scooterImages2.urban;
  const safeGallery = gallery.length ? gallery : [fallback];
  const colors = product.colors.length ? product.colors.map((color) => ({ ...color, image: isUsableProductImage2(color.image) ? pancoAssetUrl2(color.image) : fallback })) : [{ name: "Standard", color: product.swatches[0] || "#343b3e", image: fallback }];
  return { ...product, image: fallback, gallery: safeGallery, colors };
};
var catalogProducts2 = scooterProducts2.map(normalizeProductMedia2);

// client/src/lib/storefrontCatalog.ts
function numericCatalogPrice2(price) {
  if (typeof price !== "string" || !price.trim()) return null;
  const match = price.trim().match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  if (prefix.includes("-") || suffix.includes("-")) return null;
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
  if (!/^\d+(\.\d+)?$/.test(numeric)) return null;
  const amount = Number(numeric);
  return Number.isFinite(amount) ? amount : null;
}

// shared/orderMoney.ts
function isOrderablePrice2(price) {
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

// shared/wheelchairCatalog.ts
var isWheelchairProduct2 = (product) => /wheelchair|fauteuil\s+roulant|كرسي\s+متحرك/i.test(`${product.category} ${product.name}`);

// shared/partsFinderModels.ts
var BISON_MODEL_REFERENCES2 = [
  {
    slug: "bison-gt-800w",
    name: "Bison GT 800W",
    category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison800-maroc-2-hLNsqqozVLHc6FUL9pFDyWMRzdyD6C.png"
  },
  {
    slug: "bison-gt-1000w",
    name: "Bison GT 1000W",
    category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison1000-color1-hVMBkhpdYsmUPsnl22fO9UqVRx9P9b.jpg"
  }
];
function partsFinderModels2(products) {
  const realModels = products.filter((item) => !isWheelchairProduct2(item) && !/preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(item.tag ?? "") && !/accessor|accessoire|ملحق/i.test(item.category));
  return realModels.length ? realModels : BISON_MODEL_REFERENCES2;
}

// shared/seo.ts
var SITE_NAME2 = "Interpanco";
var SITE_ORIGIN2 = "https://www.interpanco.com";
var SEO_LOCALES2 = ["en", "fr", "ar"];
var seoCopy2 = {
  en: {
    title: "Electric scooters in Morocco | Interpanco",
    description: "Explore electric scooters (trottinettes \xE9lectriques) at Interpanco in Morocco. Compare model photos and prices in DH, with Cash on Delivery requests.",
    contact: "Contact Interpanco | Scooter prices & model information",
    contactDescription: "Contact Interpanco in Morocco about electric scooter prices, specifications, availability and Cash on Delivery requests.",
    parts: "Find spare parts for your electric scooter | Interpanco",
    partsDescription: "Choose your scooter and ask Interpanco to confirm replacement-part compatibility and current availability before ordering.",
    selector: "Choose your scooter model | Interpanco",
    selectorDescription: "Search the electric scooters currently listed at Interpanco by brand or model, then continue to the relevant parts guide.",
    wheelchairs: "J&J Mobility electric wheelchairs in Morocco | Interpanco",
    wheelchairsDescription: "Browse J&J Mobility powered wheelchairs at Interpanco in Morocco. Compare individual product photos, model specifications and retail prices in DH.",
    heading: "Electric scooters and electric mobility in Morocco",
    intro: "Explore electric scooters \u2014 trottinettes \xE9lectriques \u2014 for your everyday journeys. Compare the models, product photos and prices in Moroccan dirhams (DH) in the Interpanco catalog.",
    orderHeading: "How can I order a scooter?",
    orderBody: "Open a product page to review its photos and details. For a model with a listed price, send a Cash on Delivery request. Interpanco will confirm availability, delivery to your city and delivery costs before dispatch. For a model without a confirmed price, contact our team first.",
    bikeHeading: "Looking for an electric bike?",
    bikeBody: "Electric bikes (v\xE9los \xE9lectriques or e-bikes) and electric scooters are different types of mobility. Our current catalog focuses on scooters. Contact Interpanco to ask about electric bikes and confirm whether a suitable model is available.",
    safetyHeading: "What should I check before choosing?",
    safetyBody: "Ask for the model\u2019s confirmed battery, motor and equipment details. Follow the manufacturer\u2019s manual, wear a helmet and check local riding rules.",
    notFound: "Page not found | Interpanco"
  },
  fr: {
    title: "Trottinettes \xE9lectriques au Maroc | Interpanco",
    description: "D\xE9couvrez les trottinettes \xE9lectriques Interpanco au Maroc. Comparez les photos, mod\xE8les et prix en DH, et envoyez une demande avec paiement \xE0 la livraison.",
    contact: "Contact Interpanco | Prix et mod\xE8les de trottinettes",
    contactDescription: "Contactez Interpanco au Maroc pour conna\xEEtre les prix, les caract\xE9ristiques et la disponibilit\xE9 des trottinettes \xE9lectriques et les modalit\xE9s de livraison.",
    parts: "Trouver mes pi\xE8ces pour trottinette | Interpanco",
    partsDescription: "Choisissez votre trottinette et demandez \xE0 Interpanco de confirmer la compatibilit\xE9 et la disponibilit\xE9 des pi\xE8ces avant toute commande.",
    selector: "Choisir ma trottinette | Interpanco",
    selectorDescription: "Recherchez par marque ou mod\xE8le parmi les trottinettes publi\xE9es dans la boutique Interpanco et ouvrez le guide correspondant.",
    wheelchairs: "Fauteuils roulants \xE9lectriques J&J Mobility au Maroc | Interpanco",
    wheelchairsDescription: "D\xE9couvrez les fauteuils roulants \xE9lectriques J&J Mobility chez Interpanco au Maroc. Comparez les photos individuelles, les caract\xE9ristiques et les prix publics en DH.",
    heading: "Trottinettes \xE9lectriques et mobilit\xE9 \xE9lectrique au Maroc",
    intro: "D\xE9couvrez nos trottinettes \xE9lectriques pour vos trajets quotidiens. Comparez les mod\xE8les, leurs photos et leurs prix en dirhams marocains (DH) dans le catalogue Interpanco.",
    orderHeading: "Comment commander une trottinette ?",
    orderBody: "Ouvrez la fiche du produit pour consulter ses photos et ses d\xE9tails. Pour un mod\xE8le avec un prix affich\xE9, envoyez une demande avec paiement \xE0 la livraison. Interpanco confirme la disponibilit\xE9, la livraison dans votre ville et ses frais avant l\u2019exp\xE9dition. Si le prix n\u2019est pas confirm\xE9, contactez notre \xE9quipe.",
    bikeHeading: "Vous cherchez un v\xE9lo \xE9lectrique ?",
    bikeBody: "Les v\xE9los \xE9lectriques (e-bikes) et les trottinettes \xE9lectriques sont deux types de mobilit\xE9 diff\xE9rents. Notre catalogue actuel est consacr\xE9 aux trottinettes. Contactez Interpanco pour vous renseigner sur les v\xE9los \xE9lectriques et v\xE9rifier si un mod\xE8le adapt\xE9 est disponible.",
    safetyHeading: "Que v\xE9rifier avant de choisir ?",
    safetyBody: "Demandez les caract\xE9ristiques confirm\xE9es de la batterie, du moteur et des \xE9quipements. Suivez le manuel du fabricant, portez un casque et v\xE9rifiez les r\xE8gles locales de circulation.",
    notFound: "Page introuvable | Interpanco"
  },
  ar: {
    title: "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 | Interpanco",
    description: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0644\u062F\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628. \u0642\u0627\u0631\u0646 \u0635\u0648\u0631 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u0623\u0633\u0639\u0627\u0631\u0647\u0627 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0648\u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0627\u064B \u0644\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645.",
    contact: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 | \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A",
    contactDescription: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 \u0644\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0645\u0648\u0627\u0635\u0641\u0627\u062A\u0647\u0627 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645.",
    parts: "\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 | Interpanco",
    partsDescription: "\u0627\u062E\u062A\u0631 \u0633\u0643\u0648\u062A\u0631\u0643 \u0648\u0627\u0637\u0644\u0628 \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u062A\u0623\u0643\u064A\u062F \u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.",
    selector: "\u0627\u062E\u062A\u0631 \u0637\u0631\u0627\u0632 \u0633\u0643\u0648\u062A\u0631\u0643 | \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648",
    selectorDescription: "\u0627\u0628\u062D\u062B \u062D\u0633\u0628 \u0627\u0644\u0645\u0627\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0637\u0631\u0627\u0632 \u0628\u064A\u0646 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0641\u064A \u0645\u062A\u062C\u0631 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0648\u0627\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 \u062F\u0644\u064A\u0644 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0633\u0628.",
    wheelchairs: "\u0643\u0631\u0627\u0633\u064A J&J Mobility \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628 | Interpanco",
    wheelchairsDescription: "\u062A\u0635\u0641\u0651\u062D \u0627\u0644\u0643\u0631\u0627\u0633\u064A \u0627\u0644\u0645\u062A\u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u0646 J&J Mobility \u0644\u062F\u0649 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0648\u0642\u0627\u0631\u0646 \u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0645\u0648\u0627\u0635\u0641\u0627\u062A\u0647\u0627 \u0648\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0628\u064A\u0639 \u0628\u0627\u0644\u062F\u0631\u0647\u0645.",
    heading: "\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0641\u064A \u0627\u0644\u0645\u063A\u0631\u0628",
    intro: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0644\u0645\u0634\u0627\u0648\u064A\u0631\u0643 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u0642\u0627\u0631\u0646 \u0627\u0644\u0637\u0631\u0627\u0632\u0627\u062A \u0648\u0635\u0648\u0631\u0647\u0627 \u0648\u0623\u0633\u0639\u0627\u0631\u0647\u0627 \u0628\u0627\u0644\u062F\u0631\u0647\u0645 \u0627\u0644\u0645\u063A\u0631\u0628\u064A \u0641\u064A \u0643\u062A\u0627\u0644\u0648\u062C \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648.",
    orderHeading: "\u0643\u064A\u0641 \u0623\u0637\u0644\u0628 \u0633\u0643\u0648\u062A\u0631\u061F",
    orderBody: "\u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0644\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644. \u0644\u0644\u0637\u0631\u0627\u0632 \u0630\u064A \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u062D\u062F\u062F\u060C \u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0627\u064B \u0644\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645. \u064A\u0624\u0643\u062F \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062A\u0648\u0641\u0631 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649 \u0645\u062F\u064A\u0646\u062A\u0643 \u0648\u062A\u0643\u0644\u0641\u062A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0634\u062D\u0646. \u0644\u0644\u0637\u0631\u0627\u0632 \u0645\u0646 \u062F\u0648\u0646 \u0633\u0639\u0631 \u0645\u0624\u0643\u062F\u060C \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0641\u0631\u064A\u0642\u0646\u0627 \u0623\u0648\u0644\u0627\u064B.",
    bikeHeading: "\u0647\u0644 \u062A\u0628\u062D\u062B \u0639\u0646 \u062F\u0631\u0627\u062C\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629\u061F",
    bikeBody: "\u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0646\u0648\u0639\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u0627\u0646 \u0645\u0646 \u0627\u0644\u062A\u0646\u0642\u0644. \u0643\u062A\u0627\u0644\u0648\u062C\u0646\u0627 \u0627\u0644\u062D\u0627\u0644\u064A \u064A\u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u0633\u0643\u0648\u062A\u0631\u0627\u062A. \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0644\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0648\u0641\u0631 \u0637\u0631\u0627\u0632 \u0645\u0646\u0627\u0633\u0628.",
    safetyHeading: "\u0645\u0627\u0630\u0627 \u0623\u062A\u062D\u0642\u0642 \u0645\u0646\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u061F",
    safetyBody: "\u0627\u0637\u0644\u0628 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u0631\u0643 \u0648\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0624\u0643\u062F\u0629. \u0627\u062A\u0628\u0639 \u062F\u0644\u064A\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0646\u0651\u0639\u0629 \u0648\u0627\u0631\u062A\u062F\u0650 \u062E\u0648\u0630\u0629 \u0648\u062A\u062D\u0642\u0642 \u0645\u0646 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629.",
    notFound: "\u0627\u0644\u0635\u0641\u062D\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 | Interpanco"
  }
};
function textSummary2(value, max = 180) {
  const clean = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return Array.from(clean).length > max ? Array.from(clean).slice(0, max - 1).join("") + "\u2026" : clean;
}
function localizedPath2(path2, locale) {
  return path2 + (locale === "en" ? "" : `?lang=${locale}`);
}
function absoluteSeoImage2(image) {
  if (!image) return void 0;
  try {
    const url = new URL(image, SITE_ORIGIN2);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : void 0;
  } catch {
    return void 0;
  }
}
function decodedPath2(url) {
  let path2 = url.split("?")[0];
  try {
    path2 = decodeURI(path2);
  } catch {
  }
  return path2.replace(/\/+$/, "") || "/";
}
function isIllustrativeProduct2(product) {
  return /preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(product.tag || "");
}
function buildPageSeo2(url, locale, products = [], managed = false) {
  const path2 = decodedPath2(url);
  const copy2 = seoCopy2[locale];
  const base = { title: copy2.title, description: copy2.description, locale };
  if (path2 === "/") {
    return { ...base, canonicalPath: localizedPath2("/", locale), structuredData: [
      { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_ORIGIN2}/#organization`, name: SITE_NAME2, url: SITE_ORIGIN2 },
      { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_ORIGIN2}/#website`, name: SITE_NAME2, url: SITE_ORIGIN2, inLanguage: locale }
    ] };
  }
  if (path2.toLowerCase() === "/contact") return { ...base, title: copy2.contact, description: copy2.contactDescription, canonicalPath: localizedPath2("/contact", locale) };
  if (path2.toLowerCase() === "/privacy") return {
    ...base,
    title: locale === "fr" ? "Confidentialit\xE9 et statistiques de visite | Interpanco" : locale === "ar" ? "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u0648\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A | Interpanco" : "Privacy & visitor analytics choices | Interpanco",
    description: locale === "fr" ? "D\xE9couvrez les statistiques internes Interpanco, les IP masqu\xE9es, les villes approximatives et vos choix de confidentialit\xE9." : locale === "ar" ? "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629 \u0648\u0639\u0646\u0627\u0648\u064A\u0646 IP \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0648\u0627\u0644\u0645\u062F\u0646 \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0648\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629." : "Learn about Interpanco first-party visit statistics, masked IPs, approximate cities, retention and your privacy choices.",
    canonicalPath: localizedPath2("/privacy", locale)
  };
  if (path2.toLowerCase() === "/wheelchairs") return { ...base, title: copy2.wheelchairs, description: copy2.wheelchairsDescription, canonicalPath: localizedPath2("/wheelchairs", locale) };
  if (path2.toLowerCase() === "/trouver-mes-pieces") return { ...base, title: copy2.parts, description: copy2.partsDescription, canonicalPath: localizedPath2("/trouver-mes-pieces", locale) };
  if (path2.toLowerCase() === "/ma-trottinette") return { ...base, title: copy2.selector, description: copy2.selectorDescription, canonicalPath: localizedPath2("/ma-trottinette", locale) };
  const partsMatch = path2.match(/^\/trouver-mes-pieces\/([^/]+)$/i);
  if (partsMatch) {
    const product = partsFinderModels2(products).find((item) => item.slug === partsMatch[1]);
    if (!product) return { ...base, title: copy2.notFound, notFound: true, noindex: true };
    const basePath = `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`;
    const title = locale === "fr" ? `Pi\xE8ces d\xE9tach\xE9es ${product.name} | Interpanco` : locale === "ar" ? `\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 ${product.name} | Interpanco` : `${product.name} spare parts | Interpanco`;
    const description = locale === "fr" ? `Demandez \xE0 Interpanco de v\xE9rifier la compatibilit\xE9 et la disponibilit\xE9 des pi\xE8ces d\xE9tach\xE9es pour ${product.name}.` : locale === "ar" ? `\u0627\u0637\u0644\u0628 \u0645\u0646 \u0625\u0646\u062A\u0631 \u0628\u0627\u0646\u0643\u0648 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0648\u0627\u0641\u0642 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0648\u062A\u0648\u0641\u0631\u0647\u0627 \u0644\u0637\u0631\u0627\u0632 ${product.name}.` : `Ask Interpanco to check replacement-part compatibility and availability for ${product.name}.`;
    return { ...base, title, description, canonicalPath: localizedPath2(basePath, locale), ogImage: absoluteSeoImage2(product.image), ogImageAlt: product.name };
  }
  if (path2.toLowerCase() === "/admin") return { ...base, title: "Private product management | Interpanco", noindex: true };
  const match = path2.match(/^\/products\/([^/]+)$/i);
  if (match) {
    const product = products.find((item) => item.slug === match[1]);
    if (!product) return { ...base, title: copy2.notFound, notFound: true, noindex: true };
    const canonicalPath = localizedPath2(`/products/${encodeURIComponent(product.slug)}`, locale);
    const url2 = SITE_ORIGIN2 + canonicalPath;
    const images = Array.from(new Set([product.image, ...product.gallery].map(absoluteSeoImage2).filter((value) => Boolean(value))));
    const wheelchair = isWheelchairProduct2(product);
    const titleCategory = wheelchair ? locale === "fr" ? "Fauteuil roulant \xE9lectrique" : locale === "ar" ? "\u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643 \u0643\u0647\u0631\u0628\u0627\u0626\u064A" : "Electric wheelchair" : locale === "fr" ? "Trottinette \xE9lectrique" : locale === "ar" ? "\u0633\u0643\u0648\u062A\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A" : "Electric scooter";
    const description = textSummary2(`${product.name} \u2014 ${product.price}. ${product.description}`);
    const structuredData = [];
    const isRealProduct = managed && !isIllustrativeProduct2(product);
    if (isRealProduct) {
      const data = { "@context": "https://schema.org", "@type": "Product", "@id": `${url2}#product`, name: product.name, description: textSummary2(product.description, 1e3), image: images, category: product.category, url: url2 };
      const amount = numericCatalogPrice2(product.price);
      if (isOrderablePrice2(product.price) && /(?:MAD|DH|د\.م\.)/i.test(product.price) && !product.price.includes("$") && amount !== null && amount > 0) {
        data.offers = { "@type": "Offer", url: url2, priceCurrency: "MAD", price: amount.toFixed(2), seller: { "@id": `${SITE_ORIGIN2}/#organization`, "@type": "Organization", name: SITE_NAME2 } };
      }
      structuredData.push(data, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: seoCopy2[locale].heading, item: SITE_ORIGIN2 + localizedPath2("/", locale) },
        { "@type": "ListItem", position: 2, name: product.name, item: url2 }
      ] });
    }
    return { ...base, title: `${product.name} \u2013 ${titleCategory} | Interpanco`, description, canonicalPath, ogImage: images[0], ogImageAlt: product.name, noindex: !isRealProduct, structuredData };
  }
  return { ...base, title: copy2.notFound, notFound: true, noindex: true };
}

// server/seoHtml.ts
import superjson2 from "superjson";
var escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
var safeJson = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function buildHeadTags(head) {
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  const url = head.canonicalPath ? SITE_ORIGIN2 + head.canonicalPath : void 0;
  const image = absoluteSeoImage2(head.ogImage);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${head.noindex || head.notFound ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:site_name" content="${SITE_NAME2}" />`,
    `<meta property="og:locale" content="${{ en: "en_US", fr: "fr_MA", ar: "ar_MA" }[head.locale]}" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`
  ];
  if (url) {
    tags.push(`<link rel="canonical" href="${escapeHtml(url)}" />`, `<meta property="og:url" content="${escapeHtml(url)}" />`);
    if (!head.noindex && !head.notFound) {
      const path2 = head.canonicalPath.split("?")[0];
      for (const locale of SEO_LOCALES2) tags.push(`<link rel="alternate" hreflang="${locale}" href="${escapeHtml(SITE_ORIGIN2 + localizedPath2(path2, locale))}" />`);
      tags.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_ORIGIN2 + path2)}" />`);
    }
  }
  if (image) tags.push(`<meta property="og:image" content="${escapeHtml(image)}" />`, `<meta property="og:image:alt" content="${escapeHtml(head.ogImageAlt || SITE_NAME2)}" />`, `<meta name="twitter:image" content="${escapeHtml(image)}" />`);
  for (const data of head.structuredData ?? []) tags.push(`<script type="application/ld+json" data-interpanco-seo>${safeJson(data)}</script>`);
  return tags.join("\n");
}
function composeHtml(template, appHtml, head, state) {
  const stateScript = state === void 0 ? "" : `<script>window.__RQ_STATE__ = ${safeJson(superjson2.serialize(state))}; window.__SSR_LOCALE__ = ${safeJson(head.locale)};</script>`;
  return template.replace("</body>", () => `${stateScript}</body>`).replace("<!--app-lang-->", () => head.locale).replace("<!--app-dir-->", () => head.locale === "ar" ? "rtl" : "ltr").replace("<!--app-head-->", () => buildHeadTags(head)).replace("<!--app-html-->", () => appHtml);
}
function fallbackHtml(template, url) {
  const head = buildPageSeo2("/", new URL(url, SITE_ORIGIN2).searchParams.get("lang") === "fr" ? "fr" : new URL(url, SITE_ORIGIN2).searchParams.get("lang") === "ar" ? "ar" : "en");
  const path2 = decodedPath2(url).toLowerCase();
  const internal = path2 === "/admin" || path2.startsWith("/admin/") || path2.startsWith("/__manus__/") || path2 === "/panco-tidb-schema.sql";
  return composeHtml(template, "", { ...head, canonicalPath: void 0, structuredData: void 0, noindex: internal });
}

// server/seoRoutes.ts
var ROBOTS_TXT = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /__manus__/
Disallow: /panco-tidb-schema.sql

Sitemap: ${SITE_ORIGIN2}/sitemap.xml
`;
function normalizeSeoPath(req, res, next) {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const query = req.originalUrl.slice(req.path.length);
  if (req.path === "/index.html") return res.redirect(301, "/" + query);
  if (req.path !== "/" && /\/+$/g.test(req.path)) {
    const target = (req.path.replace(/\/+$/, "") || "/").replace(/^\/\/+/, "/");
    return res.redirect(301, target + query);
  }
  const normalized = req.path.replace(/^\/(products|contact|admin|privacy|trouver-mes-pieces|ma-trottinette|wheelchairs)(?=\/|$)/i, (_, segment) => "/" + segment.toLowerCase());
  if (normalized !== req.path) return res.redirect(301, normalized + query);
  next();
}
function buildSitemap(records) {
  const products = records.filter((product) => product.published && !isIllustrativeProduct2(product)).map(normalizeProductMedia2);
  const pages = [{ path: "/", images: [] }, { path: "/wheelchairs", images: [] }, { path: "/contact", images: [] }, { path: "/privacy", images: [] }, { path: "/ma-trottinette", images: [] }, { path: "/trouver-mes-pieces", images: [] }, ...products.flatMap((product) => [{
    path: `/products/${encodeURIComponent(product.slug)}`,
    images: Array.from(new Set([product.image, ...product.gallery].map(absoluteSeoImage2).filter((image) => Boolean(image))))
  }, ...!isWheelchairProduct2(product) && !/accessor|accessoire|ملحق/i.test(product.category) ? [{
    path: `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`,
    images: [absoluteSeoImage2(product.image)].filter((image) => Boolean(image))
  }] : []])];
  const entries = pages.flatMap((page) => SEO_LOCALES2.map((locale) => {
    const alternatives = SEO_LOCALES2.map((language) => `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeHtml(SITE_ORIGIN2 + localizedPath2(page.path, language))}"/>`).join("");
    const images = page.images.map((image) => `<image:image><image:loc>${escapeHtml(image)}</image:loc></image:image>`).join("");
    return `<url><loc>${escapeHtml(SITE_ORIGIN2 + localizedPath2(page.path, locale))}</loc>${alternatives}<xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_ORIGIN2 + page.path)}"/>${images}</url>`;
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("\n")}
</urlset>
`;
}
function registerSeoRoutes(app2) {
  app2.use(normalizeSeoPath);
  app2.get("/robots.txt", (_req, res) => res.type("text/plain").send(ROBOTS_TXT));
  app2.get("/sitemap.xml", async (_req, res) => {
    try {
      const records = await listCatalogItems(true, true);
      res.set("Cache-Control", "no-cache").type("application/xml").send(buildSitemap(records));
    } catch (error) {
      console.error("[SEO] Sitemap catalog unavailable", error);
      res.status(503).set("Retry-After", "300").type("text/plain").send("Sitemap temporarily unavailable. Please retry.");
    }
  });
}

// server/announcementStore.ts
import { eq as eq3 } from "drizzle-orm";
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
    const [row] = await db.select().from(announcementSettings).where(eq3(announcementSettings.id, 1)).limit(1);
    if (!row) return defaultAnnouncementConfig;
    return { enabled: row.enabled, messages: parseMessages(row.messagesJson).slice(0, 12), backgroundColor: row.backgroundColor, textColor: row.textColor, fontStyle: row.fontStyle, rotationSeconds: row.rotationSeconds };
  } catch (error) {
    announcementStorageUnavailable = true;
    console.warn("[Announcements] Falling back to the default bar:", error);
    return defaultAnnouncementConfig;
  }
}

// server/ssrCaller.ts
function buildSsrPrefetch(_req, _res) {
  return {
    catalog: () => listCatalogItems(true, true),
    announcement: () => getAnnouncementConfig()
  };
}

// server/vercelStorefront.ts
var app = express();
registerSeoRoutes(app);
app.use("*", async (req, res) => {
  const template = await fs.promises.readFile(path.resolve(process.cwd(), "dist/public/index.html"), "utf-8");
  try {
    const result = await render(req.originalUrl, buildSsrPrefetch(req, res));
    res.status(result.head.notFound ? 404 : 200).set("Cache-Control", "no-cache").type("html").end(composeHtml(template, result.html, result.head, result.dehydratedState));
  } catch (error) {
    console.error("[SSR] render failed, serving shell:", error);
    res.status(200).set("Cache-Control", "no-cache").type("html").end(fallbackHtml(template, req.originalUrl));
  }
});
var vercelStorefront_default = app;
export {
  vercelStorefront_default as default
};
