import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Circle,
  LayoutGrid,
  Search,
} from "lucide-react";
import {
  activityFeed,
  admissionsSeries,
  dashboardStats,
  departmentLoad,
} from "../lib/mock";
import { Reveal } from "./Reveal";
import SectionHead from "./SectionHead";
import Counter from "./Counter";
import { useInView } from "../lib/hooks";
import { useTheme } from "../lib/theme";

const toneMap: Record<string, string> = {
  teal: "var(--c-teal)",
  crimson: "var(--c-crimson)",
  amber: "var(--c-amber)",
  violet: "var(--c-violet)",
  blue: "var(--c-blue)",
};

function AreaChart({ active }: { active: boolean }) {
  const w = 520;
  const h = 150;
  const max = Math.max(...admissionsSeries) * 1.12;
  const pts = admissionsSeries.map((v, i) => {
    const x = (i / (admissionsSeries.length - 1)) * w;
    const y = h - (v / max) * h;
    return [x, y] as const;
  });
  const line = pts
    .map(([x, y], i) => {
      if (i === 0) return `M ${x} ${y}`;
      const [px, py] = pts[i - 1];
      const cx = (px + x) / 2;
      return `C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`;
    })
    .join(" ");
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-[150px] w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--c-teal)" stopOpacity="0.42" />
          <stop offset="100%" stopColor="var(--c-teal)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line
          key={g}
          x1="0"
          x2={w}
          y1={h * g}
          y2={h * g}
          stroke="var(--c-brd)"
          strokeWidth="1"
        />
      ))}
      <motion.path
        d={area}
        fill="url(#areaFill)"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--c-teal)"
        strokeWidth="2.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
      {pts.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="2.6"
          fill="var(--c-blue)"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}

