// src/components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { style } from "@/lib/theme";
import { Button } from "@/components/ui/Button";

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: "/", label: "Accueil" },
  { href: "/maisons", label: "Nos maisons" },
  { href: "/savoir-faire", label: "Savoir-faire" },
  { href: "/galerie", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${style.glass} ${style.shadow} border-b`}>
      {/* PLEINE LARGEUR : px-6 sur tout l'écran */}
      <div className="w-full px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white font-bold">
              HH
            </div>
            <span className="text-2xl font-bold text-[#2D6A4F]">HAPPY HOME</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[#1E293B] hover:text-[#2D6A4F] font-medium transition"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/devis">
              <Button text="Configurateur" variant="primary"/>
            </Link>
          </div>

          {/* Mobile: Menu Button */}
          <button onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <X size={28} className="text-[#2D6A4F]" /> : <Menu size={28} className="text-[#2D6A4F]" />}
          </button>
        </div>

        {/* Mobile Menu - PLEINE LARGEUR */}
        {open && (
          <div className={`md:hidden pb-6 pt-4 ${style.glass} border-t w-full`}>
            <div className="flex flex-col gap-4 px-4">
              {links.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-center text-[#1E293B] hover:text-[#2D6A4F] font-medium py-2"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-4">
                <Link href="/devis" onClick={() => setOpen(false)}>
                  <button className="w-full group relative px-6 py-3 overflow-hidden rounded-xl font-bold text-white bg-gradient-to-r from-[#D4A373] to-[#b8860b] shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer">
                    <span className="relative z-10">Devis gratuit</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e6c89a] to-[#d4a373] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}