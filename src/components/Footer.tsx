import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Github, Linkedin, Twitter } from "lucide-react";
import Logo from "./Logo";
import { Reveal } from "./Reveal";

const COLS = [
  {
    title: "Framework",
    links: ["Role engine", "Resource map", "Blood bank", "Pharmacy", "Billing"],
  },
  {
    title: "AI layer",
    links: ["Health assistant", "Diet planner", "Report summariser", "Context bus"],
  },
  {
    title: "Resources",
    links: ["Design system", "Module map", "Accessibility", "Changelog"],
  },
];

export default function Footer() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden pt-16 pb-10">
      <div className="hairline mx-auto h-px w-[min(1240px,92vw)]" />

      <div className="mx-auto mt-14 w-[min(1240px,92vw)]">
        <Reveal>
          <div
            className="glass relative overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-12"
            style={{
              background:
                "linear-gradient(140deg, color-mix(in srgb, var(--c-blue) 14%, var(--c-glass)), color-mix(in srgb, var(--c-teal) 12%, var(--c-glass)))",
            }}
          >
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[420px] -translate-x-1/2 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--c-teal) 40%, transparent), transparent 70%)",
              }}
            />
            <h3 className="font-display relative text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-extrabold text-ink">
              Ready to run the ward from one screen?
            </h3>
            <p className="relative mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink2">
              Book a guided walkthrough of the MediSync AI framework — six role
              workspaces, live resource map and the full blood-unit lifecycle.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                setSent(true);
              }}
              className="relative mx-auto mt-7 flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSent(false);
                }}
                placeholder="you@hospital.org"
                className="flex-1 rounded-xl border border-brd bg-glass2 px-4 py-3 text-[14px] text-ink placeholder:text-ink3 focus:border-teal focus:outline-none"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-bold text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--c-blue), color-mix(in srgb, var(--c-teal) 80%, var(--c-blue)))",
                }}
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" /> Request noted
                  </>
                ) : (
                  <>
                    Request walkthrough <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </form>
            <p className="relative mt-3 text-[11.5px] text-ink3">
              Frontend demo · nothing is transmitted or stored.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <Reveal>
            <div>
              <div className="flex items-center gap-2.5">
                <Logo className="h-10 w-10" />
                <span className="font-display text-[18px] font-bold text-ink">
                  MediSync<span className="text-teal"> AI</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink2">
                A role-based intelligent hospital management framework — unifying
                clinical, operational and supply workflows under one adaptive AI
                layer.
              </p>
              <div className="mt-5 flex gap-2">
                {[Twitter, Linkedin, Github].map((Icon, i) => (
                  <span
                    key={i}
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-xl border border-brd text-ink2 transition-colors hover:border-brd2 hover:text-teal"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {COLS.map((c, i) => (
            <Reveal key={c.title} delay={0.08 * (i + 1)}>
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-ink3 uppercase">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <button
                        onClick={() =>
                          go(
                            i === 0
                              ? "map"
                              : i === 1
                                ? "ai"
                                : "dashboard"
                          )
                        }
                        className="text-[13.5px] font-medium text-ink2 transition-colors hover:text-teal"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-brd pt-6 sm:flex-row">
            <p className="text-[12px] text-ink3">
              © {new Date().getFullYear()} MediSync AI · Concept interface, mock data
              throughout.
            </p>
            <div className="flex items-center gap-5 text-[12px] text-ink3">
              <span className="cursor-pointer transition-colors hover:text-ink">
                Privacy
              </span>
              <span className="cursor-pointer transition-colors hover:text-ink">
                Terms
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                All systems nominal
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
