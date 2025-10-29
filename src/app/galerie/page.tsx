// src/app/galerie/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const photos = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600",
  "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1600",
];

export default function Galerie() {
  const [index, setIndex] = useState(-1);

  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-center text-[#2D6A4F] mb-4">
          Nos Réalisations
        </h1>
        <p className="text-center text-[#94A3B8] mb-16">
          Des maisons vivantes, construites avec passion.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((src, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className="cursor-pointer group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <Image
                src={src}
                alt={`Réalisation ${i + 1}`}
                width={600}
                height={400}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <p className="text-white font-bold text-lg">Cliquez pour agrandir</p>
              </div>
            </div>
          ))}
        </div>

        <Lightbox
          open={index >= 0}
          close={() => setIndex(-1)}
          index={index}
          slides={photos.map(src => ({ src }))}
        />
      </div>
    </div>
  );
}