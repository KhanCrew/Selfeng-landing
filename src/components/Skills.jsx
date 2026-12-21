import { Tabs } from "@base-ui/react/tabs";
import { SKILLS } from "../data/content.js";

// Where snow can rest on each 3D icon: top / left / width of its top face, in % of the icon,
// measured from the icon's alpha (topmost row that is solid for over a third of its width).
// grammar (a check mark) has no such row: its shelf is the tip of the long arm.
const SHELF = {
  grammar: [30, 72, 22], speaking: [25, 34, 36], listening: [13, 32, 37],
  reading: [31, 11, 78], writing: [23, 57, 36], vocabulary: [13, 9, 42],
  phrasal: [26, 33, 54], idioms: [13, 32, 37], collocations: [21, 18, 64],
};

// A tap slides that icon's snow off (the drift physics come from the page snow, see Snow.jsx).
const knock = (shelf) => document.querySelector("snow-drift")?.triggerAvalanche?.(shelf);

// Tap a skill, see one real line from it: the grid is the tab list, the card under it the answer.
export default function Skills() {
  return (
    <Tabs.Root defaultValue={SKILLS[0].icon} className="lg:grid lg:grid-cols-[minmax(0,560px)_1fr] lg:items-center lg:gap-10">
      <Tabs.List className="mx-auto grid max-w-[560px] grid-cols-3 gap-3 md:gap-4 lg:mx-0" aria-label="Kursdagi 9 yo‘nalish">
        {/* No boxes: the chosen icon grows and wiggles, the rest fade back. */}
        {SKILLS.map((s) => (
          <Tabs.Tab
            key={s.icon}
            value={s.icon}
            onClick={(e) => knock(e.currentTarget.querySelector("[data-snow-surface]"))}
            className="tile-pop skill-tab group grid place-content-center justify-items-center gap-1 rounded-[28px] px-1 py-2.5 outline-offset-2 focus-visible:outline-[3px]"
          >
            <span className="skill-icon relative origin-bottom scale-90 transition-[scale] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-active:scale-80 group-data-active:scale-120">
              <img src={`/icons/${s.icon}.webp`} alt="" width="96" height="96" className="block size-[76px] opacity-80 saturate-[.8] transition-[opacity,filter] duration-300 group-hover:opacity-100 group-data-active:opacity-100 group-data-active:saturate-100 md:size-24" />
              <span
                data-snow-surface
                data-snow-max-height="18"
                aria-hidden="true"
                className="absolute h-6 min-w-[62px] -translate-x-1/2"
                style={{ top: `${SHELF[s.icon][0]}%`, left: `${SHELF[s.icon][1] + SHELF[s.icon][2] / 2}%`, width: `${SHELF[s.icon][2]}%` }}
              />
            </span>
            <span lang="en" className="rounded-full px-2 py-0.5 text-center text-[14px] leading-tight font-black whitespace-nowrap text-ink transition-colors group-data-active:bg-coral-night group-data-active:text-sun md:text-[17px]">{s.name}</span>
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {SKILLS.map((s) => (
        <Tabs.Panel key={s.icon} value={s.icon} className="skill-panel mx-auto mt-6 max-w-[560px] rounded-[28px] lg:mx-0 lg:mt-0 lg:max-w-none lg:py-10 bg-coral-night shadow-[0_24px_48px_-24px_rgba(90,10,25,.7)] px-6 py-6 text-white md:px-8 md:py-7">
          <p className="text-[15px] font-black text-sun" lang="en">{s.name}</p>
          {s.fix ? (
            <p className="mt-2 text-[1.6rem] leading-snug font-black md:text-3xl" lang="en">
              <s className="text-white/60 decoration-sun decoration-[3px]">{s.en}</s> <span className="text-sun">→</span> {s.fix}
            </p>
          ) : (
            <p className="mt-2 text-[1.6rem] leading-snug font-black md:text-3xl" lang="en">{s.en}</p>
          )}
          <p className="mt-2 text-[17px] font-semibold text-white/90">{s.uz}</p>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
