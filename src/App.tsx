import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { BrandMark } from "./components/BrandMark";
import { afterIdle } from "@/lib/capability";
import { lazyPage } from "@/lib/lazyPage";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";

import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "./pages/Index";
const NotFound = lazyPage(() => import("./pages/NotFound"));
const Portal = lazyPage(() => import("./pages/Portal"));
const AdminPanel = lazyPage(() => import("./pages/AdminPanel"));

const Contact = lazyPage(() => import("./pages/Contact"));
const Pricing = lazyPage(() => import("./pages/Pricing"));
const OpenSource = lazyPage(() => import("./pages/OpenSource"));
const ProductPage = lazyPage(() => import("./pages/Product"));
const BlogPost = lazyPage(() => import("./pages/BlogPost"));
const WordPressBlog = lazyPage(() => import("./pages/WordPressBlog"));
const PrivacyPolicy = lazyPage(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazyPage(() => import("./pages/CookiePolicy"));
const TermsAndConditions = lazyPage(() => import("./pages/TermsAndConditions"));
const RefundPolicy = lazyPage(() => import("./pages/RefundPolicy"));
import ScrollToHash from "@/components/ScrollToHash";
const ChatWidget = lazy(() => import("@/components/ChatWidget"));

// Service Pages
const AIAndML = lazyPage(() => import("./pages/services/AIAndML"));
const CustomSoftware = lazyPage(() => import("./pages/services/CustomSoftware"));
const WebDevelopment = lazyPage(() => import("./pages/services/WebDevelopment"));
const MobileApps = lazyPage(() => import("./pages/services/MobileApps"));
const CRMAndSaaS = lazyPage(() => import("./pages/services/CRMAndSaaS"));
const CloudAndDevOps = lazyPage(() => import("./pages/services/CloudAndDevOps"));
import { RouteMeta } from "./components/RouteMeta";
import Header from "./components/Header";



// A short fade-in when you move between pages. Skipped on the very first page
// (so it never delays the first paint) and for people who prefer less motion.
// A page file that no longer exists (a new deploy while this tab was open) would
// otherwise leave a blank screen. Reload once for the fresh version; if that
// already happened, show a plain message with a button.
class RouteErrorBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    try {
      const last = Number(sessionStorage.getItem("pgx-reloaded") || 0);
      if (Date.now() - last > 60_000) {
        sessionStorage.setItem("pgx-reloaded", String(Date.now()));
        window.location.reload();
      }
    } catch {
      /* ignore */
    }
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-lg font-semibold">This page could not load.</p>
        <button className="rounded-full bg-primary px-6 py-3 text-primary-foreground" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}

const RouteFade = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const first = useRef(true);
  const animate = !first.current;
  useEffect(() => {
    first.current = false;
  }, []);
  return (
    <div key={pathname} className={animate ? "route-fade" : undefined}>
      {children}
    </div>
  );
};

// Keeps layout stable while a route chunk arrives — no spinner flash, no CLS.
// If a page takes longer than 300 ms (slow network), show a small branded
// loading mark so people know it is working. Fast pages never show it.
const RouteFallback = () => {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setSlow(true), 300);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="min-h-screen bg-background flex items-center justify-center" role="status" aria-live="polite">
      {slow && (
        <div className="flex flex-col items-center gap-3 route-fade">
          <BrandMark className="h-10 w-10 text-primary route-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Loading</span>
        </div>
      )}
    </div>
  );
};

// One navbar for the whole site. It lives outside the page fade, so it never
// disappears or jumps while you move between pages.
const SiteHeader = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin") || pathname.startsWith("/portal") || pathname === "/blog/admin-login") return null;
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <Header />
    </>
  );
};

// The assistant is for visitors, not for signed-in clients or staff.
const ChatGate = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin") || pathname.startsWith("/portal")) return null;
  return (
    <Suspense fallback={null}>
      <ChatWidget />
    </Suspense>
  );
};

// Warm every public page in the background after the first screen is idle, so
// tapping a link opens the next page instantly instead of waiting for its code.
const prefetchPages = () => {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  const loaders = [Contact, WordPressBlog, BlogPost, AIAndML, CustomSoftware, WebDevelopment,
    MobileApps, CRMAndSaaS, CloudAndDevOps, PrivacyPolicy, TermsAndConditions, RefundPolicy, CookiePolicy];
  loaders.forEach((page, i) => setTimeout(() => { page.preload().catch(() => {}); }, i * 150));
  fetch("https://public-api.wordpress.com/wp/v2/sites/shahedalfahad19-xvmtl.wordpress.com/posts?per_page=10&_embed=1")
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (Array.isArray(d)) localStorage.setItem("pgx-blog-posts-v1", JSON.stringify(d)); })
    .catch(() => {});
};

// Load the code for the page the visitor opened before React starts, so the
// pre-built page stays on screen instead of flashing an empty frame.
export function preloadRoute(pathname: string): Promise<unknown> {
  const p = pathname.replace(/\/+$/, "") || "/";
  const map: Record<string, { preload: () => Promise<unknown> }> = {
    "/contact": Contact, "/blog": WordPressBlog, "/privacy": PrivacyPolicy,
    "/terms-and-conditions": TermsAndConditions, "/refund-policy": RefundPolicy, "/cookie-policy": CookiePolicy,
    "/services/ai-machine-learning": AIAndML, "/services/custom-software": CustomSoftware,
    "/services/web-development": WebDevelopment, "/services/mobile-apps": MobileApps,
    "/services/crm-saas": CRMAndSaaS, "/services/cloud-devops": CloudAndDevOps,
  };
  const page = map[p] ?? (p.startsWith("/blog/") ? BlogPost : p.startsWith("/portal") ? Portal : p.startsWith("/admin") ? AdminPanel : null);
  return page ? page.preload().catch(() => {}) : Promise.resolve();
}

const App = () => {
  useEffect(() => afterIdle(prefetchPages, 3000), []);
  return (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
    <Toaster />
    <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToHash />
        <RouteMeta />
        <SiteHeader />
        <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
        <RouteFade>
        <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/open-source" element={<OpenSource />} />
        <Route path="/products/fluxpos" element={<ProductPage slug="fluxpos" />} />
        <Route path="/products/inno-ai" element={<ProductPage slug="inno-ai" />} />
        <Route path="/products/autolead-manager" element={<ProductPage slug="autolead-manager" />} />
         <Route path="/blog" element={<WordPressBlog />} />
         <Route path="/blog/:slug" element={<BlogPost />} />
         <Route path="/blog/admin-login" element={<WordPressBlog adminLogin={true} />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        
        {/* Service Pages */}
        <Route path="/services/ai-machine-learning" element={<AIAndML />} />
        <Route path="/services/custom-software" element={<CustomSoftware />} />
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/mobile-apps" element={<MobileApps />} />
        <Route path="/services/crm-saas" element={<CRMAndSaaS />} />
        <Route path="/services/cloud-devops" element={<CloudAndDevOps />} />
        
        <Route path="/portal/*" element={<Portal />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
        </RouteFade>
        </Suspense>
        </RouteErrorBoundary>
        <ChatGate />
    </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  </ThemeProvider>
  );
};

export default App;
