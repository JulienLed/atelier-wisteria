export interface NavLink {
  href: string;
  label: string;
}

export const studio = {
  name: "Atelier Wisteria",
  shortTagline: "Fine Line Tattoo",
  locationTagline: "Fine Line Tattoo · Wavre",
  logo: {
    src: "/images/logo-final.png",
    alt: "Atelier Wisteria",
  },
  address: {
    line1: "Rue de Bruxelles 6",
    line2: "1300 Wavre, Belgique",
    mapsUrl:
      "https://maps.google.com/?q=Rue+de+Bruxelles+6,+1300+Wavre,+Belgique",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Rue+de+Bruxelles+6,+1300+Wavre,+Belgique&output=embed&hl=fr&z=16",
  },
  instagram: {
    handle: "@atelier.wisteria.tattoo",
    url: "https://www.instagram.com/atelier.wisteria.tattoo/",
  },
  copyright: "© 2026 Atelier Wisteria — Tous droits réservés",
};

export const navLinks: NavLink[] = [
  { href: "#about", label: "Notre studio" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#care", label: "Soins" },
  { href: "#contact", label: "Contact" },
];

export const hero = {
  eyebrow: "Fine line · Wavre, Belgique",
  titleTop: "Atelier",
  titleBottom: "Wisteria",
  description: "Tatouage fine line sur mesure.\nUn univers délicat, floral et singulier.",
  ctaLabel: "Voir nos créations",
  ctaHref: "#portfolio",
  image: {
    src: "/images/wisteria-flower.webp",
    alt: "Atelier Wisteria",
  },
};

export const about = {
  eyebrow: "Notre Studio",
  title: "Un espace de douceur et de précision",
  titleEmphasis: "douceur",
  paragraphs: [
    "Bienvenue à l'Atelier Wisteria, un studio dédié à l'art du tatouage fine line. Niché au cœur de Wavre, notre espace est un cocon de sérénité où chaque création naît d'un échange intime entre l'artiste et vous.",
    "Nous travaillons exclusivement sur mesure. Chaque tatouage est unique, pensé pour vous — une œuvre fine et délicate qui vous ressemble.",
  ],
  ctaLabel: "Découvrir notre travail",
  ctaHref: "#portfolio",
  image: {
    src: "/images/salon-interior.webp",
    alt: "Intérieur de l'Atelier Wisteria",
  },
};

export const portfolioSection = {
  eyebrow: "Nos réalisations",
  title: "Le portfolio",
  titleEmphasis: "portfolio",
  description:
    "Chaque tatouage est une création unique. Retrouvez toutes nos réalisations sur Instagram.",
  instagramCtaLabel: "Voir sur Instagram",
};

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSection = {
  eyebrow: "Réservation",
  title: "De l'idée au tatouage",
  titleEmphasis: "au tatouage",
  note: "Tarifs sur devis uniquement — chaque création est personnalisée",
  ctaLabel: "Nous contacter sur Instagram",
  steps: [
    {
      number: "01",
      title: "Inspirez-vous",
      description: "Consultez notre galerie et trouvez l'univers qui vous parle.",
    },
    {
      number: "02",
      title: "Contactez-nous",
      description: "Via Instagram pour décrire votre projet.",
    },
    {
      number: "03",
      title: "On crée ensemble",
      description: "Nous concevons votre tatouage sur mesure, pensé pour vous.",
    },
    {
      number: "04",
      title: "Votre tatouage",
      description: "Votre artiste donne vie à votre création dans notre studio.",
    },
  ] satisfies ProcessStep[],
};

export interface CareStep {
  number: string;
  title: string;
  description: string;
}

export const careSection = {
  eyebrow: "Après la séance",
  title: "Prendre soin de votre tatouage",
  titleEmphasis: "votre tatouage",
  description: "Quelques règles simples pour une belle cicatrisation.",
  steps: [
    {
      number: "01",
      title: "Les premières heures",
      description:
        "Gardez le film protecteur en place selon les instructions de votre artiste (généralement 4 à 24 heures).",
    },
    {
      number: "02",
      title: "Nettoyage doux",
      description:
        "Lavez délicatement 2 à 3 fois par jour avec un savon surgras non parfumé et de l'eau tiède.",
    },
    {
      number: "03",
      title: "Hydratation",
      description:
        "Appliquez une fine couche de crème cicatrisante non parfumée (Bepanthen, Tattoo Goo…) après chaque nettoyage.",
    },
    {
      number: "04",
      title: "Soleil & eau",
      description:
        "Évitez l'exposition au soleil direct, la piscine, la mer et les bains pendant minimum 3 semaines.",
    },
    {
      number: "05",
      title: "Ne pas gratter",
      description:
        "Si de petites croûtes apparaissent, laissez-les tomber naturellement. Ne grattez et ne pelez jamais.",
    },
    {
      number: "06",
      title: "Patience & suivi",
      description:
        "La cicatrisation complète prend 3 à 6 semaines. En cas de doute ou de réaction inhabituelle, contactez directement votre artiste.",
    },
  ] satisfies CareStep[],
};

export const contactSection = {
  eyebrow: "Nous trouver",
  title: "Atelier Wisteria",
  titleEmphasis: "Wisteria",
  instagramNote: "Pour nous contacter et réserver votre séance",
};
