"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { METHOD_PILLARS, SITE_IMAGES } from "@/data/business";

export function MethodSection() {
  return (
    <section aria-labelledby="metodo-heading" className="bg-olive text-ivory">
      <div className="grid lg:grid-cols-2">
        {/* Fotografia a tutta larghezza senza contorni */}
        <div className="relative order-2 min-h-[380px] w-full overflow-hidden sm:min-h-[480px] lg:order-1 lg:min-h-[680px]">
          <Image
            src={SITE_IMAGES.method.src}
            alt={SITE_IMAGES.method.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <span className="sr-only">Foto editoriale provvisoria</span>
        </div>

        {/* Colonna testo e metodo */}
        <div className="order-1 flex items-center px-5 py-20 sm:px-8 lg:order-2 lg:py-28 lg:pl-14 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div className="w-full max-w-xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ivory/75">
                03 &mdash; Il metodo
              </p>
              <h2
                id="metodo-heading"
                className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-ivory uppercase sm:text-6xl"
              >
                Prima si ascolta.
                <br />
                Poi si taglia.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ivory/85">
                Non facciamo tagli in serie. Guardiamo come crescono i capelli, capiamo cosa ti sta
                bene e lavoriamo con precisione su ogni passaggio.
              </p>
            </Reveal>

            <div className="mt-10 space-y-7">
              {METHOD_PILLARS.map((item, idx) => (
                <Reveal key={item.step} delay={0.08 * (idx + 1)}>
                  <div className="border-t border-ivory/25 pt-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-xl tracking-[0.14em] text-ivory/65">
                        {item.step}
                      </span>
                      <h3 className="font-display text-2xl tracking-[0.05em] text-ivory uppercase sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 pl-9 text-sm leading-relaxed text-ivory/85 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
