import Image from "next/image";
import type { Photo } from "@/data/portfolio";

interface GalleryProps {
  photos: Photo[];
}

export default function Gallery({ photos }: GalleryProps) {
  return (
    <div className="gallery-grid">
      {photos.map((photo) => (
        <div key={photo.id} className="gallery-item">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 900px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      ))}
    </div>
  );
}
