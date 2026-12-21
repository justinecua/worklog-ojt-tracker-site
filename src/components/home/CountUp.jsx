import { useCountUp } from "../../hooks/useCountUp";

export default function CountUp({ value }) {
  const { ref, shown } = useCountUp(value);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
