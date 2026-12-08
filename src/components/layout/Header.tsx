"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/data/business";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Servizi", href: "/#servizi" },
  { label: "Il salone", href: "/#il-salone" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contatti", href: "/#dove-siamo" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solidHeader
          ? "border-b border-ivory/10 bg-charcoal/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex flex-col leading-none"
          aria-label={`${BUSINESS.brandName} — Torna alla homepage`}
        >
          <span className="font-display text-2xl tracking-[0.09em] text-ivory transition-colors group-hover:text-stone sm:text-[1.7rem]">
            BARBIERI A MANO LIBERA
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-stone">
            Ferrara
          </span>
        </Link>

        {/* Navigazione Desktop */}
        <nav aria-label="Navigazione principale" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-ivory/85 transition-colors hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#prenota"
            className="inline-flex min-h-10 items-center justify-center border border-ivory/80 bg-ivory px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-tobacco hover:bg-tobacco hover:text-ivory"
          >
            Prenota
          </Link>
        </nav>

        {/* Toggle Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Chiudi menu di navigazione" : "Apri menu di navigazione"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[calc(100svh-5rem)] overflow-y-auto border-t border-ivory/10 bg-charcoal lg:hidden"
          >
            <nav
              aria-label="Navigazione mobile"
              className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-ivory/10 py-4 font-display text-2xl tracking-[0.08em] text-ivory transition-colors hover:text-stone"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-6">
                <Link
                  href="/#prenota"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center bg-tobacco px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-tobacco-hover"
                >
                  Prenota il tuo appuntamento
                </Link>
              </div>
              <div className="mt-6 flex flex-col gap-1 text-xs text-stone">
                <span>{BUSINESS.address.full}</span>
                <a
                  href={BUSINESS.contacts.phoneHref}
                  className="text-ivory/90 underline underline-offset-4"
                >
                  {BUSINESS.contacts.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
