import NumberFlow from "@number-flow/react";
import { useEffect, useRef, useState } from "react";

// Rolls from 0 to `to` once the number scrolls into view. The HTML carries the real number, so it reads right before React runs.
export default function Count({ to, suffix = "", className = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);
  const [rolling, setRolling] = useState(false);
  useEffect(() => {
    setValue(0); // not animated: the roll is switched on only together with the real number
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRolling(true);
        setValue(to);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className={className}>
      <NumberFlow value={value} animated={rolling} suffix={suffix} locales="ru-RU" transformTiming={{ duration: 1100, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }} />
    </span>
  );
}
