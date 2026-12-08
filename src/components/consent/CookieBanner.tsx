"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { useConsent } from "./ConsentProvider";

export function CookieBanner() {
  const { isBannerVisible, acceptAll, rejectNonEssential, openPreferences } = useConsent();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isBannerVisible && (
        <motion.aside
          role="region"
          aria-label="Informativa e preferenze sui cookie"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-stone/25 bg-charcoal/98 text-ivory shadow-2xl backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
                Gestione cookie e privacy
              </p>
              <p className="text-sm leading-relaxed text-ivory/90">
                Questo sito utilizza cookie tecnici necessari al salvataggio delle tue preferenze.
                I contenuti esterni di terze parti (mappa interattiva Google Maps) restano bloccati
                finché non scegli di attivarli. Non utilizziamo cookie analitici né di profilazione
                pubblicitaria. Consulta la{" "}
                <Link
                  href="/cookie-policy"
                  className="underline decoration-stone underline-offset-4 transition-colors hover:text-stone"
                >
                  Cookie Policy
                </Link>{" "}
                e la{" "}
                <Link
                  href="/privacy-policy"
                  className="underline decoration-stone underline-offset-4 transition-colors hover:text-stone"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
              {/* Pari evidenza visiva tra Rifiuta e Accetta (Linee Guida Garante Privacy) */}
              <button
                type="button"
                onClick={rejectNonEssential}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-ivory/40 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                Rifiuta non necessari
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-ivory bg-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-ivory-muted"
              >
                Accetta tutti
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-stone/30 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-stone transition-colors hover:border-ivory/50 hover:text-ivory"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Personalizza
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
