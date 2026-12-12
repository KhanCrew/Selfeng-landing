// From @magicui/hero-video-dialog, adapted: our poster markup as children, Uzbek labels,
// a real modal (Escape, focus, scroll lock) and the iframe mounted only while open.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface HeroVideoProps {
  videoSrc: string
  label: string
  title: string
  className?: string
  children: ReactNode
}

const warm = () => {
  for (const href of ["https://www.youtube.com", "https://i.ytimg.com", "https://www.google.com"]) {
    if (document.querySelector(`link[href="${href}"]`)) continue
    document.head.append(Object.assign(document.createElement("link"), { rel: "preconnect", href }))
  }
}

export function HeroVideoDialog({ videoSrc, label, title, className, children }: HeroVideoProps) {
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const closer = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closer.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = overflow
      opener.current?.focus()
    }
  }, [open])

  return (
    <div className={cn("relative", className)}>
      <button
        ref={opener}
        type="button"
        aria-label={label}
        className="group relative block w-full cursor-pointer text-left"
        onPointerEnter={warm}
        onTouchStart={warm}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[rgb(35_31_32/.92)] backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative mx-3 aspect-video w-full max-w-[1100px]"
              onClick={(e) => e.stopPropagation()}
            >
              <span tabIndex={0} onFocus={() => closer.current?.focus()} />
              <button
                ref={closer}
                type="button"
                onClick={() => setOpen(false)}
                className="absolute -top-14 right-0 flex items-center gap-1.5 rounded-full bg-white/15 py-2 pr-4 pl-2.5 text-[15px] font-black text-white backdrop-blur-md hover:bg-white/25"
              >
                <XIcon className="size-5" aria-hidden="true" /> Yopish
              </button>
              <div className="size-full overflow-hidden rounded-[24px] bg-black">
                <iframe
                  src={videoSrc}
                  title={title}
                  className="size-full"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                />
              </div>
              {/* Focus leaving either end of the dialog comes back to the close button. */}
              <span tabIndex={0} onFocus={() => closer.current?.focus()} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
