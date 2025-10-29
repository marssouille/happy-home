// src/components/DevisPreview.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface PreviewProps {
  style: string;
  toit: string;
}

export function DevisPreview({ style, toit }: PreviewProps) {
  const [previewImage, setPreviewImage] = useState("/api/placeholder/600/400");

  useEffect(() => {
    const base = style === "scandinave" ? "scandinave" : style;
    const image = `/images/preview/${base}-${toit}.jpg`;
    setPreviewImage(image);
  }, [style, toit]);

  return (
    <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden h-[500px] md:h-[600px]">
      <Image
        src={previewImage}
        alt="Preview maison"
        fill
        className="object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
        <h3 className="text-white font-bold text-xl">Votre maison</h3>
        <p className="text-white/80">Style : {style} • Toit : {toit}</p>
      </div>
    </div>
  );
}