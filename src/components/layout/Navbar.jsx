import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, Sparkles, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { portfolioData } from "../../data/portfolioData";

const navItems = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Experience", href: "timeline" },
  { label: "Coding", href: "achievements" },
  { label: "Contact", href: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return undefined;

    const sectionIds = ["hero", ...navItems.map((i) => i.href)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`no-print fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/70 bg-[#06070a]/80 py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => handleNavClick("hero")}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0d111a] transition-colors group-hover:border-sky-400/50">
            <span className="font-display text-base font-bold text-white">
              GP<span className="text-sky-400">.</span>
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold text-white">
              {portfolioData.profile.name}
            </p>
            <p className="font-mono text-[11px] text-slate-400">
              Full Stack · Data Analyst
            </p>
          </div>
        </button>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = location.pathname === "/" && activeSection === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-sky-400/20 bg-sky-400/10"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0d111a] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/40 hover:text-sky-300"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/15 transition-transform hover:scale-[1.02]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0d111a] text-slate-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-b border-slate-800 bg-[#080a0f]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 flex gap-3 border-t border-slate-800 pt-4">
                <Link
                  to="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </Link>
                <button
                  type="button"
                  onClick={() => handleNavClick("contact")}
                  className="flex-1 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
                >
                  Hire Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
