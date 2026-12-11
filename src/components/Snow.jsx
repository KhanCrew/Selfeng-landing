import { useEffect } from "react";

// Page-wide snow (@wojcieh/snow-drift). It settles only on the skill icons' top faces
// (the [data-snow-surface] marks in Skills.jsx), never on text. When the icons first come
// into view they are already dressed in snow; tapping one slides its snow off (Skills.jsx).
export default function Snow() {
  useEffect(() => {
    let el, io;
    let gone = false;
    import("@wojcieh/snow-drift").then(() => {
      if (gone) return;
      el = document.createElement("snow-drift");
      const attrs = {
        surfaces: "[data-snow-surface]",
        "flake-style": "soft",
        floor: "false",
        controls: "false",
        "scroll-physics": "false", // scrolling must not shake the caps off
        "storage-key": "none",
        theme: "dark", // white flakes and drifts; the light theme greys them
        "z-index": "30", // under the sticky bar (z-40) and the form sheet (z-50)
      };
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      document.body.append(el);

      const tiles = document.querySelector("#yonalishlar");
      if (!tiles) return;
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.seedDrifts(1);
      }, { threshold: 0.4 });
      io.observe(tiles);
    });
    return () => {
      gone = true;
      io?.disconnect();
      el?.remove();
    };
  }, []);
  return null;
}
