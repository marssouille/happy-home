// src/app/page.tsx
import { Button } from "@/components/ui/Button";
import { style } from "@/lib/theme";

export default function Home() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop')",
        }}
      />

      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Contenu */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className={`${style.fontTitle} text-white mb-6 drop-shadow-lg`}>
          Maisons ossature bois<br />
          <span className="text-[#D4A373]">durables & modernes</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Architecture écologique, design intemporel, performance énergétique.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button text="Obtenir un devis" />
          <Button text="Découvrir nos modèles" variant="outline" />
        </div>
      </div>
    </section>
  );
}