// src/lib/priceCalculator.ts
// FONCTIONS EXPORTEES → obligatoires pour l'import

// Interface pour typer les données du devis
export interface Devis {
  type: "plain-pied" | "etage" | "";
  surface: number;
  isolation: "standard" | "haute" | "";
}

// Fonction de calcul du prix – EXPORTEE
export function calculatePrice(devis: Devis): number {
  let base = 1450; // €/m²
  if (devis.type === "etage") base += 250;

  let total = devis.surface * base;
  if (devis.isolation === "haute") total += 8000;

  return Math.round(total);
}