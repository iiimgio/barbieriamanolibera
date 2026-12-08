import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { CookiePreferencesTrigger } from "@/components/legal/CookiePreferencesTrigger";
import { CONSENT_COOKIE_NAME, CONSENT_STORAGE_KEY } from "@/lib/consent";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Informativa estesa sui cookie e sugli strumenti di tracciamento utilizzati sul sito di ${BUSINESS.brandName}.`,
};

export default function CookiePolicyPage() {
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
            Informativa estesa sui cookie &mdash; Direttiva ePrivacy &amp; Linee Guida Garante 2021
          </p>
          <h1 className="font-display mt-3 text-5xl tracking-[0.02em] text-charcoal uppercase sm:text-6xl">
            Cookie Policy
          </h1>
          <p className="mt-4 text-sm text-ink-muted">
            Stato documento: <strong className="text-charcoal">{BUSINESS.legal.lastUpdated}</strong>
          </p>
        </header>

        <CookiePreferencesTrigger />

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-charcoal/90 sm:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              1. Cosa sono i cookie e le tecnologie simili
            </h2>
            <p>
              I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo
              dell&apos;utente (computer, smartphone o tablet), dove vengono memorizzati per essere
              poi ritrasmessi agli stessi siti alla visita successiva. Analogamente, tecnologie come{" "}
              <code>localStorage</code> permettono al browser di conservare localmente alcune
              preferenze tecniche dell&apos;utente.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              2. Tecnologie effettivamente utilizzate su questo sito
            </h2>
            <p>
              Questo sito è progettato secondo un approccio di minimizzazione dei dati. Di seguito
              l&apos;elenco reale e verificato degli strumenti utilizzati:
            </p>

            <div className="overflow-x-auto border border-charcoal/15">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-ivory-muted text-xs uppercase tracking-[0.14em] text-charcoal">
                  <tr>
                    <th className="border-b border-charcoal/15 p-3.5">Nome / Servizio</th>
                    <th className="border-b border-charcoal/15 p-3.5">Categoria</th>
                    <th className="border-b border-charcoal/15 p-3.5">Finalità</th>
                    <th className="border-b border-charcoal/15 p-3.5">Durata</th>
                    <th className="border-b border-charcoal/15 p-3.5">Consenso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10">
                  <tr>
                    <td className="p-3.5 font-mono text-xs">{CONSENT_COOKIE_NAME}</td>
                    <td className="p-3.5">Tecnico (prima parte)</td>
                    <td className="p-3.5">
                      Memorizza in forma sintetica la preferenza espressa dall&apos;utente sul
                      banner cookie.
                    </td>
                    <td className="p-3.5">180 giorni (6 mesi)</td>
                    <td className="p-3.5">Non richiesto</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono text-xs">{CONSENT_STORAGE_KEY}</td>
                    <td className="p-3.5">Archiviazione locale tecnica (localStorage)</td>
                    <td className="p-3.5">
                      Conserva stato, versione e data dell&apos;ultima scelta di consenso
                      dell&apos;utente.
                    </td>
                    <td className="p-3.5">180 giorni (6 mesi)</td>
                    <td className="p-3.5">Non richiesto</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Google Maps (Google LLC)</td>
                    <td className="p-3.5">Contenuto esterno di terze parti</td>
                    <td className="p-3.5">
                      Visualizzazione della mappa interattiva nella sezione &ldquo;Dove
                      siamo&rdquo;. Bloccato preventivamente fino a consenso esplicito.
                    </td>
                    <td className="p-3.5">Secondo policy Google</td>
                    <td className="p-3.5">Richiesto</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              3. Categorie NON utilizzate su questo sito
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Cookie analitici / statistici:</strong> il sito non installa Google
                Analytics né altri strumenti di tracciamento statistico di terze parti.
              </li>
              <li>
                <strong>Cookie di marketing o profilazione pubblicitaria:</strong> il sito non
                installa pixel pubblicitari (es. Meta Pixel, Google Ads) né cookie di remarketing.
              </li>
              <li>
                <strong>Google Fonts esterni:</strong> i font sono caricati localmente dal server
                del sito, senza richieste ai server di Google.
              </li>
              <li>
                <strong>Widget social invasivi:</strong> i collegamenti a WhatsApp e Instagram sono
                semplici link testuali esterni e non caricano script o cookie finché l&apos;utente
                non decide volontariamente di aprirli.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              4. Come modificare o revocare il consenso
            </h2>
            <p>
              Puoi modificare o revocare in qualsiasi momento la tua scelta cliccando sul pulsante{" "}
              <strong>&ldquo;Gestisci preferenze cookie&rdquo;</strong> presente in questa pagina o
              nel footer del sito. La revoca del consenso per Google Maps disattiva immediatamente
              il caricamento della mappa interattiva.
            </p>
            <p>
              È inoltre sempre possibile gestire o eliminare i cookie direttamente dalle
              impostazioni del proprio browser (Chrome, Safari, Firefox, Edge).
            </p>
          </section>

          <section className="border-t border-charcoal/15 pt-6 text-xs text-ink-muted">
            <p>
              Per le informazioni sul Titolare del trattamento e sui diritti dell&apos;interessato,
              consulta la{" "}
              <Link href="/privacy-policy" className="font-medium text-charcoal underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
