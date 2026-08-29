import { useScrollProgress } from "../lib/hooks";

export default function ScrollProgress() {
  const p = useScrollProgress();
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent">
      <div
        className="h-full origin-left transition-transform duration-150 ease-out"
        style={{
          transform: `scaleX(${p})`,
          background:
            "linear-gradient(90deg, var(--c-blue), var(--c-teal), var(--c-crimson))",
        }}
      />
    </div>
  );
}
