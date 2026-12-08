"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { GALLERY_ITEMS } from "@/data/business";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 30);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  // Mosaico editoriale asimmetrico full-bleed (0 margini, 0 contorni, righe allineate)
  const gridClasses = [
    "md:col-span-5 h-[320px] sm:h-[400px] lg:h-[480px]",
    "md:col-span-7 h-[320px] sm:h-[400px] lg:h-[480px]",
    "md:col-span-7 h-[320px] sm:h-[400px] lg:h-[480px]",
    "md:col-span-5 h-[320px] sm:h-[400px] lg:h-[480px]",
    "md:col-span-5 h-[320px] sm:h-[400px] lg:h-[480px]",
    "md:col-span-7 h-[320px] sm:h-[400px] lg:h-[480px]",
  ];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-charcoal pt-24 text-ivory sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tobacco">
              05 &mdash; Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-ivory uppercase sm:text-6xl"
            >
              Taglio, barba e strumenti.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-xs leading-relaxed text-stone sm:text-sm">
              Immagini editoriali provvisorie, pronte per essere sostituite con gli scatti reali dei
              lavori e del salone di Barbieri A Mano Libera.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Griglia fotografica edge-to-edge a tutta larghezza, senza contorni */}
      <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-12">
        {GALLERY_ITEMS.map((item, idx) => (
          <div key={item.id} className={gridClasses[idx]}>
            <button
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={`Apri immagine: ${item.title} (${item.category})`}
              className="group relative block h-full w-full cursor-pointer overflow-hidden bg-charcoal-soft text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                    {item.category}
                  </p>
                  <p className="font-display mt-1 text-2xl tracking-[0.04em] text-ivory uppercase">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-charcoal/55 text-ivory transition-colors group-hover:bg-ivory group-hover:text-charcoal">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Lightbox accessibile */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Anteprima fotografica: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Chiudi galleria"
              className="fixed right-5 top-5 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/25 bg-charcoal/80 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Immagine precedente"
              className="fixed left-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-ivory/25 bg-charcoal/80 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Immagine successiva"
              className="fixed right-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-ivory/25 bg-charcoal/80 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.figure
              key={activeItem.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
            >
              <div className="relative h-[68vh] w-full sm:h-[75vh]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  priority
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-4 flex w-full flex-col justify-between gap-2 border-t border-ivory/15 pt-4 text-sm sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-tobacco">
                    {activeItem.category}
                  </span>
                  <p className="font-display text-2xl tracking-[0.04em] text-ivory uppercase">
                    {activeItem.title}
                  </p>
                </div>
                <div className="text-xs text-stone sm:text-right">
                  <p>
                    {activeIndex + 1} / {GALLERY_ITEMS.length}
                  </p>
                  <p className="mt-0.5 opacity-80">Immagine editoriale provvisoria</p>
                </div>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
