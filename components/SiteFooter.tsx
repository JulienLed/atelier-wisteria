import type { NavLink } from "@/data/site";

interface SiteFooterProps {
  name: string;
  tagline: string;
  navLinks: NavLink[];
  address: { line1: string; line2: string };
  instagram: { handle: string; url: string };
  copyright: string;
}

export default function SiteFooter({
  name,
  tagline,
  navLinks,
  address,
  instagram,
  copyright,
}: SiteFooterProps) {
  return (
    <footer style={{ background: "#1C1816", padding: "72px max(40px,7vw) 48px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 56,
            flexWrap: "wrap",
            gap: 40,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FooterWisteriaMark />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 16,
                  fontWeight: 400,
                  letterSpacing: "0.06em",
                  color: "#F9F5F0",
                  lineHeight: 1.1,
                }}
              >
                {name}
              </div>
              <div
                style={{
                  fontSize: 8.5,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(249,245,240,0.30)",
                  fontWeight: 300,
                  marginTop: 2,
                }}
              >
                {tagline}
              </div>
            </div>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                fontSize: 8.5,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(249,245,240,0.22)",
                marginBottom: 2,
              }}
            >
              Navigation
            </span>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{ fontSize: 13, color: "rgba(249,245,240,0.50)", fontWeight: 300 }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                fontSize: 8.5,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(249,245,240,0.22)",
                marginBottom: 2,
              }}
            >
              Contact
            </span>
            <p style={{ fontSize: 13, color: "rgba(249,245,240,0.50)", fontWeight: 300, lineHeight: 1.65 }}>
              {address.line1}
              <br />
              {address.line2}
            </p>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 13, color: "#C0AECE", fontWeight: 300 }}
            >
              {instagram.handle}
            </a>
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(249,245,240,0.07)", marginBottom: 32 }} />

        <div
          className="footer-bottom"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p
            style={{
              fontSize: 11.5,
              color: "rgba(249,245,240,0.22)",
              fontWeight: 300,
              letterSpacing: "0.05em",
            }}
          >
            {copyright}
          </p>
          <FooterWisteriaMark tall opacity={0.25} />
        </div>
      </div>
    </footer>
  );
}

function FooterWisteriaMark({ tall = false, opacity = 1 }: { tall?: boolean; opacity?: number }) {
  return tall ? (
    <svg width="20" height="30" viewBox="0 0 20 30" fill="none" opacity={opacity}>
      <line x1="10" y1="0" x2="10" y2="6" stroke="#BCA8CE" strokeWidth="0.8" strokeLinecap="round" />
      <ellipse cx="6" cy="8.5" rx="2.5" ry="3.2" fill="#CCBBDA" />
      <ellipse cx="10" cy="7.5" rx="2.9" ry="3.7" fill="#BCA8CE" />
      <ellipse cx="14" cy="8.5" rx="2.5" ry="3.2" fill="#D4C4DF" />
      <ellipse cx="5" cy="14" rx="2.3" ry="2.9" fill="#D4C4DF" />
      <ellipse cx="9.5" cy="13" rx="2.7" ry="3.4" fill="#CCBBDA" />
      <ellipse cx="14" cy="14" rx="2.3" ry="2.9" fill="#BCA8CE" />
      <ellipse cx="7" cy="19.5" rx="2.1" ry="2.7" fill="#CCBBDA" />
      <ellipse cx="12" cy="19.5" rx="2.1" ry="2.7" fill="#D4C4DF" />
      <ellipse cx="9.5" cy="25" rx="1.9" ry="2.5" fill="#BCA8CE" />
      <ellipse cx="9" cy="29" rx="1.5" ry="2" fill="#D4C4DF" />
    </svg>
  ) : (
    <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
      <line x1="8" y1="0" x2="8" y2="5.5" stroke="#BCA8CE" strokeWidth="0.9" strokeLinecap="round" />
      <ellipse cx="4.5" cy="8" rx="2.6" ry="3.3" fill="#CCBBDA" opacity="0.85" />
      <ellipse cx="8" cy="7" rx="3" ry="3.8" fill="#BCA8CE" opacity="0.90" />
      <ellipse cx="11.5" cy="8" rx="2.6" ry="3.3" fill="#D4C4DF" opacity="0.82" />
      <ellipse cx="3.5" cy="13" rx="2.4" ry="3" fill="#D4C4DF" opacity="0.68" />
      <ellipse cx="7.5" cy="12" rx="2.8" ry="3.5" fill="#CCBBDA" opacity="0.72" />
      <ellipse cx="11.5" cy="13" rx="2.4" ry="3" fill="#BCA8CE" opacity="0.68" />
      <ellipse cx="5" cy="18" rx="2.2" ry="2.7" fill="#CCBBDA" opacity="0.48" />
      <ellipse cx="9" cy="18" rx="2.3" ry="3" fill="#D4C4DF" opacity="0.48" />
      <ellipse cx="7" cy="22.5" rx="1.8" ry="2.4" fill="#BCA8CE" opacity="0.26" />
    </svg>
  );
}
