// src/app/savoir-faire/page.tsx
import { style } from "@/lib/theme";
import Image from "next/image";

export default function SavoirFaire() {
  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className={`${style.fontTitle} text-center mb-4 text-[#2D6A4F]`}>
          Notre Savoir-Faire
        </h1>
        <p className="text-center text-[#94A3B8] text-lg mb-16 max-w-3xl mx-auto">
          Une approche artisanale, des matériaux biosourcés, une conception sur mesure.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#1E293B] mb-6">
              Ossature bois & isolation naturelle
            </h2>
            <p className="text-[#94A3B8] mb-4">
              Chaque maison est construite avec du bois certifié PEFC, isolée en laine de bois et ouate de cellulose.
            </p>
            <p className="text-[#94A3B8]">
              Résultat : une performance thermique RT 2020, un confort été comme hiver.
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&h=600&fit=crop"
              alt="Atelier bois"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { title: "Bois local", icon: "🌲" },
            { title: "Zéro déchet", icon: "♻️" },
            { title: "Garantie 10 ans", icon: "✅" },
          ].map((item, i) => (
            <div key={i} className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-[#2D6A4F]">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}