// Self-hosted Inter variable: same origin, preloadable, no third-party
// connection, and we control font-display. Replaces the Google Fonts CDN link.
import '@fontsource-variable/inter'
import { createRoot } from 'react-dom/client'
import App, { preloadRoute } from './App.tsx'
import './index.css'

// Keep the pre-built HTML visible until this page's code is ready (max 4 s).
Promise.race([preloadRoute(window.location.pathname), new Promise((r) => setTimeout(r, 4000))]).finally(() => {
  createRoot(document.getElementById("root")!).render(<App />);
});

// After a new deploy, a page that was already open can ask for a file that no
// longer exists. Reload once to get the fresh version instead of a blank page.
window.addEventListener("vite:preloadError", (e) => {
  // One reload per minute at most: enough to pick up the new deploy, never a loop.
  try {
    const last = Number(sessionStorage.getItem("pgx-reloaded") || 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem("pgx-reloaded", String(Date.now()));
  } catch {
    /* storage can be blocked; reload anyway */
  }
  e.preventDefault();
  window.location.reload();
});
