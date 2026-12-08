import { HeroSection } from "@/components/sections/HeroSection";
import { PresentationSection } from "@/components/sections/PresentationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MethodSection } from "@/components/sections/MethodSection";
import { SalonSection } from "@/components/sections/SalonSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { BookingSection } from "@/components/sections/BookingSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { BUSINESS } from "@/data/business";

// Dati strutturati LocalBusiness limitati alle sole informazioni verificate / pubblicamente disponibili.
// Orari, fasce di prezzo e ragione sociale andranno aggiunti solo dopo conferma ufficiale del titolare.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: BUSINESS.brandName,
  telephone: BUSINESS.contacts.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    postalCode: BUSINESS.address.postalCode,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.province,
    addressCountry: "IT",
  },
  sameAs: [BUSINESS.contacts.instagramUrl],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <HeroSection />
      <PresentationSection />
      <ServicesSection />
      <MethodSection />
      <SalonSection />
      <GallerySection />
      <BookingSection />
      <LocationSection />
    </>
  );
}
