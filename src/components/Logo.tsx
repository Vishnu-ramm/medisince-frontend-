export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative grid place-items-center rounded-xl ${className}`}
      style={{
        background:
          "linear-gradient(140deg, var(--c-blue), color-mix(in srgb, var(--c-teal) 85%, var(--c-blue)))",
        boxShadow: "0 8px 22px -10px color-mix(in srgb, var(--c-blue) 80%, transparent)",
      }}
    >
      <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="none">
        <path
          d="M2 17h6.2l2.6-6.4 4 13.2 3.4-9.1 2.1 4.6H30"
          stroke="white"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
