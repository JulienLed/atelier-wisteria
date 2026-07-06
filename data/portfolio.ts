export interface Photo {
  id: string;
  src: string;
  alt: string;
}

/**
 * Placeholder gallery — replace with real tattoo photos.
 * Drop images in public/images/portfolio/ and update the entries below;
 * the Gallery component adapts to any number of photos.
 */
export const portfolioPhotos: Photo[] = Array.from({ length: 9 }, (_, i) => ({
  id: `image-tatoo-${i + 1}`,
  src: `/images/portfolio/image-tatoo-${i + 1}.jpg`,
  alt: "Image de tatoo de l'Atelier Wisteria",
}));
