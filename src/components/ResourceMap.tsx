import { lazy, Suspense, useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { zoneHex, zones } from "../three/mapData";
import { MapFallback } from "./Fallbacks";
import { Reveal } from "./Reveal";
import SectionHead from "./SectionHead";
import { useCanRender3D } from "../lib/hooks";
import { useTheme } from "../lib/theme";

const HospitalMap = lazy(() => import("../three/HospitalMap"));

export default function ResourceMap() {
  const { dark } = useTheme();
  const can3D = useCanRender3D();
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(
    null
  );
  const [focus, setFocus] = useState<string | null>(null);

  const onHover = useCallback((id: string | null, x: number, y: number) => {
    setHover(id ? { id, x, y } : null);
  }, []);

  const activeId = hover?.id ?? focus;
  const active = zones.find((z) => z.id === activeId) ?? null;

  return (
    <section id="map" className="relative py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,92vw)]">
        <SectionHead
          eyebrow="3D isometric resource map"
          title="The whole floor, lit up in real time."
          copy="Rooms, wards, theatres, pharmacy and blood bank rendered as layered blocks. Hover any zone — or a legend row — to raise it and read its live occupancy."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <Reveal tilt>
            <div className="glass relative h-[380px] overflow-hidden rounded-3xl sm:h-[460px] lg:h-[540px]">
              <div className="absolute inset-0 grid-bg opacity-60" />
              {can3D ? (
                <Suspense fallback={<MapFallback />}>
                  <HospitalMap dark={dark} focusId={focus} onHover={onHover} />
                </Suspense>
              ) : (
                <MapFallback />
              )}

              <AnimatePresence>
                {hover && active && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.16 }}
                    className="glass pointer-events-none absolute z-10 w-52 rounded-2xl p-3.5"
                    style={{
                      left: Math.max(8, hover.x),
                      top: Math.max(8, hover.y - 20),
                    }}
                  >
                    <span
                      className="mb-2 block h-1 w-8 rounded-full"
                      style={{ background: zoneHex[active.color] }}
                    />
                    <p className="text-[13.5px] font-bold text-ink">{active.label}</p>
                    <p
                      className="tabnum mt-1 text-[12px] font-bold"
                      style={{ color: zoneHex[active.color] }}
                    >
                      {active.metric}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-snug text-ink3">
                      {active.sub}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {can3D && (
                <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-ink3 uppercase">
                  <MousePointer2 className="h-3.5 w-3.5" />
                  hover a block
                </div>
              )}
            </div>
          </Reveal>

          <div className="flex flex-col gap-3">
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl p-4">
                <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-ink3 uppercase">
                  Zone legend
                </p>
                <div className="scrollbar-none max-h-[330px] space-y-1 overflow-y-auto pr-1 lg:max-h-[400px]">
                  {zones.map((z) => {
                    const on = activeId === z.id;
                    return (
                      <button
                        key={z.id}
                        onMouseEnter={() => setFocus(z.id)}
                        onMouseLeave={() => setFocus(null)}
                        onFocus={() => setFocus(z.id)}
                        onBlur={() => setFocus(null)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-300 ${
                          on ? "translate-x-1" : ""
                        }`}
                        style={{
                          background: on
                            ? `color-mix(in srgb, ${zoneHex[z.color]} 12%, transparent)`
                            : "transparent",
                          border: `1px solid ${
                            on
                              ? `color-mix(in srgb, ${zoneHex[z.color]} 34%, transparent)`
                              : "transparent"
                          }`,
                        }}
                      >
                        <span
                          className="h-8 w-1.5 shrink-0 rounded-full transition-all duration-300"
                          style={{
                            background: zoneHex[z.color],
                            boxShadow: on ? `0 0 14px ${zoneHex[z.color]}` : "none",
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-bold text-ink">
                            {z.label}
                          </span>
                          <span className="block truncate text-[11.5px] text-ink3">
                            {z.sub}
                          </span>
                        </span>
                        <span
                          className="tabnum shrink-0 text-[11.5px] font-bold"
                          style={{ color: zoneHex[z.color] }}
                        >
                          {z.metric}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="glass grid grid-cols-3 gap-2 rounded-3xl p-4 text-center">
                {[
                  ["420", "total beds"],
                  ["11", "zones mapped"],
                  ["5s", "refresh cadence"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="tabnum text-[20px] font-bold text-ink">{v}</p>
                    <p className="text-[10.5px] font-semibold tracking-[0.1em] text-ink3 uppercase">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
