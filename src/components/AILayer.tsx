import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { aiPanels } from "../lib/mock";
import { Reveal, TiltCard } from "./Reveal";
import SectionHead from "./SectionHead";

function Spark({ path, dur, delay, color, r = 3.4 }: {
  path: string;
  dur: string;
  delay: string;
  color: string;
  r?: number;
}) {
  return (
    <circle r={r} fill={color} filter="url(#spark-glow)">
      <animateMotion
        dur={dur}
        begin={delay}
        repeatCount="indefinite"
        path={path}
        rotate="auto"
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        dur={dur}
        begin={delay}
        repeatCount="indefinite"
      />
    </circle>
  );
}

const P1 = "M 168 250 C 300 110 400 96 500 168";
const P2 = "M 500 168 C 604 96 712 112 834 250";
const P3 = "M 168 250 C 380 360 640 360 834 250";

export default function AILayer() {
  return (
    <section id="ai" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--c-violet) 20%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto w-[min(1240px,92vw)]">
        <SectionHead
          eyebrow="Unified AI layer"
          title="Three assistants sharing one clinical context."
          copy="The AI layer sits above every role workspace. Nothing is siloed — a lab result summarised for a doctor instantly reshapes the patient's diet plan and assistant guidance."
          align="center"
        />

        <div className="relative mt-14">
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="spark-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="3.4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {[P1, P2, P3].map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="var(--c-brd2)"
                strokeWidth="1"
                strokeDasharray="5 7"
                opacity="0.75"
              />
            ))}
            <Spark path={P1} dur="3.6s" delay="0s" color="var(--c-teal)" />
            <Spark path={P1} dur="3.6s" delay="1.8s" color="var(--c-blue)" r={2.4} />
            <Spark path={P2} dur="4.1s" delay="0.7s" color="var(--c-violet)" />
            <Spark path={P2} dur="4.1s" delay="2.5s" color="var(--c-teal)" r={2.4} />
            <Spark path={P3} dur="5.2s" delay="1.2s" color="var(--c-blue)" r={2.8} />
          </svg>

          <div className="grid gap-5 lg:grid-cols-3">
            {aiPanels.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.id} delay={i * 0.1} tilt>
                  <TiltCard
                    className={`group rounded-3xl ${i === 1 ? "lg:-mt-10" : ""}`}
                  >
                    <motion.div
                      animate={{ y: [0, -9, 0] }}
                      transition={{
                        duration: 7 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.6,
                      }}
                      className="glass relative overflow-hidden rounded-3xl p-6"
                    >
                      <span
                        className="absolute -top-16 -right-14 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90"
                        style={{
                          background: `color-mix(in srgb, ${p.accent} 34%, transparent)`,
                          opacity: 0.45,
                        }}
                      />
                      <div className="relative flex items-center gap-3">
                        <span
                          className="grid h-11 w-11 place-items-center rounded-2xl"
                          style={{
                            background: `color-mix(in srgb, ${p.accent} 16%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${p.accent} 36%, transparent)`,
                          }}
                        >
                          <Icon className="h-5 w-5" style={{ color: p.accent }} />
                        </span>
                        <div>
                          <h3 className="font-display text-[19px] font-bold text-ink">
                            {p.title}
                          </h3>
                          <p
                            className="text-[11.5px] font-bold tracking-[0.12em] uppercase"
                            style={{ color: p.accent }}
                          >
                            {p.line}
                          </p>
                        </div>
                      </div>

                      <p className="relative mt-4 text-[13.5px] leading-relaxed text-ink2">
                        {p.body}
                      </p>

                      <div className="relative mt-5 space-y-2">
                        {p.sample.map((s, k) => (
                          <div
                            key={k}
                            className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-snug ${
                              s.who === "ai"
                                ? "ml-auto font-semibold text-ink"
                                : "text-ink2"
                            }`}
                            style={{
                              background:
                                s.who === "ai"
                                  ? `color-mix(in srgb, ${p.accent} 14%, transparent)`
                                  : "var(--c-glass2)",
                              border: `1px solid ${
                                s.who === "ai"
                                  ? `color-mix(in srgb, ${p.accent} 28%, transparent)`
                                  : "var(--c-brd)"
                              }`,
                            }}
                          >
                            {s.text}
                          </div>
                        ))}
                      </div>

                      <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-brd pt-4">
                        {p.bullets.map((b) => (
                          <span
                            key={b}
                            className="chip rounded-full border border-brd px-2.5 py-1 text-[11px] font-semibold text-ink2"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="glass mx-auto mt-10 flex max-w-3xl items-center gap-3 rounded-2xl px-5 py-4">
            <Cpu className="h-5 w-5 shrink-0 text-teal" />
            <p className="text-[13px] leading-relaxed text-ink2">
              <span className="font-bold text-ink">Context bus:</span> assistants
              subscribe to the same encrypted event stream — admissions, labs,
              dispensing and blood issue all publish to it. Demo runs on mock data
              only.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
