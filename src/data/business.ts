export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  verificationNote?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  aspect: "portrait" | "landscape";
  isEditorialPlaceholder: boolean;
}

export const BUSINESS = {
  brandName: "Barbieri A Mano Libera",
  shortName: "A Mano Libera",
  tagline: "Barberia a Ferrara",
  address: {
    street: "Via Caldirolo 6/A",
    postalCode: "44123",
    city: "Ferrara",
    province: "FE",
    country: "Italia",
    full: "Via Caldirolo 6/A, 44123 Ferrara (FE)",
    mapsQuery: "Barbieri A Mano Libera, Via Caldirolo 6/A, 44123 Ferrara FE",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Caldirolo+6%2FA%2C+44123+Ferrara+FE",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Via+Caldirolo+6%2FA,+44123+Ferrara+FE&output=embed",
  },
  contacts: {
    // Riportato nelle directory pubbliche — da confermare con il titolare prima della pubblicazione
    phoneDisplay: "+39 349 441 1517",
    phoneHref: "tel:+393494411517",
    whatsappHref:
      "https://wa.me/393494411517?text=Ciao%2C%20vorrei%20informazioni%20per%20prenotare%20un%20appuntamento%20da%20Barbieri%20A%20Mano%20Libera.",
    instagramHandle: "@barbieri_a_mano_libera",
    instagramUrl: "https://www.instagram.com/barbieri_a_mano_libera/",
  },
  // Campi legali non inventati: devono essere compilati e verificati con il titolare prima del rilascio
  legal: {
    controllerName: "[DA COMPLETARE: Nome e cognome del titolare o Ragione sociale]",
    vatNumber: "[DA COMPLETARE: Partita IVA]",
    taxCode: "[DA COMPLETARE: Codice Fiscale, se diverso dalla P.IVA]",
    reaNumber: "[DA COMPLETARE: Numero REA e Camera di Commercio, se applicabile]",
    privacyEmail: "[DA COMPLETARE: Email dedicata alle richieste privacy]",
    pecEmail: "[DA COMPLETARE: Indirizzo PEC]",
    hostingProvider: "[DA COMPLETARE: Fornitore hosting / infrastruttura di pubblicazione]",
    bookingTool:
      "Nessun modulo di prenotazione proprietario attivo sul sito. Contatto diretto tramite telefono o WhatsApp (da confermare con il titolare).",
    lastUpdated: "Bozza tecnica — da datare e validare prima della pubblicazione",
  },
  hoursStatus: {
    verified: false,
    note: "Gli orari aggiornati sono da confermare direttamente con il salone. Chiamaci prima di passare per verificare la disponibilità.",
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "taglio-uomo",
    number: "01",
    title: "Taglio uomo",
    description:
      "Taglio a forbice e macchinetta pensato su come porti i capelli tutti i giorni, con attenzione a sfumature e contorni.",
  },
  {
    id: "cura-barba",
    number: "02",
    title: "Cura e rifinitura della barba",
    description:
      "Regolazione della lunghezza, pulizia delle linee di guance e collo e rifinitura dei volumi.",
  },
  {
    id: "rasatura-tradizionale",
    number: "03",
    title: "Rasatura tradizionale",
    description:
      "Rasatura a mano libera eseguita con calma, per una pelle pulita e curata.",
  },
  {
    id: "asciugamano-caldo",
    number: "04",
    title: "Rasatura con asciugamano caldo",
    description:
      "Preparazione della barba con panno caldo prima del passaggio del rasoio.",
    verificationNote: "Servizio indicato nelle fonti pubbliche — da confermare con il titolare.",
  },
];

export const METHOD_PILLARS = [
  {
    step: "01",
    title: "Si parla prima",
    text: "Due minuti per capire cosa vuoi ottenere, se vuoi mantenere la tua linea o cambiare qualcosa.",
  },
  {
    step: "02",
    title: "Forma e proporzioni",
    text: "Seguiamo la forma del viso e la crescita naturale dei capelli, così il taglio resta in ordine anche a casa.",
  },
  {
    step: "03",
    title: "Rifinitura a mano libera",
    text: "Controllo delle sfumature, pulizia di collo e basette e ultimi ritocchi prima di alzarti dalla poltrona.",
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-01",
    src: "/images/mens-haircut.jpg",
    alt: "Fotografia editoriale provvisoria: taglio uomo corto con sfumatura pulita",
    title: "Taglio uomo",
    category: "Capelli",
    aspect: "portrait",
    isEditorialPlaceholder: true,
  },
  {
    id: "g-02",
    src: "/images/fade-clipper.jpg",
    alt: "Fotografia editoriale provvisoria: sfumatura laterale con macchinetta e pettine",
    title: "Sfumatura a macchinetta",
    category: "Capelli",
    aspect: "landscape",
    isEditorialPlaceholder: true,
  },
  {
    id: "g-03",
    src: "/images/traditional-shave.jpg",
    alt: "Fotografia editoriale provvisoria: preparazione della rasatura con pennello e schiuma",
    title: "Schiuma e pennello",
    category: "Rasatura",
    aspect: "portrait",
    isEditorialPlaceholder: true,
  },
  {
    id: "g-04",
    src: "/images/beard-scissors.jpg",
    alt: "Fotografia editoriale provvisoria: rifinitura della barba a forbice",
    title: "Barba a forbice",
    category: "Barba",
    aspect: "portrait",
    isEditorialPlaceholder: true,
  },
  {
    id: "g-05",
    src: "/images/barber-tools.jpg",
    alt: "Fotografia editoriale provvisoria: forbici, pettine e macchinette da barbiere su ardesia",
    title: "Forbici e macchinette",
    category: "Strumenti",
    aspect: "landscape",
    isEditorialPlaceholder: true,
  },
  {
    id: "g-06",
    src: "/images/barber-station.jpg",
    alt: "Fotografia editoriale provvisoria: postazione in legno con macchinette e rasoio da barbiere",
    title: "Postazione di lavoro",
    category: "Strumenti",
    aspect: "portrait",
    isEditorialPlaceholder: true,
  },
];

export const SITE_IMAGES = {
  hero: {
    src: "/images/hero-barber.jpg",
    alt: "Fotografia editoriale provvisoria: barbiere al lavoro sulla rifinitura della barba a forbice",
    isEditorialPlaceholder: true,
  },
  presentation: {
    src: "/images/razor-detail.jpg",
    alt: "Fotografia editoriale provvisoria: rifinitura dei contorni a rasoio",
    isEditorialPlaceholder: true,
  },
  method: {
    src: "/images/beard-trim-detail.jpg",
    alt: "Fotografia editoriale provvisoria: definizione della barba con spazzola e trimmer",
    isEditorialPlaceholder: true,
  },
  salonPrimary: {
    src: "/images/barber-interior.jpg",
    alt: "Fotografia editoriale provvisoria: interni e postazioni di un barber shop contemporaneo",
    isEditorialPlaceholder: true,
  },
  salonSecondary: {
    src: "/images/barber-chair.jpg",
    alt: "Fotografia editoriale provvisoria: poltrona da barbiere in pelle marrone",
    isEditorialPlaceholder: true,
  },
} as const;
