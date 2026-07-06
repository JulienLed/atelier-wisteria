import Reveal from "./Reveal";
import Gallery from "./Gallery";
import type { Photo } from "@/data/portfolio";
import { splitOnEmphasis } from "@/lib/text";

interface PortfolioSectionProps {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  description: string;
  instagramCtaLabel: string;
  instagramUrl: string;
  photos: Photo[];
}

export default function PortfolioSection({
  eyebrow,
  title,
  titleEmphasis,
  description,
  instagramCtaLabel,
  instagramUrl,
  photos,
}: PortfolioSectionProps) {
  const [before, after] = splitOnEmphasis(title, titleEmphasis);

  return (
    <section
      id="portfolio"
      className="sec-pad sec-padx"
      style={{ background: "#FFFFFF", padding: "120px max(40px,7vw)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <Reveal
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginBottom: 28,
            }}
          >
            <div style={{ width: 36, height: 1, background: "#C8887F" }} />
            <span
              style={{
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#C8887F",
              }}
            >
              {eyebrow}
            </span>
            <div style={{ width: 36, height: 1, background: "#C8887F" }} />
          </Reveal>
          <Reveal
            delay={100}
            as="h2"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px,4.5vw,60px)",
              fontWeight: 300,
              lineHeight: 1.06,
              color: "#1C1816",
              marginBottom: 16,
            }}
          >
            {before}
            <em>{titleEmphasis}</em>
            {after}
          </Reveal>
          <Reveal
            delay={150}
            as="p"
            style={{
              fontSize: 15,
              fontWeight: 300,
              color: "#8A7A76",
              maxWidth: 440,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            {description}
          </Reveal>
        </div>

        <div style={{ marginBottom: 52 }}>
          <Gallery photos={photos} />
        </div>

        <Reveal style={{ textAlign: "center" }}>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              color: "#1C1816",
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "15px 44px",
              border: "1px solid #C4B4BE",
            }}
          >
            <InstagramIcon size={15} />
            {instagramCtaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function InstagramIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
