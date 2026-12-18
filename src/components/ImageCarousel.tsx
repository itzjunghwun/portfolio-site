"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";

type Slide = {
  image: string;
  title: string;
  description: string;
  // "contain" shows the whole image, for screenshots wider than the frame
  fit?: "cover" | "contain";
};

const SWIPE_THRESHOLD = 50;

// Glass control: always visible on touch screens, revealed on hover where a mouse exists.
const controlBase =
  "grid place-items-center rounded-full bg-white/80 text-black shadow-[0_4px_20px_rgba(0,0,0,0.12)] backdrop-blur-md transition hover:bg-white active:scale-95 " +
  "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100";

export function ImageCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // true only in the browser, so the portal never renders during SSR
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  }, [slides.length]);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
  }, [slides.length]);

  const goTo = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) next();
    else if (info.offset.x > SWIPE_THRESHOLD) prev();
  };

  // Keyboard: only when the lightbox is open or the carousel has focus,
  // so arrow keys don't hijack the rest of the page.
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const focused = rootRef.current?.contains(document.activeElement);
      if (!isOpen && !focused) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, next, prev]);

  // Lock page scroll while the lightbox is open, then restore what was there.
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const slide = slides[index];

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
  };

  return (
    <>
      <div
        ref={rootRef}
        className="relative w-full"
        role="region"
        aria-roledescription="carousel"
        aria-label="Project screenshots"
      >
        {/* IMAGE */}
        <div className="group relative overflow-hidden rounded-xl border border-black/5 bg-[var(--background)]">
          <div className="relative w-full aspect-[16/10] touch-pan-y">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.img
                key={slide.image}
                src={slide.image}
                alt={`${slide.title} screenshot`}
                draggable={false}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                onClick={() => setIsOpen(true)}
                className={`absolute inset-0 h-full w-full cursor-zoom-in select-none object-top ${slide.fit === "contain" ? "object-contain bg-white" : "object-cover"}`}
              />
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous screenshot"
            className={`${controlBase} absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2`}
          >
            <ChevronLeft size={20} aria-hidden />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next screenshot"
            className={`${controlBase} absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2`}
          >
            <ChevronRight size={20} aria-hidden />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="View screenshot fullscreen"
            className={`${controlBase} absolute bottom-3 right-3 h-9 w-9`}
          >
            <Maximize2 size={16} aria-hidden />
          </button>

          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            {index + 1} / {slides.length}
          </span>
        </div>

        {/* CAPTION */}
        <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
          <h4 className="font-semibold tracking-tight text-black/90">
            {slide.title}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            {slide.description}
          </p>
        </div>

        {/* DOTS */}
        <div className="mt-2 flex gap-1" role="tablist" aria-label="Choose screenshot">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.title}`}
              onClick={() => goTo(i)}
              className="grid h-8 w-8 place-items-center -ml-2 first:ml-[-0.75rem]"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-[var(--accent-dark)]" : "w-2 bg-black/20"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={slide.title}
              >
                {/* TOP BAR */}
                <div className="flex items-center justify-between gap-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2 text-white">
                  <p className="truncate text-sm font-medium">
                    {slide.title}
                    <span className="ml-2 text-white/50">
                      {index + 1} / {slides.length}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close"
                    autoFocus
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
                  >
                    <X size={22} aria-hidden />
                  </button>
                </div>

                {/* IMAGE */}
                <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    <motion.img
                      key={slide.image}
                      src={slide.image}
                      alt={`${slide.title} screenshot`}
                      draggable={false}
                      custom={direction}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={onDragEnd}
                      onClick={(e) => e.stopPropagation()}
                      className="max-h-full max-w-full select-none rounded-lg object-contain shadow-2xl"
                    />
                  </AnimatePresence>

                  {/* side arrows on larger screens */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prev();
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 sm:grid"
                  >
                    <ChevronLeft size={24} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      next();
                    }}
                    aria-label="Next screenshot"
                    className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 sm:grid"
                  >
                    <ChevronRight size={24} aria-hidden />
                  </button>
                </div>

                {/* BOTTOM BAR (thumb-reachable controls on phones) */}
                <div
                  className="flex items-center justify-center gap-6 px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous screenshot"
                    className="grid h-12 w-12 place-items-center rounded-full bg-white text-black shadow-lg active:scale-95"
                  >
                    <ChevronLeft size={24} aria-hidden />
                  </button>
                  <span className="text-xs text-white/60">Swipe or tap</span>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next screenshot"
                    className="grid h-12 w-12 place-items-center rounded-full bg-white text-black shadow-lg active:scale-95"
                  >
                    <ChevronRight size={24} aria-hidden />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
