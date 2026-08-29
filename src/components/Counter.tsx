import { useCountUp, useInView } from "../lib/hooks";

export default function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1700,
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const shown = useCountUp(value, inView, duration, decimals);
  return (
    <span ref={ref} className={`tabnum ${className}`}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
