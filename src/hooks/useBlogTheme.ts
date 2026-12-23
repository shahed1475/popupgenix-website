import { useEffect } from "react";

// The blog uses the brand palette (Ink and Cloud) instead of the site's
// green-tinted greys. The class sits on <html> so the header, page and
// footer all change together, and it is removed when the visitor leaves the
// blog, so the home page (and its 3D robot background) stays as it is.
export const BLOG_THEME_CLASS = "blog-brand";

export function useBlogTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add(BLOG_THEME_CLASS);
    return () => root.classList.remove(BLOG_THEME_CLASS);
  }, []);
}
