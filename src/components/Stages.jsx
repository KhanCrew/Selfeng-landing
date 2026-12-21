import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { STAGES } from "../data/content.js";

// Icon and the colour of its "from → to" label, per stage.
const LOOK = [
  { img: "foundation", ink: "#0b7a3e" },
  { img: "building", ink: "#b4521c" },
  { img: "fluency", ink: "#c22f48" },
  { img: "confidence", ink: "#8a6a00" },
];
const LEVELS = ["0", "A1", "A2", "B1", "B2"];
const STEP = 0.4; // seconds between stages; the level bar fills at the same pace
const slideIn = (i) => ({
  hidden: { opacity: 0, x: 48 },
  shown: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.2, duration: 0.6, delay: 0.35 + i * STEP } },
});

// One screen, no pinning: when the section comes into view the level bar fills from 0 to B2,
// and as it passes each level that stage's 3D icon flips in and its text slides in from the right.
export default function StageStory() {
  const n = STAGES.length;
  // Until React runs, global.css shows the stages by itself after a few seconds (.stages:not([data-live])).
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="stages mx-auto max-w-[1000px] px-5 pt-14 pb-4 text-center md:pt-20"
        data-live={live || undefined}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.35 }}
      >
        <h2 className="text-[2.1rem] leading-[1.05] font-black tracking-[-0.025em] text-balance md:text-5xl">
          4 bosqichdan o‘tib <span className="text-coral">B2</span> ga chiqasiz
        </h2>

        <div className="mt-5 md:mt-7" aria-hidden="true">
          <div className="h-3 overflow-hidden rounded-full bg-line">
            <motion.div
              className="h-full origin-left rounded-full bg-linear-to-r from-coral-from to-coral-to"
              variants={{ hidden: { scaleX: 0.03 }, shown: { scaleX: 1, transition: { duration: STEP * n + 0.3, ease: "easeInOut" } } }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[13px] font-black text-ink-soft md:text-[15px]">
            {LEVELS.map((lv) => <span key={lv}>{lv}</span>)}
          </div>
        </div>

        <ol className="mt-6 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-x-10 md:gap-y-8">
          {STAGES.map((s, i) => (
            // items-end: the icon sits on the same line as the bottom of the English bubble.
            <li key={s.name} className="grid grid-cols-[76px_1fr] items-end gap-x-4 md:grid-cols-[96px_1fr]">
              <motion.div
                style={{ transformPerspective: 600 }}
                variants={{
                  hidden: { opacity: 0, scale: 0.3, rotateY: -180 },
                  shown: { opacity: 1, scale: 1, rotateY: 0, transition: { type: "spring", bounce: 0.45, duration: 0.8, delay: 0.2 + i * STEP } },
                }}
              >
                <img src={`/icons/${LOOK[i].img}.webp`} alt="" width="96" height="96" className="story-float size-[76px] max-w-none drop-shadow-[0_14px_18px_rgba(120,50,50,.2)] md:size-24" style={{ animationDelay: `${i * -0.8}s` }} />
              </motion.div>
              <motion.div variants={slideIn(i)}>
                <p className="flex flex-wrap items-baseline justify-center gap-x-2">
                  <span className="text-[1.45rem] leading-tight font-black md:text-[1.8rem]" lang="en">{s.name}</span>
                  <span className="text-[14px] font-black whitespace-nowrap" style={{ color: LOOK[i].ink }}>{s.from} → {s.to}</span>
                </p>
                <p className="mt-1.5 inline-block rounded-[18px] border-2 border-line bg-white px-3.5 py-2 text-[15px] leading-snug font-bold md:text-[17px]" lang="en">{s.en}</p>
              </motion.div>
              <motion.p variants={slideIn(i)} className="col-start-2 mt-1.5 text-[14px] leading-snug font-semibold text-ink-soft md:text-[16px]">{s.uz}</motion.p>
            </li>
          ))}
        </ol>
      </motion.div>
    </MotionConfig>
  );
}
