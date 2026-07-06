import Image from "next/image";
import Reveal from "./Reveal";
import { splitOnEmphasis } from "@/lib/text";

interface AboutSectionProps {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
  image: { src: string; alt: string };
}

export default function AboutSection({
  eyebrow,
  title,
  titleEmphasis,
  paragraphs,
  ctaLabel,
  ctaHref,
  image,
}: AboutSectionProps) {
  const [before, after] = splitOnEmphasis(title, titleEmphasis);

  return (
    <section
      id="about"
      className="sec-pad sec-padx"
      style={{ background: "#FDF7F4", padding: "120px max(40px,7vw)" }}
    >
      <div
        className="about-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "5fr 6fr",
          gap: 80,
          alignItems: "center",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <Reveal variant="fade" style={{ position: "relative", flexShrink: 0 }}>
          <Image
            src={image.src}
            alt={image.alt}
            width={800}
            height={1000}
            style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }}
          />
        </Reveal>

        <div>
          <Reveal style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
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
              marginBottom: 28,
            }}
          >
            {before}
            <em>{titleEmphasis}</em>
            {after}
          </Reveal>
          {paragraphs.map((paragraph, i) => (
            <Reveal
              key={paragraph}
              delay={180 + i * 60}
              as="p"
              style={{
                fontSize: 16,
                fontWeight: 300,
                color: "#6A5A56",
                lineHeight: 1.8,
                marginBottom: i === paragraphs.length - 1 ? 48 : 18,
              }}
            >
              {paragraph}
            </Reveal>
          ))}
          <Reveal delay={300} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href={ctaHref}
              style={{
                fontSize: 12,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#1C1816",
                borderBottom: "1px solid #DDD4CC",
                paddingBottom: 3,
              }}
            >
              {ctaLabel}
            </a>
            <svg width="22" height="8" viewBox="0 0 22 8" fill="none">
              <path
                d="M0 4H20M16.5 1.5L20 4L16.5 6.5"
                stroke="#1C1816"
                strokeWidth="0.8"
              />
            </svg>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
