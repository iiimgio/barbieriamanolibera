"use client";

import { ArrowUpRight, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useConsent } from "@/components/consent/ConsentProvider";
import { BUSINESS } from "@/data/business";

export function LocationSection() {
  const { preferences, enableExternalMedia, openPreferences } = useConsent();

  return (
    <section
      id="dove-siamo"
      aria-labelledby="dove-siamo-heading"
      className="bg-ivory py-24 text-charcoal sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Informazioni di contatto */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tobacco">
                07 &mdash; Dove siamo
              </p>
              <h2
                id="dove-siamo-heading"
                className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-charcoal uppercase sm:text-6xl"
              >
                {BUSINESS.address.street}, {BUSINESS.address.city}.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 space-y-6 border-t border-charcoal/15 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-tobacco" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      Indirizzo
                    </dt>
                    <dd className="mt-1 text-base font-medium text-charcoal">
                      {BUSINESS.address.street}
                      <br />
                      {BUSINESS.address.postalCode} {BUSINESS.address.city} (
                      {BUSINESS.address.province})
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-tobacco" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      Telefono
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS.contacts.phoneHref}
                        className="text-base font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-tobacco"
                      >
                        {BUSINESS.contacts.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-tobacco" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      Orari di apertura
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {BUSINESS.hoursStatus.note}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href={BUSINESS.address.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-charcoal bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-tobacco hover:bg-tobacco"
                >
                  <span>Apri indicazioni su Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Mappa Google Maps con blocco preventivo privacy-first */}
          <div className="lg:col-span-7">
            <Reveal delay={0.14}>
              <div className="overflow-hidden border border-charcoal/15 bg-ivory-muted">
                {preferences.externalMedia ? (
                  <div>
                    <iframe
                      title={`Mappa di ${BUSINESS.brandName} — ${BUSINESS.address.full}`}
                      src={BUSINESS.address.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-[400px] w-full border-0 sm:h-[460px]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/15 bg-ivory px-5 py-3 text-xs text-ink-muted">
                      <span>Mappa fornita da Google Maps (consenso contenuti esterni attivo).</span>
                      <button
                        type="button"
                        onClick={openPreferences}
                        className="cursor-pointer font-medium text-charcoal underline underline-offset-4 hover:text-tobacco"
                      >
                        Modifica o revoca consenso
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex min-h-[400px] flex-col items-center justify-center p-8 text-center sm:min-h-[460px] sm:p-12">
                    {/* Griglia architettonica discreta di sfondo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #20201F 1px, transparent 1px), linear-gradient(to bottom, #20201F 1px, transparent 1px)",
                        backgroundSize: "36px 36px",
                      }}
                    />
                    <div className="relative z-10 max-w-md space-y-4">
                      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-charcoal/20 bg-ivory text-tobacco">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tobacco">
                        Mappa protetta per la tua privacy
                      </p>
                      <h3 className="font-display text-3xl tracking-[0.04em] text-charcoal uppercase">
                        {BUSINESS.address.street}, {BUSINESS.address.city}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        Per proteggere i tuoi dati, la mappa interattiva di Google Maps non viene
                        caricata automaticamente. Attivandola acconsenti alla connessione ai server
                        di Google LLC e agli eventuali cookie di terze parti.
                      </p>
                      <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={enableExternalMedia}
                          className="inline-flex min-h-11 cursor-pointer items-center justify-center bg-charcoal px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-tobacco"
                        >
                          Carica mappa Google Maps
                        </button>
                        <a
                          href={BUSINESS.address.mapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-charcoal/30 bg-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal"
                        >
                          <span>Apri in nuova scheda</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
