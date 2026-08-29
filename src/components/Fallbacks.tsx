import { Dna, Droplet, HeartPulse, Pill, Sparkles } from "lucide-react";
import { zoneHex, zones } from "../three/mapData";

/** Static, CSS-only stand-in for the WebGL hero cluster. */
export function ClusterFallback() {
  const icons = [
    { Icon: HeartPulse, color: "var(--c-crimson)", a: -90 },
    { Icon: Dna, color: "var(--c-blue)", a: -18 },
    { Icon: Droplet, color: "var(--c-crimson)", a: 54 },
    { Icon: Pill, color: "var(--c-teal)", a: 126 },
    { Icon: Sparkles, color: "var(--c-violet)", a: 198 },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div className="absolute inset-[14%] rounded-full border border-brd" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-brd" />
      <div
        className="absolute inset-[30%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--c-teal) 45%, transparent), transparent 70%)",
        }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 200 60" className="w-[46%]" fill="none">
          <path
            d="M4 30h34l8-17 12 34 10-25 7 14h26l7-9 8 18 9-30 8 22h49"
            stroke="var(--c-crimson)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="600"
            style={{ animation: "ecg-dash 4s linear infinite" }}
          />
        </svg>
      </div>
      {icons.map(({ Icon, color, a }, i) => {
        const rad = (a * Math.PI) / 180;
        return (
          <div
            key={i}
            className="glass float-y absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl"
            style={{
              left: `${50 + Math.cos(rad) * 38}%`,
              top: `${50 + Math.sin(rad) * 38}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <Icon className="h-6 w-6" style={{ color }} />
          </div>
        );
      })}
    </div>
  );
}

/** Simplified floorplan used when WebGL is unavailable or motion is reduced. */
export function MapFallback() {
  return (
    <div className="grid h-full grid-cols-2 gap-2.5 p-4 sm:grid-cols-3">
      {zones.map((z) => (
        <div
          key={z.id}
          className="glass relative overflow-hidden rounded-xl p-3"
          style={{ borderColor: "var(--c-brd)" }}
        >
          <span
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{ background: zoneHex[z.color] }}
          />
          <p className="text-[12.5px] leading-tight font-bold text-ink">{z.label}</p>
          <p
            className="tabnum mt-1 text-[11px] font-semibold"
            style={{ color: zoneHex[z.color] }}
          >
            {z.metric}
          </p>
          <p className="mt-0.5 text-[10.5px] leading-snug text-ink3">{z.sub}</p>
        </div>
      ))}
    </div>
  );
}

/** CSS conveyor used instead of the WebGL blood-unit pipeline. */
export function PipelineFallback() {
  const stages = [
    { label: "Available", color: "var(--c-teal)" },
    { label: "Reserved", color: "var(--c-amber)" },
    { label: "Issued", color: "var(--c-blue)" },
    { label: "Transfused", color: "var(--c-crimson)" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-6 p-5">
      <div className="relative h-16 rounded-full border border-brd bg-glass">
        <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-brd2" />
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className="absolute top-1/2 h-6 w-2.5 -translate-y-1/2 rounded-full"
            style={{
              left: 0,
              background: stages[i % 4].color,
              boxShadow: `0 0 14px ${stages[i % 4].color}`,
              animation: `flow-x ${7 + (i % 3)}s linear ${i * 0.9}s infinite`,
              width: "calc(100% - 14px)",
              maxWidth: "10px",
            }}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stages.map((s) => (
          <div key={s.label} className="glass rounded-xl px-3 py-2.5 text-center">
            <span
              className="mx-auto mb-1.5 block h-1.5 w-8 rounded-full"
              style={{ background: s.color }}
            />
            <p className="text-[11px] font-bold tracking-[0.1em] text-ink2 uppercase">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
