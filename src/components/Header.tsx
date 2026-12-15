import { BrandMark, BrandWordmark } from "@/components/BrandMark";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { scrollToTop } from "@/components/ScrollToHash";
import { Link, useLocation } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

// Short, sentence-case menu that follows the buyer's questions: what is it,
// can I see it, what does it cost, who are you. Service and legal pages stay
// in the footer.
const navigation = [
  { name: "How it works", href: "/#lead-assistant" },
  { name: "Demo", href: "/#demo" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/#about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const NAV_LINK_CLASS =
  "relative text-sm font-medium text-foreground/70 transition-colors duration-300 hover:text-foreground py-2";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { pathname } = useLocation();

  // On the home page the logo and "Home" are links to the page you are already
  // on, so React Router does nothing. Scroll to the top instead.
  const goHome = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) window.history.replaceState(null, "", "/");
      setIsMenuOpen(false);
      scrollToTop();
    }
  };

  // The header now stays mounted between pages, so close the mobile menu on navigation.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const NavLink = ({ name, href }: { name: string; href: string }) => (
    <Link
      to={href}
      onClick={href === "/" ? goHome : undefined}
      className={NAV_LINK_CLASS}
      onMouseEnter={() => setHovered(name)}
      onMouseLeave={() => setHovered(null)}
    >
      {name}
      {hovered === name && (
        <m.span
          layoutId="nav-underline"
          className="absolute -bottom-0.5 left-0 right-0 h-px bg-primary"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/95 border-border"
            : "bg-transparent border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" onClick={goHome} aria-label="PopupGenix home" className="flex shrink-0 items-center space-x-3 mr-6">
              <BrandMark className="h-9 w-9 text-primary" title="PopupGenix logo" />
              <BrandWordmark className="text-lg font-bold" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navigation.map((item) => (
                <NavLink key={item.name} {...item} />
              ))}
            </div>

            {/* Theme Toggle */}
            <div className="hidden md:flex items-center">
              <ThemeToggle />
            </div>

            {/* Mobile: theme toggle + menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <ThemeToggle />
              <button
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                type="button"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation - Full-screen takeover */}
      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] md:hidden bg-background"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-20 px-6">
              <Link to="/" onClick={(e) => { goHome(e); setIsMenuOpen(false); }} aria-label="PopupGenix home" className="flex items-center space-x-3">
                <BrandMark className="h-9 w-9 text-primary" title="PopupGenix logo" />
                <BrandWordmark className="text-lg font-bold" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-secondary transition-colors"
                aria-label="Close menu"
                type="button"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col h-[calc(100%-5rem)] overflow-y-auto overscroll-contain px-6 pb-10">
              <div className="flex flex-col gap-1 pt-6">
                {navigation.map((item, i) => (
                  <m.div
                    key={item.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={item.href}
                      className="block py-3 text-3xl font-bold tracking-tight text-foreground"
                      onClick={(e) => { if (item.href === "/") goHome(e); setIsMenuOpen(false); }}
                    >
                      {item.name}
                    </Link>
                  </m.div>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
