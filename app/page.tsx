import type { Metadata } from "next";

import { CertificationBandSection } from "@/components/sections/CertificationBand";
import { CollectionSection } from "@/components/sections/Collection";
import { BharatBhumiSection } from "@/components/sections/BharatBhumi";
import { ArticlesSection } from "@/components/sections/Articles";
import { FooterSection } from "@/components/sections/Footer";
import { FounderSection } from "@/components/sections/Founder";
import { HeritageSection } from "@/components/sections/Heritage";
import { HeroSection } from "@/components/sections/Hero";
import { OriginsSection } from "@/components/sections/Origins";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { SITE_NAME, SITE_SAME_AS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: SITE_URL,
                sameAs: SITE_SAME_AS,
                logo: {
                  "@type": "ImageObject",
                  url: `${SITE_URL}/logo.png`,
                },
                description:
                  "Authentic Himalayan nourishment — raw honey, Bilona ghee, Shilajit and heritage foods sourced directly from high-altitude valleys.",
                brand: {
                  "@type": "Brand",
                  name: SITE_NAME,
                },
              },
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: SITE_NAME,
                description: "Not mass produced. Only preserved.",
                publisher: {
                  "@id": `${SITE_URL}/#organization`,
                },
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
                  },
                  "query-input": "required name=search_term_string",
                },
              },
            ],
          }),
        }}
      />
      <HeroSection />
      <RevealOnScroll delay={0}>
        <OriginsSection />
      </RevealOnScroll>
      <RevealOnScroll delay={100}>
        <CertificationBandSection />
      </RevealOnScroll>
      <BharatBhumiSection />
      <RevealOnScroll delay={0}>
        <CollectionSection />
      </RevealOnScroll>
      <RevealOnScroll delay={0}>
        <HeritageSection />
      </RevealOnScroll>
      <RevealOnScroll delay={0}>
        <FounderSection />
      </RevealOnScroll>
      <ArticlesSection />
      <FooterSection />
    </>
  );
}
