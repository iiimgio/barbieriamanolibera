"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useConsent } from "./ConsentProvider";

export function CookiePreferencesModal() {
  const {
    preferences,
    isModalOpen,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    closePreferences,
  } = useConsent();

  const [externalMedia, setExternalMedia] = useState(preferences.externalMedia);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isModalOpen) {
      setExternalMedia(preferences.externalMedia);
      setAnalytics(preferences.analytics);
      setMarketing(preferences.marketing);
      // Porta il focus al pulsante di chiusura all'apertura del pannello
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [isModalOpen, preferences]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen, closePreferences]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreferences();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-stone/25 bg-ivory text-charcoal shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-charcoal/15 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tobacco">
                  Preferenze Privacy &amp; Cookie
                </p>
                <h2 id={titleId} className="font-display mt-1 text-3xl uppercase tracking-wide">
                  Gestisci il tuo consenso
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePreferences}
                aria-label="Chiudi pannello preferenze cookie"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-ink-muted">
                Puoi scegliere quali categorie abilitare o revocare il consenso in qualsiasi momento.
                Le tue preferenze vengono salvate sul tuo dispositivo per 6 mesi. Per maggiori
                dettagli consulta la{" "}
                <Link
                  href="/cookie-policy"
                  onClick={closePreferences}
                  className="font-medium text-charcoal underline underline-offset-4 hover:text-tobacco"
                >
                  Cookie Policy
                </Link>
                .
              </p>

              {/* Necessari */}
              <div className="border border-charcoal/15 bg-ivory-muted/50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal">
                      Cookie tecnici e necessari
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Indispensabili per il funzionamento del sito e per memorizzare la scelta
                      espressa sul consenso. Non richiedono autorizzazione preventiva.
                    </p>
                  </div>
                  <span className="shrink-0 border border-olive/40 bg-olive/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Sempre attivi
                  </span>
                </div>
              </div>

              {/* Contenuti esterni / Google Maps */}
              <div className="border border-charcoal/15 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal">
                      Contenuti esterni — Google Maps
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Permette di visualizzare la mappa interattiva di Google Maps nella sezione
                      &ldquo;Dove siamo&rdquo;. L&apos;attivazione comporta la connessione ai server
                      di Google LLC e l&apos;eventuale installazione di cookie di terze parti.
                    </p>
                  </div>
                  <label className="relative inline-flex shrink-0 cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={externalMedia}
                      onChange={(e) => setExternalMedia(e.target.checked)}
                      className="peer sr-only"
                      aria-label="Abilita contenuti esterni Google Maps"
                    />
                    <span className="h-6 w-11 rounded-full bg-charcoal/20 transition-colors peer-checked:bg-tobacco peer-focus-visible:ring-2 peer-focus-visible:ring-tobacco peer-focus-visible:ring-offset-2" />
                    <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-ivory shadow transition-transform peer-checked:translate-x-5" />
                  </label>
                </div>
              </div>

              {/* Analitici */}
              <div className="border border-charcoal/15 p-4 opacity-85">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-charcoal">Cookie analitici</h3>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        (Non attivi su questo sito)
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Al momento il sito non utilizza strumenti di analisi statistica di terze parti
                      né cookie analitici.
                    </p>
                  </div>
                  <label className="relative inline-flex shrink-0 cursor-not-allowed items-center opacity-50">
                    <input
                      type="checkbox"
                      checked={analytics}
                      disabled
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="peer sr-only"
                      aria-label="Cookie analitici non presenti su questo sito"
                    />
                    <span className="h-6 w-11 rounded-full bg-charcoal/20" />
                    <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-ivory shadow" />
                  </label>
                </div>
              </div>

              {/* Marketing */}
              <div className="border border-charcoal/15 p-4 opacity-85">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-charcoal">
                        Cookie di marketing e profilazione
                      </h3>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        (Non attivi su questo sito)
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Il sito non utilizza pixel pubblicitari, remarketing né strumenti di
                      profilazione commerciale.
                    </p>
                  </div>
                  <label className="relative inline-flex shrink-0 cursor-not-allowed items-center opacity-50">
                    <input
                      type="checkbox"
                      checked={marketing}
                      disabled
                      onChange={(e) => setMarketing(e.target.checked)}
                      className="peer sr-only"
                      aria-label="Cookie di marketing non presenti su questo sito"
                    />
                    <span className="h-6 w-11 rounded-full bg-charcoal/20" />
                    <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-ivory shadow" />
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-charcoal/15 bg-ivory-muted/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center border border-charcoal/35 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal/10"
                >
                  Rifiuta non necessari
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center border border-charcoal bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                >
                  Accetta tutti
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  savePreferences({
                    externalMedia,
                    analytics: false,
                    marketing: false,
                  })
                }
                className="inline-flex min-h-10 cursor-pointer items-center justify-center bg-charcoal px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-tobacco"
              >
                Salva preferenze
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
