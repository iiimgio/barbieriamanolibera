"use client";

import { SlidersHorizontal } from "lucide-react";
import { useConsent } from "@/components/consent/ConsentProvider";

export function CookiePreferencesTrigger() {
  const { openPreferences, preferences, hasDecided } = useConsent();

  return (
    <div className="my-6 flex flex-col gap-4 border border-charcoal/15 bg-ivory-muted/60 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tobacco">
          Stato attuale del consenso
        </p>
        <p className="text-sm text-charcoal">
          {!hasDecided
            ? "Nessuna preferenza salvata finora: i contenuti esterni (Google Maps) sono bloccati."
            : preferences.externalMedia
              ? "Contenuti esterni (Google Maps): attivi. Puoi revocare il consenso in qualsiasi momento."
              : "Solo cookie tecnici necessari attivi. Contenuti esterni (Google Maps) bloccati."}
        </p>
      </div>
      <button
        type="button"
        onClick={openPreferences}
        className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-tobacco"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        Gestisci preferenze cookie
      </button>
    </div>
  );
}
