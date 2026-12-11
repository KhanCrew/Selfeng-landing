import NumberFlow from "@number-flow/react";
import { useEffect, useRef, useState } from "react";

// Rolls from 0 to `to` once the number scrolls into view.
export default function Count({ to, suffix = "", className = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setValue(to);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className={className}>
      <NumberFlow value={value} suffix={suffix} locales="ru-RU" transformTiming={{ duration: 1100, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }} />
    </span>
  );
}
