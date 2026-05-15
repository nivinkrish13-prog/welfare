"use client"

import Image from "next/image"

export default function GalleryGrid() {
  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    src: `https://placehold.co/400x300`,
    alt: `Gallery Image ${i + 1}`,
  }))

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image) => (
        <div
          key={image.id}
          className="relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  )
}