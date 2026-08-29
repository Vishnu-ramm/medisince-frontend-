import { Reveal } from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.22em] text-teal uppercase">
          <span className="h-px w-7 bg-teal" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-4 text-[clamp(1.8rem,3.4vw,2.9rem)] leading-[1.05] font-extrabold text-ink">
          {title}
        </h2>
      </Reveal>
      {copy && (
        <Reveal delay={0.16}>
          <p className="mt-4 text-[15px] leading-relaxed text-ink2">{copy}</p>
        </Reveal>
      )}
    </div>
  );
}
