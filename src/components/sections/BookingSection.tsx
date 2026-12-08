"use client";

import Link from "next/link";
import { ArrowUpRight, Instagram, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS } from "@/data/business";

export function BookingSection() {
  return (
    <section
      id="prenota"
      aria-labelledby="prenota-heading"
      className="relative bg-tobacco py-24 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ivory/80">
                06 &mdash; Appuntamenti
              </p>
              <h2
                id="prenota-heading"
                className="font-display mt-4 text-5xl leading-[0.96] tracking-[0.02em] text-ivory uppercase sm:text-6xl lg:text-7xl"
              >
                Il prossimo appuntamento è tuo.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
                Per scegliere il momento giusto e prenotare il tuo posto, contattaci.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="space-y-3 border border-ivory/25 bg-charcoal/20 p-6 backdrop-blur-xs sm:p-8">
                <a
                  href={BUSINESS.contacts.phoneHref}
                  className="flex min-h-13 w-full items-center justify-between gap-4 bg-ivory px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory-muted"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="h-4 w-4 text-tobacco" aria-hidden="true" />
                    Chiama {BUSINESS.contacts.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.contacts.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 w-full items-center justify-between gap-4 border border-ivory/50 bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Scrivici su WhatsApp
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-between gap-4 border border-ivory/25 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory/90 transition-colors hover:border-ivory/60 hover:text-ivory"
                >
                  <span className="inline-flex items-center gap-3">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    {BUSINESS.contacts.instagramHandle}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="pt-2 text-xs leading-relaxed text-ivory/80">
                  Il contatto tramite WhatsApp o Instagram avviene su piattaforme esterne soggette
                  alle rispettive informative privacy. Maggiori dettagli nella{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline decoration-ivory/60 underline-offset-4 hover:text-ivory"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
