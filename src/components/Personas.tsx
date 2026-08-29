import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { personas } from "../lib/mock";
import { Reveal } from "./Reveal";
import SectionHead from "./SectionHead";

export default function Personas() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <section id="roles" className="relative py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,92vw)]">
        <SectionHead
          eyebrow="Persona showcase"
          title="Six workspaces. One source of truth."
          copy="Role-based access reshapes the entire interface — the same record, rendered for the person reading it. Hover a card to open its module stack."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {personas.map((p, i) => {
            const Icon = p.icon;
            const isFlipped = flipped === p.id;
            return (
              <Reveal key={p.id} delay={i * 0.07} tilt>
                <div
                  className="group h-[290px] [perspective:1400px]"
                  onMouseEnter={() => setFlipped(p.id)}
                  onMouseLeave={() => setFlipped(null)}
                  onClick={() => setFlipped(isFlipped ? null : p.id)}
                >
                  <motion.div
                    className="relative h-full w-full [transform-style:preserve-3d]"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* front */}
                    <div className="glass sheen absolute inset-0 flex flex-col rounded-3xl p-6 [backface-visibility:hidden]">
                      <div className="flex items-start justify-between">
                        <span
                          className="grid h-12 w-12 place-items-center rounded-2xl"
                          style={{
                            background: `color-mix(in srgb, ${p.accent} 16%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${p.accent} 34%, transparent)`,
                          }}
                        >
                          <Icon className="h-6 w-6" style={{ color: p.accent }} />
                        </span>
                        <span className="tabnum text-[11px] font-semibold tracking-[0.14em] text-ink3 uppercase">
                          0{i + 1}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-[24px] font-bold text-ink">
                        {p.role}
                      </h3>
                      <p
                        className="mt-1 text-[12px] font-bold tracking-[0.12em] uppercase"
                        style={{ color: p.accent }}
                      >
                        {p.tag}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-ink2">
                        {p.blurb}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-brd pt-4">
                        <span className="text-[12px] font-semibold text-ink3">
                          {p.stat.label}{" "}
                          <span className="tabnum text-ink">{p.stat.value}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12px] font-bold text-ink2">
                          Modules
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* back */}
                    <div
                      className="absolute inset-0 flex flex-col rounded-3xl p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                      style={{
                        background: `linear-gradient(150deg, color-mix(in srgb, ${p.accent} 16%, var(--c-glass)), var(--c-glass))`,
                        border: `1px solid color-mix(in srgb, ${p.accent} 32%, transparent)`,
                        backdropFilter: "blur(20px) saturate(160%)",
                        WebkitBackdropFilter: "blur(20px) saturate(160%)",
                      }}
                    >
                      <p
                        className="text-[11px] font-bold tracking-[0.18em] uppercase"
                        style={{ color: p.accent }}
                      >
                        {p.role} · modules
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {p.modules.map((m) => (
                          <li
                            key={m}
                            className="flex items-start gap-2.5 text-[13.5px] font-medium text-ink"
                          >
                            <span
                              className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full"
                              style={{
                                background: `color-mix(in srgb, ${p.accent} 22%, transparent)`,
                              }}
                            >
                              <Check
                                className="h-3 w-3"
                                style={{ color: p.accent }}
                                strokeWidth={3}
                              />
                            </span>
                            {m}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-auto text-[11.5px] text-ink3">
                        Scoped by policy · audit-logged
                      </p>
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
