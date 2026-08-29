import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { ClusterFallback } from "./Fallbacks";
import { RevealWords } from "./Reveal";
import { useCanRender3D } from "../lib/hooks";
import { useTheme } from "../lib/theme";

const IconCluster = lazy(() => import("../three/IconCluster"));

const TAGS = [
  "one login, six intelligent workspaces.",
  "beds, blood and bills on a single clock.",
  "AI that reads the chart before you do.",
  "a hospital that answers in real time.",
];

export default function Hero() {
  const { dark } = useTheme();
  const can3D = useCanRender3D();
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TAGS.length), 3400);
    return () => clearInterval(t);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="aurora relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{ background: "linear-gradient(to bottom, transparent, var(--c-bg))" }}
      />

      <div className="mx-auto grid w-[min(1240px,92vw)] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5"
          >
            <span className="relative grid h-6 w-6 place-items-center rounded-full bg-teal/15">
              <span className="pulse-ring absolute inset-0 rounded-full border border-teal" />
              <Sparkles className="h-3.5 w-3.5 text-teal" />
            </span>
            <span className="text-[12px] font-semibold tracking-[0.06em] text-ink2">
              Unified AI layer · 6 role workspaces · live ops
            </span>
          </motion.div>

          <h1 className="font-display mt-6 text-[clamp(2.3rem,5.6vw,4.2rem)] leading-[0.98] font-extrabold text-ink">
            <RevealWords text="MediSync AI" delay={0.1} />
            <span className="mt-2 block text-[clamp(1.25rem,2.5vw,2rem)] leading-[1.12] font-bold text-ink2">
              <RevealWords
                text="Role-Based Intelligent Hospital Management Framework"
                delay={0.28}
              />
            </span>
          </h1>

          <div className="mt-6 h-[58px] sm:h-[46px]">
            <p className="max-w-xl text-[15.5px] leading-relaxed text-ink2">
              Every department, every record, every unit of blood —{" "}
              <span className="relative inline-block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block font-semibold text-ink"
                  >
                    {TAGS[i]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => go("roles")}
              className="group inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(135deg, var(--c-blue), color-mix(in srgb, var(--c-teal) 80%, var(--c-blue)))",
                boxShadow:
                  "0 18px 40px -18px color-mix(in srgb, var(--c-blue) 85%, transparent)",
              }}
            >
              Explore the framework
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => go("dashboard")}
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-[14px] font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              See the live dashboard
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-brd pt-6"
          >
            {[
              ["6", "role workspaces"],
              ["24", "connected modules"],
              ["99.98%", "demo uptime"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="tabnum text-[19px] font-bold text-ink">{v}</p>
                <p className="text-[11.5px] font-medium tracking-[0.08em] text-ink3 uppercase">
                  {l}
                </p>
              </div>
            ))}
            <div className="ml-auto hidden items-center gap-2 text-[11.5px] font-semibold text-ink3 sm:flex">
              <ShieldCheck className="h-4 w-4 text-teal" />
              Mock data · no PHI · frontend demo
            </div>
          </motion.div>
        </div>

        <div className="relative h-[340px] sm:h-[420px] lg:h-[560px]">
          {can3D ? (
            <Suspense fallback={<ClusterFallback />}>
              <IconCluster dark={dark} />
            </Suspense>
          ) : (
            <ClusterFallback />
          )}
          {can3D && (
            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] font-semibold tracking-[0.16em] text-ink3 uppercase">
              move your cursor
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
