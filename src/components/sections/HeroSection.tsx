"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { BUSINESS, SITE_IMAGES } from "@/data/business";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Introduzione"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal pt-28 pb-16 sm:pb-24"
    >
      {/* Fotografia hero a pieno schermo */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.05, opacity: 0.78 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={SITE_IMAGES.hero.src}
          alt={SITE_IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.72] contrast-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30"
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-semibold uppercase tracking-[0.26em] text-stone"
            >
              {BUSINESS.address.street} &mdash; {BUSINESS.address.city}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-4 text-[clamp(3.25rem,8.5vw,6.8rem)] leading-[0.94] tracking-[0.02em] text-ivory uppercase"
            >
              Il tuo stile,
              <br />
              senza compromessi.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg"
            >
              Tagli, barba e attenzione ai dettagli. Ci prendiamo il tempo necessario per capire
              cosa cerchi.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/#prenota"
                className="inline-flex min-h-12 items-center justify-center bg-tobacco px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-tobacco-hover"
              >
                Prenota il tuo appuntamento
              </Link>
              <Link
                href="/#servizi"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-ivory/40 bg-charcoal/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-xs transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
              >
                <span>Scopri i servizi</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="hidden border-l border-ivory/20 pl-6 lg:col-span-4 lg:block"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone">
              Dove trovarci
            </p>
            <p className="mt-2 text-sm text-ivory/90">{BUSINESS.address.full}</p>
            <p className="mt-1 text-sm text-ivory/80">
              <a href={BUSINESS.contacts.phoneHref} className="hover:underline">
                {BUSINESS.contacts.phoneDisplay}
              </a>
            </p>
            <p className="mt-4 text-[11px] text-stone/80">
              Immagine editoriale provvisoria — non attribuita al locale.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
