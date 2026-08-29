import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../lib/theme";
import Logo from "./Logo";

const LINKS = [
  { id: "roles", label: "Roles" },
  { id: "ai", label: "AI Layer" },
  { id: "map", label: "Resource Map" },
  { id: "blood", label: "Blood Bank" },
  { id: "dashboard", label: "Dashboard" },
];

export default function Nav() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...LINKS.map((l) => l.id)];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto w-[min(1240px,94vw)]">
        <div
          className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4 ${
            scrolled ? "glass" : "border border-transparent"
          }`}
        >
          <button
            onClick={() => go("hero")}
            className="flex items-center gap-2.5 pr-2"
            aria-label="MediSync AI home"
          >
            <Logo className="h-9 w-9" />
            <span className="font-display text-[17px] font-bold tracking-tight text-ink">
              MediSync<span className="text-teal"> AI</span>
            </span>
          </button>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                  active === l.id ? "text-ink" : "text-ink2 hover:text-ink"
                }`}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg border border-brd bg-glass"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <button
              onClick={toggle}
              aria-label="Toggle command-center mode"
              className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-brd bg-glass text-ink transition-colors hover:border-brd2"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? "moon" : "sun"}
                  initial={{ y: 14, opacity: 0, rotate: -35 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -14, opacity: 0, rotate: 35 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="grid place-items-center"
                >
                  {dark ? (
                    <Moon className="h-[18px] w-[18px] text-teal" />
                  ) : (
                    <Sun className="h-[18px] w-[18px] text-amber" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={() => go("dashboard")}
              className="hidden rounded-xl px-4 py-2.5 text-[13.5px] font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:block"
              style={{
                background:
                  "linear-gradient(135deg, var(--c-blue), color-mix(in srgb, var(--c-teal) 78%, var(--c-blue)))",
                boxShadow: "0 12px 30px -12px color-mix(in srgb, var(--c-blue) 70%, transparent)",
              }}
            >
              Live demo
            </button>

            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-brd bg-glass text-ink lg:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="glass mt-2 overflow-hidden rounded-2xl p-2 lg:hidden"
            >
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-ink2 transition-colors hover:bg-glass2 hover:text-ink"
                >
                  {l.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
