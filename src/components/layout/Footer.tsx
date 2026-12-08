"use client";

import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin, Phone, SlidersHorizontal } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useConsent } from "@/components/consent/ConsentProvider";

export function Footer() {
  const { openPreferences } = useConsent();

  return (
    <footer className="border-t border-ivory/10 bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Identità */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <p className="font-display text-3xl tracking-[0.08em] text-ivory">
                BARBIERI A MANO LIBERA
              </p>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
              Barberia a Ferrara, in Via Caldirolo 6/A. Taglio uomo, barba e rasatura tradizionale.
            </p>
            <div className="mt-6">
              <a
                href={BUSINESS.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory/90 transition-colors hover:text-stone"
              >
                <Instagram className="h-4 w-4 text-tobacco" aria-hidden="true" />
                <span>{BUSINESS.contacts.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-stone" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigazione */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
              Navigazione
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link href="/#home" className="transition-colors hover:text-ivory">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#servizi" className="transition-colors hover:text-ivory">
                  Servizi
                </Link>
              </li>
              <li>
                <Link href="/#il-salone" className="transition-colors hover:text-ivory">
                  Il salone
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="transition-colors hover:text-ivory">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/#prenota" className="transition-colors hover:text-ivory">
                  Prenota
                </Link>
              </li>
              <li>
                <Link href="/#dove-siamo" className="transition-colors hover:text-ivory">
                  Contatti
                </Link>
              </li>
            </ul>
          </div>

          {/* Contatti */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
              Dove siamo
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tobacco" aria-hidden="true" />
                <span>{BUSINESS.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-tobacco" aria-hidden="true" />
                <a
                  href={BUSINESS.contacts.phoneHref}
                  className="transition-colors hover:text-ivory hover:underline"
                >
                  {BUSINESS.contacts.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Area Legale & Privacy */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
              Privacy &amp; Informazioni legali
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-ivory">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="transition-colors hover:text-ivory">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/note-legali" className="transition-colors hover:text-ivory">
                  Note legali e dati societari
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="inline-flex cursor-pointer items-center gap-2 text-left text-xs font-medium uppercase tracking-[0.14em] text-stone underline decoration-stone/50 underline-offset-4 transition-colors hover:text-ivory"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Gestisci preferenze cookie
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-8 text-xs leading-relaxed text-stone">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS.brandName} — {BUSINESS.address.full}
            </p>
            <p className="text-stone/80">
              Dati fiscali e identificativi del titolare in fase di completamento — vedi{" "}
              <Link href="/note-legali" className="underline underline-offset-4 hover:text-ivory">
                Note legali
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
