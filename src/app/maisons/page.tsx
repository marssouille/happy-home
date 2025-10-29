// src/app/maisons/page.tsx
import { Button } from "@/components/ui/Button";
import { style } from "@/lib/theme";
import Image from "next/image";

// ← AJOUTE ÇA ICI
interface Model {
  name: string;
  area: string;
  price: string;
  img: string;
}

const models: Model[] = [
  {
    name: "L’Écume",
    area: "120 m²",
    price: "À partir de 180 000 €",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
  },
  {
    name: "Le Cèdre",
    area: "95 m²",
    price: "À partir de 145 000 €",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
  },
  {
    name: "L’Aube",
    area: "150 m²",
    price: "À partir de 220 000 €",
    img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop",
  },
];

export default function Maisons() {
  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className={`${style.fontTitle} text-center mb-4 text-[#2D6A4F]`}>
          Nos Modèles
        </h1>
        <p className="text-center text-[#94A3B8] text-lg mb-16 max-w-3xl mx-auto">
          Chaque maison est personnalisable. Matériaux durables, isolation biosourcée, design intemporel.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {models.map((m, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                  {m.name}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-sm text-[#94A3B8]">{m.area} • {m.price}</p>
                <Button text="Voir les plans" variant="outline" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}