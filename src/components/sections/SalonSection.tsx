"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS, SITE_IMAGES } from "@/data/business";

export function SalonSection() {
  return (
    <section
      id="il-salone"
      aria-labelledby="salone-heading"
      className="bg-ivory pt-24 text-charcoal sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tobacco">
                04 &mdash; Il barber shop
              </p>
              <h2
                id="salone-heading"
                className="font-display mt-4 text-5xl leading-[0.98] tracking-[0.02em] text-charcoal uppercase sm:text-6xl"
              >
                Entra, mettiti comodo.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                In {BUSINESS.address.street}, a {BUSINESS.address.city}, trovi un salone
                accogliente dove si lavora con calma e ci si dà del tu. Passi per un taglio o per la
                barba e ti prendi una mezz&apos;ora tranquilla.
              </p>
              <p className="mt-3 text-xs text-ink-muted/80">
                Immagini editoriali provvisorie — in attesa degli scatti reali del salone.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Dittico fotografico full-bleed a tutta larghezza, senza contorni né margini */}
      <div className="grid w-full grid-cols-1 gap-0 lg:grid-cols-12">
        <div className="relative h-[320px] w-full overflow-hidden sm:h-[440px] lg:col-span-7 lg:h-[560px]">
          <Image
            src={SITE_IMAGES.salonPrimary.src}
            alt={SITE_IMAGES.salonPrimary.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
        <div className="relative h-[320px] w-full overflow-hidden sm:h-[440px] lg:col-span-5 lg:h-[560px]">
          <Image
            src={SITE_IMAGES.salonSecondary.src}
            alt={SITE_IMAGES.salonSecondary.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
}
