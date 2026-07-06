import Reveal from "./Reveal";
import { splitOnEmphasis } from "@/lib/text";
import type { CareStep } from "@/data/site";

interface CareSectionProps {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  description: string;
  steps: CareStep[];
}

export default function CareSection({
  eyebrow,
  title,
  titleEmphasis,
  description,
  steps,
}: CareSectionProps) {
  const [before, after] = splitOnEmphasis(title, titleEmphasis);

  return (
    <section
      id="care"
      className="sec-pad sec-padx"
      style={{ background: "#F9F5F0", padding: "120px max(40px,7vw)" }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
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
              marginBottom: 14,
            }}
          >
            {before}
            <em>{titleEmphasis}</em>
            {after}
          </Reveal>
          <Reveal
            delay={150}
            as="p"
            style={{ fontSize: 15, fontWeight: 300, color: "#8A7A76", lineHeight: 1.7 }}
          >
            {description}
          </Reveal>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {steps.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 70}
              style={{
                display: "flex",
                gap: 28,
                alignItems: "flex-start",
                paddingBottom: i === steps.length - 1 ? 0 : 36,
                borderBottom: i === steps.length - 1 ? "none" : "1px solid #EDE5DF",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 48,
                  fontWeight: 300,
                  color: "#EAE0D8",
                  lineHeight: 1,
                  flexShrink: 0,
                  width: 52,
                  textAlign: "right",
                }}
              >
                {step.number}
              </span>
              <div>
                <h4
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#1C1816",
                    marginBottom: 7,
                  }}
                >
                  {step.title}
                </h4>
                <p style={{ fontSize: 15, fontWeight: 300, color: "#6A5A56", lineHeight: 1.78 }}>
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
