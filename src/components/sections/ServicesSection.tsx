"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/data/business";

export function ServicesSection() {
  return (
    <section
      id="servizi"
      aria-labelledby="servizi-heading"
      className="bg-charcoal py-24 text-ivory sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Intestazione fissa a sinistra su desktop */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tobacco">
                02 &mdash; Servizi
              </p>
              <h2
                id="servizi-heading"
                className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-ivory uppercase sm:text-6xl"
              >
                Di cosa ci prendiamo cura.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-stone sm:text-base">
                Taglio, barba e rasatura. Per conoscere disponibilità e prezzi aggiornati, chiamaci
                o scrivici direttamente.
              </p>
              <div className="mt-8">
                <Link
                  href="/#prenota"
                  className="inline-flex items-center gap-2 border-b border-ivory/40 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-tobacco hover:text-stone"
                >
                  <span>Richiedi informazioni</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Indice editoriale dei servizi (nessuna card ripetitiva) */}
          <div className="lg:col-span-8">
            <div className="border-t border-ivory/15">
              {SERVICES.map((service, index) => (
                <Reveal key={service.id} delay={index * 0.06}>
                  <article className="group grid gap-4 border-b border-ivory/15 py-8 transition-colors hover:border-ivory/35 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-display text-2xl tracking-[0.12em] text-tobacco">
                        {service.number}
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="font-display text-3xl tracking-[0.04em] text-ivory uppercase transition-colors group-hover:text-ivory-muted">
                        {service.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-sm leading-relaxed text-stone sm:text-base">
                        {service.description}
                      </p>
                      {service.verificationNote && (
                        <p className="mt-2 text-xs italic text-stone/75">
                          {service.verificationNote}
                        </p>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
