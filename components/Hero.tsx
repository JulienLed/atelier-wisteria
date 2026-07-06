import Image from "next/image";
import Reveal from "./Reveal";

interface HeroProps {
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: { src: string; alt: string };
}

export default function Hero({
  eyebrow,
  titleTop,
  titleBottom,
  description,
  ctaLabel,
  ctaHref,
  image,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="hero-grid"
      style={{
        minHeight: "100svh",
        display: "grid",
        gridTemplateColumns: "55fr 45fr",
      }}
    >
      <div
        className="hero-content"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#F9F5F0",
        }}
      >
        <Reveal style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 36 }}>
          <div style={{ width: 28, height: 1, background: "#C8887F" }} />
          <span
            style={{
              fontSize: 10,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#C8887F",
              fontWeight: 400,
            }}
          >
            {eyebrow}
          </span>
        </Reveal>

        <Reveal delay={80} as="h1" className="hero-title" style={{ marginBottom: 32 }}>
          <span
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(68px,8.5vw,130px)",
              fontWeight: 400,
              lineHeight: 0.88,
              color: "#1C1816",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {titleTop}
          </span>
          <span
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(50px,6.5vw,100px)",
              fontWeight: 300,
              lineHeight: 1.02,
              color: "#1C1816",
              fontStyle: "italic",
              letterSpacing: "0.01em",
              marginTop: 4,
            }}
          >
            {titleBottom}
          </span>
        </Reveal>

        <Reveal
          delay={220}
          as="p"
          style={{
            fontSize: 16,
            fontWeight: 300,
            color: "#5C4E4B",
            lineHeight: 1.68,
            marginBottom: 44,
            maxWidth: 300,
            whiteSpace: "pre-line",
          }}
        >
          {description}
        </Reveal>

        <Reveal
          delay={360}
          style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}
        >
          <a
            href={ctaHref}
            className="btn-solid"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "#1C1816",
              color: "#F9F5F0",
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "15px 40px",
              border: "1px solid #1C1816",
            }}
          >
            {ctaLabel}
          </a>
        </Reveal>
      </div>

      <div className="hero-photo-col" style={{ position: "relative", overflow: "hidden" }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="45vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, #F9F5F0 0%, rgba(249,245,240,0.2) 32%, transparent 55%)",
          }}
        />
      </div>
    </section>
  );
}
