import Reveal from "./Reveal";
import { splitOnEmphasis } from "@/lib/text";

interface ContactSectionProps {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  instagramNote: string;
  address: { line1: string; line2: string; mapsUrl: string; mapEmbedUrl: string };
  instagram: { handle: string; url: string };
  mapTitle: string;
}

export default function ContactSection({
  eyebrow,
  title,
  titleEmphasis,
  instagramNote,
  address,
  instagram,
  mapTitle,
}: ContactSectionProps) {
  const [before, after] = splitOnEmphasis(title, titleEmphasis);

  return (
    <section
      id="contact"
      className="sec-pad sec-padx"
      style={{ background: "#FFFFFF", padding: "120px max(40px,7vw)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="contact-grid"
          style={{ display: "grid", gridTemplateColumns: "5fr 6fr", gap: 80, alignItems: "start" }}
        >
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
                fontSize: "clamp(36px,4vw,54px)",
                fontWeight: 300,
                lineHeight: 1.06,
                color: "#1C1816",
                marginBottom: 48,
              }}
            >
              {before}
              <em>{titleEmphasis}</em>
              {after}
            </Reveal>

            <Reveal delay={180} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{ width: 18, flexShrink: 0, marginTop: 2 }}>
                  <PinIcon />
                </div>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 400, color: "#1C1816", lineHeight: 1.6 }}>
                    {address.line1}
                    <br />
                    {address.line2}
                  </p>
                  <a
                    href={address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#BCA8CE",
                      marginTop: 7,
                      display: "inline-block",
                    }}
                  >
                    Voir sur Google Maps →
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{ width: 18, flexShrink: 0, marginTop: 2 }}>
                  <InstagramIcon />
                </div>
                <div>
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 15, fontWeight: 400, color: "#1C1816" }}
                  >
                    {instagram.handle}
                  </a>
                  <p style={{ fontSize: 13, fontWeight: 300, color: "#9A8B87", marginTop: 4 }}>
                    {instagramNote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal variant="fade" style={{ position: "relative" }}>
            <div style={{ width: "100%", height: 420, overflow: "hidden" }}>
              <iframe
                src={address.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", filter: "grayscale(0.25) contrast(1.05)" }}
                loading="lazy"
                title={mapTitle}
              />
            </div>
            <div
              style={{
                position: "absolute",
                top: -12,
                right: -12,
                width: 44,
                height: 44,
                borderTop: "1px solid #E2D8D2",
                borderRight: "1px solid #E2D8D2",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -12,
                left: -12,
                width: 44,
                height: 44,
                borderBottom: "1px solid #E2D8D2",
                borderLeft: "1px solid #E2D8D2",
                pointerEvents: "none",
              }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg width="15" height="19" viewBox="0 0 15 19" fill="none" stroke="#BCA8CE" strokeWidth={1.1}>
      <path d="M7.5 1C4.46 1 2 3.46 2 6.5c0 4.75 5.5 11.5 5.5 11.5s5.5-6.75 5.5-11.5C13 3.46 10.54 1 7.5 1z" />
      <circle cx="7.5" cy="6.5" r="1.8" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#BCA8CE"
      strokeWidth={1.2}
      strokeLinecap="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="#BCA8CE" stroke="none" />
    </svg>
  );
}
