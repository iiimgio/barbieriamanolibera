"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  ConsentPreferences,
  DEFAULT_CONSENT,
  persistConsent,
  readStoredConsent,
} from "@/lib/consent";

type ConsentContextValue = {
  preferences: ConsentPreferences;
  hasDecided: boolean;
  isHydrated: boolean;
  isBannerVisible: boolean;
  isModalOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (next: {
    externalMedia: boolean;
    analytics: boolean;
    marketing: boolean;
  }) => void;
  enableExternalMedia: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences>(DEFAULT_CONSENT);
  const [hasDecided, setHasDecided] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setPreferences(stored);
      setHasDecided(true);
    }
    setIsHydrated(true);
  }, []);

  const acceptAll = useCallback(() => {
    const saved = persistConsent({
      externalMedia: true,
      analytics: false,
      marketing: false,
    });
    setPreferences(saved);
    setHasDecided(true);
    setIsModalOpen(false);
  }, []);

  const rejectNonEssential = useCallback(() => {
    const saved = persistConsent({
      externalMedia: false,
      analytics: false,
      marketing: false,
    });
    setPreferences(saved);
    setHasDecided(true);
    setIsModalOpen(false);
  }, []);

  const savePreferences = useCallback(
    (next: { externalMedia: boolean; analytics: boolean; marketing: boolean }) => {
      const saved = persistConsent(next);
      setPreferences(saved);
      setHasDecided(true);
      setIsModalOpen(false);
    },
    []
  );

  const enableExternalMedia = useCallback(() => {
    const saved = persistConsent({
      externalMedia: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    });
    setPreferences(saved);
    setHasDecided(true);
  }, [preferences.analytics, preferences.marketing]);

  const openPreferences = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const isBannerVisible = isHydrated && !hasDecided && !isModalOpen;

  return (
    <ConsentContext.Provider
      value={{
        preferences,
        hasDecided,
        isHydrated,
        isBannerVisible,
        isModalOpen,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        enableExternalMedia,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent deve essere utilizzato all'interno di ConsentProvider");
  }
  return ctx;
}
