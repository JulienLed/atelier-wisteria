import Reveal from "./Reveal";
import { splitOnEmphasis } from "@/lib/text";
import type { ProcessStep } from "@/data/site";

interface ProcessSectionProps {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  note: string;
  ctaLabel: string;
  ctaHref: string;
  steps: ProcessStep[];
}

export default function ProcessSection({
  eyebrow,
  title,
  titleEmphasis,
  note,
  ctaLabel,
  ctaHref,
  steps,
}: ProcessSectionProps) {
  const [before, after] = splitOnEmphasis(title, titleEmphasis);

  return (
    <section
      id="process"
      className="sec-pad sec-padx"
      style={{ background: "#1C1816", padding: "120px max(40px,7vw)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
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
              color: "#F9F5F0",
            }}
          >
            {before}
            <em>{titleEmphasis}</em>
            {after}
          </Reveal>
        </div>

        <div className="process-steps" style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>
          {steps.map((step, i) => (
            <div key={step.number} style={{ display: "contents" }}>
              {i > 0 && (
                <div
                  style={{
                    width: 1,
                    background: "rgba(249,245,240,0.08)",
                    alignSelf: "stretch",
                    flexShrink: 0,
                  }}
                />
              )}
              <Reveal delay={i * 150} style={{ flex: 1, textAlign: "center", padding: "0 28px" }}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 68,
                    fontWeight: 300,
                    color: "rgba(249,245,240,0.05)",
                    lineHeight: 1,
                    marginBottom: 16,
                    userSelect: "none",
                  }}
                >
                  {step.number}
                </div>
                <div
                  style={{
                    width: 1,
                    height: 28,
                    background: "rgba(249,245,240,0.14)",
                    margin: "0 auto 22px",
                  }}
                />
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                    fontWeight: 400,
                    color: "#F9F5F0",
                    marginBottom: 10,
                    letterSpacing: "0.02em",
                  }}
                >
                  {step.title}
                </h4>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 300,
                    color: "rgba(249,245,240,0.5)",
                    lineHeight: 1.7,
                    maxWidth: 190,
                    margin: "0 auto",
                  }}
                >
                  {step.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal
          style={{
            textAlign: "center",
            marginTop: 72,
            paddingTop: 52,
            borderTop: "1px solid rgba(249,245,240,0.07)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 19,
              fontStyle: "italic",
              color: "rgba(249,245,240,0.35)",
              fontWeight: 300,
              marginBottom: 32,
            }}
          >
            {note}
          </p>
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#F9F5F0",
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "14px 40px",
              border: "1px solid rgba(249,245,240,0.22)",
            }}
          >
            {ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
