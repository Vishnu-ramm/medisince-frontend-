import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Droplets, Timer } from "lucide-react";
import { bloodGroups, bloodStages } from "../lib/mock";
import { PipelineFallback } from "./Fallbacks";
import { Reveal } from "./Reveal";
import SectionHead from "./SectionHead";
import Counter from "./Counter";
import { useCanRender3D, useInView } from "../lib/hooks";
import { useTheme } from "../lib/theme";

const BloodPipeline = lazy(() => import("../three/BloodPipeline"));

export default function BloodBank() {
  const { dark } = useTheme();
  const can3D = useCanRender3D();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="blood" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-80 blur-3xl"
        style={{
          background:
            "radial-gradient(45% 50% at 50% 50%, color-mix(in srgb, var(--c-crimson) 18%, transparent), transparent 72%)",
        }}
      />
      <div className="mx-auto w-[min(1240px,92vw)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Blood bank spotlight"
            title="Every unit, traced from shelf to patient."
            copy="Units move through a governed lifecycle. The conveyor below mirrors that state machine — each vial changes colour as it crosses a gate."
          />
          <Reveal delay={0.2}>
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
              <AlertTriangle className="h-5 w-5 text-crimson" />
              <div>
                <p className="text-[12.5px] font-bold text-ink">O− below safety floor</p>
                <p className="text-[11.5px] text-ink3">2 donor drives auto-queued</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} tilt>
          <div className="glass relative mt-12 h-[320px] overflow-hidden rounded-3xl sm:h-[380px] lg:h-[420px]">
            <div className="absolute inset-0 grid-bg opacity-50" />
            {can3D ? (
              <Suspense fallback={<PipelineFallback />}>
                <BloodPipeline dark={dark} />
              </Suspense>
            ) : (
              <PipelineFallback />
            )}
            <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2">
              <Droplets className="h-4 w-4 text-crimson" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-ink3 uppercase">
                unit lifecycle · live
              </span>
            </div>
          </div>
        </Reveal>

        <div ref={ref} className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal delay={0.06}>
            <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-4">
              {bloodStages.map((s, i) => (
                <div
                  key={s.key}
                  className="glass group relative overflow-hidden rounded-2xl p-4 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ background: s.color }}
                  />
                  <p className="text-[11px] font-bold tracking-[0.14em] text-ink3 uppercase">
                    {s.label}
                  </p>
                  <p
                    className="font-display mt-2 text-[30px] leading-none font-extrabold"
                    style={{ color: s.color }}
                  >
                    <Counter value={s.value} duration={1500 + i * 180} />
                  </p>
                  <p className="mt-1.5 text-[11.5px] text-ink3">units · today</p>
                  <span
                    className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                    style={{
                      background: `color-mix(in srgb, ${s.color} 40%, transparent)`,
                      opacity: 0.3,
                    }}
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="glass rounded-3xl p-5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold tracking-[0.2em] text-ink3 uppercase">
                  Group inventory
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink3">
                  <Timer className="h-3.5 w-3.5" /> refreshed 12s ago
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                {bloodGroups.map((g, i) => {
                  const pct = Math.round((g.units / g.capacity) * 100);
                  const low = pct < 40;
                  return (
                    <div key={g.group}>
                      <div className="flex items-baseline justify-between">
                        <span className="tabnum text-[13px] font-bold text-ink">
                          {g.group}
                        </span>
                        <span
                          className="tabnum text-[12px] font-bold"
                          style={{
                            color: low ? "var(--c-crimson)" : "var(--c-teal)",
                          }}
                        >
                          {g.units}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brd">
                        <motion.span
                          className="block h-full rounded-full"
                          style={{
                            background: low
                              ? "var(--c-crimson)"
                              : "linear-gradient(90deg, var(--c-teal), var(--c-blue))",
                          }}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${pct}%` } : { width: 0 }}
                          transition={{
                            duration: 1.1,
                            delay: 0.1 + i * 0.07,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 border-t border-brd pt-3 text-[11.5px] leading-relaxed text-ink3">
                Cross-match holds, expiry windows and issue receipts are written to
                the same audit ledger the administrator console reads.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
