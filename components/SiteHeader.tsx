"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { NavLink } from "@/data/site";

interface SiteHeaderProps {
  name: string;
  tagline: string;
  logo: { src: string; alt: string };
  navLinks: NavLink[];
  instagramUrl: string;
}

export default function SiteHeader({
  name,
  tagline,
  logo,
  navLinks,
  instagramUrl,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        id="main-nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 56px",
          background: scrolled
            ? "rgba(249,245,240,0.99)"
            : "rgba(249,245,240,0.96)",
          borderBottom: `1px solid ${
            scrolled ? "rgba(198,175,172,0.65)" : "rgba(208,190,186,0.22)"
          }`,
          transition: "background 0.4s ease, border-color 0.4s ease",
          backdropFilter: "blur(18px)",
        }}
      >
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 13,
            textDecoration: "none",
          }}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={44}
            height={44}
            style={{
              objectFit: "cover",
              objectPosition: "center 42%",
              borderRadius: "50%",
              flexShrink: 0,
              mixBlendMode: "multiply",
            }}
          />
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 17,
                fontWeight: 400,
                letterSpacing: "0.06em",
                color: "#1C1816",
                lineHeight: 1.15,
              }}
            >
              {name}
            </div>
            <div
              style={{
                fontSize: 8.5,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#9A8B87",
                fontWeight: 300,
                marginTop: 1,
              }}
            >
              {tagline}
            </div>
          </div>
        </a>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#5A4C48",
                fontWeight: 400,
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-instagram"
            style={{
              width: 34,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #DDD4CC",
              borderRadius: "50%",
              color: "#5A4C48",
            }}
          >
            <InstagramIcon size={14} />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          className="nav-mobile-btn"
          aria-label="Ouvrir le menu"
          style={{
            display: "none",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 26,
            height: 16,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <span style={{ display: "block", width: 26, height: 1, background: "#1C1816" }} />
          <span
            style={{
              display: "block",
              width: 18,
              height: 1,
              background: "#1C1816",
              alignSelf: "flex-end",
            }}
          />
          <span style={{ display: "block", width: 26, height: 1, background: "#1C1816" }} />
        </button>
      </nav>

      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "#F9F5F0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            animation: "fadeIn 0.25s ease",
          }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Fermer le menu"
            style={{
              position: "absolute",
              top: 20,
              right: 28,
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 32,
              color: "#1C1816",
              fontWeight: 200,
              lineHeight: 1,
              fontFamily: "var(--font-display)",
            }}
          >
            ×
          </button>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
              textAlign: "center",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 38,
                  fontWeight: 300,
                  color: "#1C1816",
                  letterSpacing: "0.04em",
                  lineHeight: 1,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              bottom: 48,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#BCA8CE",
            }}
          >
            {instagramUrl.replace("https://www.instagram.com/", "@").replace(/\/$/, "")}
          </a>
        </div>
      )}
    </>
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
