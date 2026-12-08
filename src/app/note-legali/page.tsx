import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Note Legali",
  description: `Informazioni identificative, note legali e avvertenze editoriali per il sito web di ${BUSINESS.brandName}.`,
};

export default function NoteLegaliPage() {
  return (
    <div className="bg-ivory pt-28 pb-24 text-charcoal sm:pt-36">
      <article className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-tobacco transition-colors hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Torna alla homepage
        </Link>

        <header className="mt-6 border-b border-charcoal/15 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-tobacco">
            Informazioni identificative &amp; Trasparenza
          </p>
          <h1 className="font-display mt-3 text-5xl tracking-[0.02em] text-charcoal uppercase sm:text-6xl">
            Note Legali
          </h1>
          <p className="mt-4 text-sm text-ink-muted">
            Stato documento: <strong className="text-charcoal">{BUSINESS.legal.lastUpdated}</strong>
          </p>
        </header>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-charcoal/90 sm:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              1. Dati identificativi del titolare
            </h2>
            <p>
              In conformità agli obblighi informativi applicabili (tra cui art. 35 D.P.R. 633/1972 e
              art. 2250 c.c., ove applicabile alla forma giuridica dell&apos;attività), i seguenti
              campi devono essere completati con i dati ufficiali del titolare prima della
              pubblicazione definitiva:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Insegna commerciale:</strong> {BUSINESS.brandName}
              </li>
              <li>
                <strong>Titolare / Ragione sociale:</strong> {BUSINESS.legal.controllerName}
              </li>
              <li>
                <strong>Sede operativa:</strong> {BUSINESS.address.full}
              </li>
              <li>
                <strong>Partita IVA:</strong> {BUSINESS.legal.vatNumber}
              </li>
              <li>
                <strong>Codice Fiscale:</strong> {BUSINESS.legal.taxCode}
              </li>
              <li>
                <strong>REA / Registro Imprese (se applicabile):</strong> {BUSINESS.legal.reaNumber}
              </li>
              <li>
                <strong>Telefono:</strong> {BUSINESS.contacts.phoneDisplay}
              </li>
              <li>
                <strong>Email / PEC:</strong> {BUSINESS.legal.privacyEmail} &mdash;{" "}
                {BUSINESS.legal.pecEmail}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              2. Natura informativa del sito
            </h2>
            <p>
              Il presente sito ha carattere esclusivamente informativo e di presentazione
              dell&apos;attività di barberia. Non effettua vendita online di prodotti o servizi (non
              è un e-commerce) e non gestisce pagamenti elettronici né contratti conclusi a distanza
              tramite piattaforma proprietaria.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              3. Avvertenza sulle fotografie provvisorie
            </h2>
            <p>
              In questa versione di presentazione destinata alla revisione da parte del titolare, le
              fotografie presenti sul sito sono <strong>immagini editoriali provvisorie</strong> a
              scopo dimostrativo e non rappresentano il locale reale né il personale di{" "}
              {BUSINESS.brandName}. Prima della pubblicazione online dovranno essere sostituite con
              fotografie originali e autorizzate dell&apos;attività.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              4. Documenti collegati
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <Link href="/privacy-policy" className="font-medium underline hover:text-tobacco">
                  Privacy Policy (Informativa ex art. 13 GDPR)
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="font-medium underline hover:text-tobacco">
                  Cookie Policy e gestione preferenze
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
