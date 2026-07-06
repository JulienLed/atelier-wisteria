import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProcessSection from "@/components/ProcessSection";
import CareSection from "@/components/CareSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import {
  studio,
  navLinks,
  hero,
  about,
  portfolioSection,
  processSection,
  careSection,
  contactSection,
} from "@/data/site";
import { portfolioPhotos } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <SiteHeader
        name={studio.name}
        tagline={studio.shortTagline}
        logo={studio.logo}
        navLinks={navLinks}
        instagramUrl={studio.instagram.url}
      />

      <main>
        <Hero {...hero} />

        <AboutSection {...about} />

        <PortfolioSection
          {...portfolioSection}
          instagramUrl={studio.instagram.url}
          photos={portfolioPhotos}
        />

        <ProcessSection
          {...processSection}
          ctaHref={studio.instagram.url}
        />

        <CareSection {...careSection} />

        <ContactSection
          {...contactSection}
          address={studio.address}
          instagram={studio.instagram}
          mapTitle={`${studio.name} — Wavre`}
        />
      </main>

      <SiteFooter
        name={studio.name}
        tagline={studio.locationTagline}
        navLinks={navLinks}
        address={studio.address}
        instagram={studio.instagram}
        copyright={studio.copyright}
      />
    </>
  );
}
