import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR) per ${BUSINESS.brandName}.`,
};

export default function PrivacyPolicyPage() {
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
            Informativa ex art. 13 Reg. UE 2016/679 (GDPR)
          </p>
          <h1 className="font-display mt-3 text-5xl tracking-[0.02em] text-charcoal uppercase sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-ink-muted">
            Stato documento: <strong className="text-charcoal">{BUSINESS.legal.lastUpdated}</strong>
          </p>
          <div className="mt-5 border-l-2 border-tobacco bg-ivory-muted/70 p-4 text-sm leading-relaxed text-charcoal">
            <strong>Avviso prima della pubblicazione:</strong> i campi contrassegnati con{" "}
            <code>[DA COMPLETARE]</code> devono essere compilati e verificati con i dati ufficiali
            del titolare dell&apos;attività prima di mettere online il sito.
          </div>
        </header>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-charcoal/90 sm:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              1. Titolare del trattamento
            </h2>
            <p>
              Il Titolare del trattamento dei dati personali raccolti tramite il presente sito web
              è:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-charcoal">
              <li>
                <strong>Denominazione / Ragione sociale:</strong> {BUSINESS.legal.controllerName}
              </li>
              <li>
                <strong>Insegna commerciale:</strong> {BUSINESS.brandName}
              </li>
              <li>
                <strong>Sede operativa:</strong> {BUSINESS.address.full}
              </li>
              <li>
                <strong>Partita IVA / C.F.:</strong> {BUSINESS.legal.vatNumber} &mdash;{" "}
                {BUSINESS.legal.taxCode}
              </li>
              <li>
                <strong>Telefono:</strong> {BUSINESS.contacts.phoneDisplay}
              </li>
              <li>
                <strong>Email per richieste privacy:</strong> {BUSINESS.legal.privacyEmail}
              </li>
              <li>
                <strong>PEC:</strong> {BUSINESS.legal.pecEmail}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              2. Tipologie di dati trattati
            </h2>
            <p>
              Il presente sito ha finalità informativa e non integra moduli di registrazione, aree
              riservate né moduli di invio dati sul sito stesso. Possono tuttavia essere trattate le
              seguenti categorie di dati:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Dati di navigazione (log tecnici):</strong> i sistemi informatici e le
                procedure software preposte al funzionamento del sito acquisiscono, nel corso del
                loro normale esercizio, alcuni dati personali la cui trasmissione è implicita
                nell&apos;uso dei protocolli di comunicazione Internet (es. indirizzo IP, data e ora
                della richiesta, risorse richieste, stato della risposta, user-agent del browser).
              </li>
              <li>
                <strong>Preferenze sui cookie e contenuti esterni:</strong> scelta espressa
                dall&apos;utente tramite il banner o il pannello di gestione cookie (memorizzata
                localmente sul dispositivo).
              </li>
              <li>
                <strong>Dati forniti volontariamente tramite canali di contatto esterni:</strong>{" "}
                qualora l&apos;utente scelga di contattare il salone tramite chiamata telefonica,
                WhatsApp o Instagram, i dati comunicati (es. nome, numero di telefono, richieste di
                appuntamento) saranno trattati per rispondere alla richiesta.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              3. Finalità e basi giuridiche del trattamento
            </h2>
            <div className="overflow-x-auto border border-charcoal/15">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-ivory-muted text-xs uppercase tracking-[0.14em] text-charcoal">
                  <tr>
                    <th className="border-b border-charcoal/15 p-3.5">Finalità</th>
                    <th className="border-b border-charcoal/15 p-3.5">Base giuridica (GDPR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10">
                  <tr>
                    <td className="p-3.5">
                      Erogazione tecnica del sito, sicurezza informatica e prevenzione abusi
                    </td>
                    <td className="p-3.5">
                      Legittimo interesse del Titolare (art. 6, par. 1, lett. f, GDPR)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Memorizzazione delle preferenze espresse sul consenso cookie
                    </td>
                    <td className="p-3.5">
                      Adempimento di un obbligo legale (art. 6, par. 1, lett. c, GDPR)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Caricamento della mappa interattiva Google Maps nella pagina
                    </td>
                    <td className="p-3.5">
                      Consenso esplicito dell&apos;interessato (art. 6, par. 1, lett. a, GDPR)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Riscontro a richieste di informazioni o prenotazione tramite telefono o
                      WhatsApp
                    </td>
                    <td className="p-3.5">
                      Esecuzione di misure precontrattuali o contrattuali adottate su richiesta
                      dell&apos;interessato (art. 6, par. 1, lett. b, GDPR)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              4. Modalità del trattamento e tempi di conservazione
            </h2>
            <p>
              Il trattamento avviene mediante strumenti informatici e telematici con misure
              tecniche e organizzative adeguate a proteggere i dati da accessi non autorizzati,
              perdita o divulgazione.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Log tecnici di navigazione:</strong> conservati per il tempo strettamente
                necessario alla sicurezza e alla manutenzione dell&apos;infrastruttura secondo le
                policy del fornitore hosting ({BUSINESS.legal.hostingProvider}).
              </li>
              <li>
                <strong>Preferenze cookie:</strong> memorizzate sul browser dell&apos;utente per un
                massimo di 6 mesi (180 giorni), salvo revoca o cancellazione anticipata.
              </li>
              <li>
                <strong>Richieste di appuntamento / informazioni:</strong> conservate per il tempo
                strettamente necessario alla gestione della richiesta e degli eventuali obblighi di
                legge (tempi esatti da confermare con il Titolare).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              5. Destinatari, fornitori esterni e trasferimenti extra-SEE
            </h2>
            <p>
              I dati non sono oggetto di diffusione. Possono accedere ai dati, nei limiti delle
              rispettive competenze, fornitori tecnici nominati, ove richiesto, Responsabili del
              trattamento ai sensi dell&apos;art. 28 GDPR (es. fornitore di hosting:{" "}
              {BUSINESS.legal.hostingProvider}).
            </p>
            <p>
              <strong>Servizi di terze parti e collegamenti esterni:</strong>
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Google Maps (Google LLC / Google Ireland Ltd):</strong> la mappa interattiva
                è bloccata di default e viene caricata solo su consenso esplicito dell&apos;utente.
                L&apos;attivazione può comportare la trasmissione dell&apos;indirizzo IP e
                l&apos;eventuale trasferimento di dati verso gli Stati Uniti sulla base delle
                garanzie previste dal Data Privacy Framework UE-USA e dalle Clausole Contrattuali
                Standard.
              </li>
              <li>
                <strong>WhatsApp (WhatsApp Ireland Ltd / Meta Platforms):</strong> il pulsante
                WhatsApp è un semplice collegamento esterno (nessuno script di tracciamento è
                caricato su questo sito). Cliccando sul link, l&apos;utente accede al servizio
                WhatsApp secondo l&apos;informativa privacy del relativo fornitore.
              </li>
              <li>
                <strong>Instagram (Meta Platforms Ireland Ltd):</strong> semplice collegamento
                esterno al profilo ufficiale, senza embed o pixel di tracciamento sul sito.
              </li>
              <li>
                <strong>Font tipografici:</strong> i caratteri grafici (Bebas Neue e Manrope) sono
                ospitati localmente sui server del sito; nessuna richiesta viene inviata dal browser
                dell&apos;utente ai server di Google Fonts.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl tracking-[0.03em] text-charcoal uppercase">
              6. Diritti dell&apos;interessato
            </h2>
            <p>
              Ai sensi degli artt. 15–22 del Regolamento (UE) 2016/679, l&apos;interessato ha il
              diritto di chiedere al Titolare:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>l&apos;accesso ai propri dati personali e la conferma della loro esistenza;</li>
              <li>la rettifica dei dati inesatti o l&apos;integrazione di quelli incompleti;</li>
              <li>la cancellazione dei dati (diritto all&apos;oblio) nei casi previsti;</li>
              <li>la limitazione del trattamento;</li>
              <li>la portabilità dei dati, ove applicabile;</li>
              <li>
                l&apos;opposizione al trattamento basato sul legittimo interesse del Titolare;
              </li>
              <li>
                la revoca del consenso in qualsiasi momento, senza pregiudicare la liceità del
                trattamento basata sul consenso prestato prima della revoca.
              </li>
            </ul>
            <p>
              Per esercitare i propri diritti è possibile scrivere a{" "}
              <strong>{BUSINESS.legal.privacyEmail}</strong> oppure tramite PEC a{" "}
              <strong>{BUSINESS.legal.pecEmail}</strong>. L&apos;interessato ha inoltre il diritto
              di proporre reclamo al{" "}
              <a
                href="https://www.garanteprivacy.it/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-tobacco"
              >
                Garante per la protezione dei dati personali
              </a>
              .
            </p>
          </section>

          <section className="border-t border-charcoal/15 pt-6 text-xs text-ink-muted">
            <p>
              Per informazioni specifiche sui cookie e sulle tecnologie di archiviazione locale,
              consulta la{" "}
              <Link href="/cookie-policy" className="font-medium text-charcoal underline">
                Cookie Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
