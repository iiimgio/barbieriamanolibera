"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_IMAGES } from "@/data/business";

export function PresentationSection() {
  return (
    <section
      aria-labelledby="presentazione-heading"
      className="bg-ivory text-charcoal"
    >
      <div className="grid lg:grid-cols-2">
        {/* Colonna testo */}
        <div className="flex items-center px-5 py-20 sm:px-8 lg:py-28 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
          <div className="w-full max-w-xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tobacco">
                01 &mdash; Il taglio
              </p>
              <h2
                id="presentazione-heading"
                className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-charcoal uppercase sm:text-6xl"
              >
                La differenza sta nei dettagli.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 text-lg leading-relaxed text-charcoal/90 sm:text-xl">
                Ogni taglio parte dall&apos;ascolto. Dalle tue preferenze, dal tuo stile e da come
                vuoi sentirti quando esci dal salone.
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Prima di iniziare ne parliamo insieme: come porti i capelli di solito, quanto tempo
                vuoi dedicare alla barba e che tipo di risultato cerchi. Poche parole chiare, poi
                si lavora con calma.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-7">
                <div>
                  <p className="font-display text-2xl tracking-[0.06em] text-charcoal uppercase">
                    Ascolto diretto
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Ci spieghi cosa hai in mente, senza fretta.
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl tracking-[0.06em] text-charcoal uppercase">
                    Lavoro curato
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Linee pulite e un taglio che tiene bene anche dopo settimane.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Fotografia a tutta larghezza senza contorni */}
        <div className="relative min-h-[420px] w-full overflow-hidden sm:min-h-[540px] lg:min-h-[680px]">
          <Image
            src={SITE_IMAGES.presentation.src}
            alt={SITE_IMAGES.presentation.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <span className="sr-only">Foto editoriale provvisoria</span>
        </div>
      </div>
    </section>
  );
}
