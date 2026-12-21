import { useEffect, useRef, useState } from "react";
import { Drawer } from "@base-ui/react/drawer";
import LeadForm from "./LeadForm.jsx";
import { CONFIG, MODES, stat } from "../lib/lead.js";
import { Close } from "./icons.js";

const COPY = {
  free: { img: "gift", title: "Bepul darsni oling", text: "Ismingiz va raqamingizni qoldiring, dars Telegram botda ochiladi." },
  info: { img: "question", title: "Savolingiz bormi?", text: "Raqamingizni qoldiring, kurs haqida hammasini aytib beramiz." },
};

// One sheet for every [data-open="free|info"] button on the page; the buttons stay plain HTML.
export default function LeadSheet() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("free");
  const trigger = useRef(null);
  const popup = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      const btn = e.target.closest?.("[data-open]");
      if (!btn || !MODES[btn.dataset.open]) return;
      trigger.current = btn;
      setMode(btn.dataset.open);
      setOpen(true);
      stat(MODES[btn.dataset.open].stat, "open");
    };
    document.addEventListener("click", onClick);
    window.leadSheetReady = true;
    if (window.leadSheetEarly) onClick({ target: window.leadSheetEarly }); // tapped before this ran, see StickyBar.astro
    return () => {
      document.removeEventListener("click", onClick);
      window.leadSheetReady = false;
      window.leadSheetEarly = null;
    };
  }, []);

  const c = COPY[mode];
  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.VirtualKeyboardProvider>
        <Drawer.Portal>
          <Drawer.Backdrop className="fixed inset-0 z-50 min-h-dvh bg-ink opacity-[calc(0.55*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-(--ease-sheet) data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute" />
          <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
            <Drawer.Popup
              ref={popup}
              initialFocus={() => popup.current?.querySelector("input[name=name]")}
              finalFocus={trigger}
              className="relative -mb-12 max-h-[calc(92dvh+3rem)] w-full max-w-[520px] overflow-y-auto overscroll-contain rounded-t-[32px] bg-white px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] text-ink shadow-[0_-20px_60px_-20px_rgba(120,40,40,.35)] outline-none [transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-[450ms] ease-(--ease-sheet) data-ending-style:[transform:translateY(calc(100%-3rem+2px))] data-starting-style:[transform:translateY(calc(100%-3rem+2px))] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-swiping:select-none sm:px-7"
            >
              <div className="mx-auto h-1.5 w-12 rounded-full bg-line" aria-hidden="true" />
              <Drawer.Close className="absolute top-3 right-3 grid size-11 place-items-center rounded-full text-ink-soft hover:bg-paper" aria-label="Yopish">
                <Close className="size-7" />
              </Drawer.Close>
              <Drawer.Content className="mt-3">
                <img src={`/icons/${c.img}.webp`} alt="" width="72" height="72" className="mx-auto size-[72px]" />
                <Drawer.Title className="mt-2 text-center text-[1.85rem] leading-tight font-black tracking-[-0.02em]">{c.title}</Drawer.Title>
                <Drawer.Description className="mt-1 mb-5 text-center text-[17px] font-semibold text-ink-soft">{c.text}</Drawer.Description>
                <LeadForm key={mode} variant="sheet" mode={mode} />
                {mode === "info" && (
                  <p className="mt-4 text-center text-[15px] font-bold text-ink-soft">
                    yoki <a href={CONFIG.supportUrl} target="_blank" rel="noopener" className="text-coral-ink underline decoration-2 underline-offset-4">Telegramda yozing</a>
                  </p>
                )}
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.VirtualKeyboardProvider>
    </Drawer.Root>
  );
}
