// src/components/layout/Footer.tsx
import { style } from "@/lib/theme";
import Link from "next/link";

export function Footer() {
  return (
    <footer className={`py-12 ${style.glass} border-t`}>
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-[#1E293B] mb-4">© 2025 HAPPY HOME – Tous droits réservés</p>
        <div className="flex justify-center gap-6 text-sm">
          <Link href="/mentions" className="text-[#5c6673] hover:text-[#2D6A4F]">Mentions légales</Link>
          <Link href="/cgv" className="text-[#5c6673] hover:text-[#2D6A4F]">CGV</Link>
        </div>
      </div>
    </footer>
  );
}