export default function DashboardPreview() {
  const { dark, toggle } = useTheme();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="dashboard" className="relative py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,92vw)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Live dashboard preview"
            title="The command centre, at a glance."
            copy="Counters animate as they enter view. Flip to command-centre mode for the night-shift palette — the same data, tuned for low-light wards."
          />
          <Reveal delay={0.2}>
            <button
              onClick={toggle}
              className="glass inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              <span
                className="relative h-5 w-9 rounded-full transition-colors"
                style={{ background: dark ? "var(--c-teal)" : "var(--c-brd2)" }}
              >
                <motion.span
                  className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow"
                  animate={{ left: dark ? 18 : 2 }}
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                />
              </span>
              Command-centre mode
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1} tilt>
          <div ref={ref} className="glass mt-12 overflow-hidden rounded-3xl p-3 sm:p-4">
            {/* chrome */}
            <div className="flex items-center gap-3 px-2 pb-3">
              <div className="flex gap-1.5">
                {["var(--c-crimson)", "var(--c-amber)", "var(--c-teal)"].map((c) => (
                  <span
                    key={c}
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <div className="ml-2 flex flex-1 items-center gap-2 rounded-lg border border-brd bg-glass2 px-3 py-1.5">
                <Search className="h-3.5 w-3.5 text-ink3" />
                <span className="truncate text-[11.5px] text-ink3">
                  medisync.app / administrator / overview
                </span>
              </div>
              <span className="hidden items-center gap-1.5 text-[11px] font-bold text-teal sm:inline-flex">
                <Circle className="h-2 w-2 fill-current" /> LIVE
              </span>
              <Bell className="h-4 w-4 text-ink3" />
            </div>

            <div className="grid gap-3 lg:grid-cols-[190px_1fr]">
              {/* sidebar */}
              <aside className="hidden flex-col gap-1 rounded-2xl border border-brd bg-glass2 p-3 lg:flex">
                <p className="px-2 pb-2 text-[10.5px] font-bold tracking-[0.2em] text-ink3 uppercase">
                  Workspace
                </p>
                {[
                  "Overview",
                  "Patients",
                  "Appointments",
                  "Wards & beds",
                  "Pharmacy",
                  "Blood bank",
                  "Billing",
                  "Audit log",
                ].map((s, i) => (
                  <span
                    key={s}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-semibold ${
                      i === 0 ? "text-ink" : "text-ink3"
                    }`}
                    style={
                      i === 0
                        ? {
                            background:
                              "color-mix(in srgb, var(--c-teal) 14%, transparent)",
                            border:
                              "1px solid color-mix(in srgb, var(--c-teal) 30%, transparent)",
                          }
                        : undefined
                    }
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    {s}
                  </span>
                ))}
                <div className="mt-auto rounded-xl border border-brd p-3">
                  <p className="text-[11px] font-bold text-ink">Dr. A. Rehman</p>
                  <p className="text-[10.5px] text-ink3">Administrator</p>
                </div>
              </aside>

              <div className="space-y-3">
                {/* stat grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {dashboardStats.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                          duration: 0.6,
                          delay: i * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group relative overflow-hidden rounded-2xl border border-brd bg-glass2 p-4 transition-transform duration-500 hover:-translate-y-1"
                      >
                        <div className="flex items-start justify-between">
                          <span
                            className="grid h-9 w-9 place-items-center rounded-xl"
                            style={{
                              background: `color-mix(in srgb, ${s.accent} 14%, transparent)`,
                            }}
                          >
                            <Icon className="h-4.5 w-4.5" style={{ color: s.accent }} />
                          </span>
                          <span
                            className="inline-flex items-center gap-0.5 text-[11px] font-bold"
                            style={{
                              color: s.up ? "var(--c-teal)" : "var(--c-amber)",
                            }}
                          >
                            {s.up ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" />
                            )}
                            {s.delta}
                          </span>
                        </div>
                        <p className="font-display mt-3 text-[28px] leading-none font-extrabold text-ink">
                          <Counter value={s.value} duration={1600 + i * 120} />
                        </p>
                        <p className="mt-1.5 text-[12px] font-bold text-ink2">
                          {s.label}
                        </p>
                        <p className="text-[11px] text-ink3">{s.foot}</p>
                        <span
                          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                          style={{ background: s.accent }}
                        />
                      </motion.div>
                    );
                  })}
                </div>

                <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                  {/* chart */}
                  <div className="rounded-2xl border border-brd bg-glass2 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[12.5px] font-bold text-ink">
                          Admissions · last 15 days
                        </p>
                        <p className="text-[11px] text-ink3">
                          rolling 24h intake, all departments
                        </p>
                      </div>
                      <span className="tabnum rounded-lg border border-brd px-2 py-1 text-[11px] font-bold text-teal">
                        +18.4%
                      </span>
                    </div>
                    <div className="mt-4">
                      <AreaChart active={inView} />
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-3 border-t border-brd pt-3">
                      {[
                        ["Avg. stay", "3.4", " days"],
                        ["Readmission", "4.1", "%"],
                        ["OT utilisation", "78", "%"],
                      ].map(([l, v, suffix]) => (
                        <div key={l}>
                          <p className="text-[10.5px] font-semibold tracking-[0.08em] text-ink3 uppercase">
                            {l}
                          </p>
                          <p className="tabnum text-[16px] font-bold text-ink">
                            <Counter
                              value={Number(v)}
                              decimals={v.includes(".") ? 1 : 0}
                              suffix={suffix}
                            />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* dept load + feed */}
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-brd bg-glass2 p-4">
                      <p className="text-[12.5px] font-bold text-ink">
                        Department load
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {departmentLoad.map((d, i) => {
                          const Icon = d.icon;
                          const hot = d.load > 85;
                          return (
                            <div key={d.name} className="flex items-center gap-2.5">
                              <Icon className="h-3.5 w-3.5 shrink-0 text-ink3" />
                              <span className="w-[86px] shrink-0 truncate text-[11.5px] font-semibold text-ink2">
                                {d.name}
                              </span>
                              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-brd">
                                <motion.span
                                  className="block h-full rounded-full"
                                  style={{
                                    background: hot
                                      ? "var(--c-crimson)"
                                      : "linear-gradient(90deg, var(--c-blue), var(--c-teal))",
                                  }}
                                  initial={{ width: 0 }}
                                  animate={inView ? { width: `${d.load}%` } : {}}
                                  transition={{
                                    duration: 1.1,
                                    delay: 0.3 + i * 0.09,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                />
                              </span>
                              <span className="tabnum w-8 shrink-0 text-right text-[11px] font-bold text-ink">
                                {d.load}%
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-brd bg-glass2 p-4">
                      <p className="flex items-center gap-2 text-[12.5px] font-bold text-ink">
                        <Activity className="h-3.5 w-3.5 text-teal" />
                        Live activity
                      </p>
                      <div className="mt-3 space-y-2">
                        {activityFeed.map((a, i) => (
                          <motion.div
                            key={a.time}
                            initial={{ opacity: 0, x: -12 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: toneMap[a.tone] }}
                            />
                            <span className="tabnum shrink-0 text-[11px] text-ink3">
                              {a.time}
                            </span>
                            <span className="text-[11.5px] leading-snug text-ink2">
                              {a.text}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
