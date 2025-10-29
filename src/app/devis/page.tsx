// src/app/devis/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface Prices {
  base: {
    surface: { min: number; max: number; pricePerM2: number };
    chambres: Record<string, number>;
    sdb: Record<string, number>;
  };
  style: Record<string, { price: number; label: string }>;
  toit: Record<string, { price: number; label: string; options: string[] }>;
  options: Record<string, { price: number; label: string }>;
  isolation: Record<string, { price: number; label: string }>;
  terrain: Record<string, { price: number; label: string }>;
  suite_parentale: Record<string, { price: number; label: string }>;
  facade: Record<string, { price: number; label: string }>;
  re2020: Record<string, { price: number; label: string }>;
  finition: Record<string, { price: number; label: string }>;
  chauffage: Record<string, { price: number; label: string }>;
}

interface FormData {
  surface: number;
  terrain: string;
  chambres: string;
  suiteParentale: string;
  sdb: string;
  doucheItalienne: boolean;
  style: string;
  facade: string;
  finition: string;
  parquetMassif: boolean;
  toit: string;
  velux: boolean;
  panneauxSolaires: boolean;
  options: string[]; // Garde pour toit plat
  garage: boolean;
  porteMotorisee: boolean;
  prise220v: boolean;
  domotique: boolean;
  voletsElectriques: boolean;
  isolation: string;
  re2020: string;
  chauffage: string;
  terrasse: string;
  pergola: boolean;
  piscine: boolean;
  jardinPaysage: boolean;
}

const steps = [
  "Surface & Terrain",
  "Chambres & Suite",
  "Salles de bain",
  "Style & Façade",
  "Finition",
  "Toit",
  "Garage",
  "Domotique",
  "Isolation & RE2020",
  "Chauffage",
  "Extérieur",
  "Récapitulatif",
];

export default function Devis() {
  const [step, setStep] = useState(1);
  const [prices, setPrices] = useState<Prices | null>(null);
  const [form, setForm] = useState<FormData>({
    surface: 100,
    terrain: "plat",
    chambres: "3",
    suiteParentale: "standard",
    sdb: "2",
    doucheItalienne: false,
    style: "moderne",
    facade: "bois",
    finition: "standard",
    parquetMassif: false,
    toit: "plat",
    velux: false,
    panneauxSolaires: false,
    options: [],
    garage: false,
    porteMotorisee: false,
    prise220v: false,
    domotique: false,
    voletsElectriques: false,
    isolation: "standard",
    re2020: "base",
    chauffage: "pac",
    terrasse: "aucune",
    pergola: false,
    piscine: false,
    jardinPaysage: false,
  });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("/data/prices.json")
      .then(res => res.json())
      .then(data => setPrices(data));
  }, []);

  useEffect(() => {
    if (!prices) return;
    let prix = form.surface * prices.base.surface.pricePerM2;
    prix += prices.base.chambres[form.chambres] || 0;
    prix += prices.base.sdb[form.sdb] || 0;
    prix += prices.style[form.style]?.price || 0;
    prix += prices.toit[form.toit]?.price || 0;
    form.options.forEach(opt => prix += prices.options[opt]?.price || 0);
    if (form.garage) prix += prices.options.garage.price;
    if (form.domotique) prix += prices.options.domotique.price;
    prix += prices.isolation[form.isolation]?.price || 0;
    prix += prices.terrain[form.terrain]?.price || 0;
    if (form.suiteParentale === "standard") prix += prices.options.suite_parentale_standard.price;
    if (form.suiteParentale === "luxe") prix += prices.options.suite_parentale_luxe.price;
    if (form.doucheItalienne) prix += prices.options.douche_italienne.price;
    prix += prices.finition[form.finition]?.price || 0;
    if (form.parquetMassif) prix += prices.options.parquet_massif.price;
    if (form.velux) prix += prices.options.velux.price;
    if (form.panneauxSolaires) prix += prices.options.panneaux_solaires.price;
    if (form.porteMotorisee) prix += prices.options.porte_motorisee.price;
    if (form.prise220v) prix += prices.options.prise_220v.price;
    if (form.voletsElectriques) prix += prices.options.volets_electriques.price;
    prix += prices.re2020[form.re2020]?.price || 0;
    prix += prices.chauffage[form.chauffage]?.price || 0;
    if (form.terrasse === "bois") prix += prices.options.terrasse_bois.price;
    if (form.terrasse === "composite") prix += prices.options.terrasse_composite.price;
    if (form.pergola) prix += prices.options.pergola.price;
    if (form.piscine) prix += prices.options.piscine.price;
    if (form.jardinPaysage) prix += prices.options.jardin_paysage.price;

    setTotal(Math.round(prix));
  }, [form, prices]);

  const next = () => setStep(s => Math.min(s + 1, 12));
  const prev = () => setStep(s => Math.max(s - 1, 1));
  const reset = () => {
    setStep(1);
    setForm({
      surface: 100,
      terrain: "plat",
      chambres: "3",
      suiteParentale: "standard",
      sdb: "2",
      doucheItalienne: false,
      style: "moderne",
      facade: "bois",
      finition: "standard",
      parquetMassif: false,
      toit: "plat",
      velux: false,
      panneauxSolaires: false,
      options: [],
      garage: false,
      porteMotorisee: false,
      prise220v: false,
      domotique: false,
      voletsElectriques: false,
      isolation: "standard",
      re2020: "base",
      chauffage: "pac",
      terrasse: "aucune",
      pergola: false,
      piscine: false,
      jardinPaysage: false,
    });
  };

  if (!prices) return (
    <div className="pt-32 text-center text-[#1F2937] font-medium">
      Chargement du configurateur...
    </div>
  );

  return (
    <div
      className="min-h-screen bg-white pt-20 flex flex-col">
      {/* HEADER */}
      <header className="border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#6B7280]">ÉTAPE {step}/12</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-[#6B7280]">Estimation HT</p>
          <p className="text-3xl font-bold text-[#1F2937]">{total.toLocaleString()} €</p>
          <p className="text-xs text-[#9CA3AF]">TVA 20% en fin de parcours</p>
        </div>
      </header>

      {/* MOBILE : ÉTAPE */}
      <div className="sm:hidden border-b border-gray-200 p-4">
        <p className="text-center font-medium text-[#1F2937]">ÉTAPE {step}/12 – {steps[step - 1]}</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* SIDEBAR */}
        <aside className="hidden lg:block w-64 border-r border-gray-200 p-8">
          <div className="space-y-2">
            {steps.map((label, i) => (
              <div
                key={i}
                className={`py-3 px-4 rounded-full text-left font-medium transition ${step === i + 1
                    ? "bg-[#373737] text-white"
                    : step > i + 1
                      ? "bg-gray-100 text-[#6B7280]"
                      : "text-[#9CA3AF]"
                  }`}
              >
                {i + 1}. {label}
              </div>
            ))}
          </div>
        </aside>

        {/* ZONE CENTRALE FIXE + FOND GRIS CLAIR */}
        <main className="flex-1 bg-gray-50 p-6 lg:p-12 overflow-y-auto"

        >


          <div className="max-w-6xl mx-auto bg-white p-8 rounded shadow-sm h-auto flex flex-col justify-between min-h-3/4">
            <div>
              <h2 className="text-2xl font-bold text-[#1F2937] mb-8 hidden lg:block">
                {steps[step - 1]}
              </h2>

              {/* ÉTAPES */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Surface habitable (m²)</label>
                    <input type="range" min={prices.base.surface.min} max={prices.base.surface.max} value={form.surface} onChange={e => setForm({ ...form, surface: +e.target.value })} className="w-full h-3 bg-gray-200 rounded-full cursor-pointer accent-[#373737]" />
                    <p className="text-right text-xl font-bold text-[#1F2937]">{form.surface} m²</p>
                  </div>
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Type de terrain *</label>
                    <select value={form.terrain} onChange={e => setForm({ ...form, terrain: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      {Object.entries(prices.terrain).map(([k, t]) => (
                        <option key={k} value={k}>{t.label} {t.price > 0 && `+${t.price.toLocaleString()} €`}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {Object.keys(prices.base.chambres).map(n => (
                      <button key={n} onClick={() => setForm({ ...form, chambres: n })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${form.chambres === n ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                        <p className="font-bold text-lg">{n}</p>
                        <p className="text-sm">chambres</p>
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Suite parentale *</label>
                    <select value={form.suiteParentale} onChange={e => setForm({ ...form, suiteParentale: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      <option value="aucune">Aucune</option>
                      <option value="standard">Standard (+12 000 €)</option>
                      <option value="luxe">Luxe (+25 000 €)</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <div className="grid grid-cols-3 gap-4">
                    {Object.keys(prices.base.sdb).map(n => (
                      <button key={n} onClick={() => setForm({ ...form, sdb: n })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${form.sdb === n ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                        <p className="font-bold text-lg">{n}</p>
                        <p className="text-sm">SDB</p>
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.doucheItalienne} onChange={e => setForm({ ...form, doucheItalienne: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" />
                    <span className="text-[#1F2937] font-medium">Douche à l’italienne (+2 000 €)</span>
                  </label>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-3 gap-6">
                    {Object.entries(prices.style).map(([k, s]) => (
                      <button key={k} onClick={() => setForm({ ...form, style: k })} className={`p-6 border-2 rounded cursor-pointer transition text-left text-[#1F2937] font-medium ${form.style === k ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                        <p className="font-bold text-lg">{s.label}</p>
                        <p className="text-sm">+{s.price.toLocaleString()} €</p>
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Façade *</label>
                    <select value={form.facade} onChange={e => setForm({ ...form, facade: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      <option value="bois">Bois (+10 000 €)</option>
                      <option value="enduit">Enduit (+5 000 €)</option>
                      <option value="mixte">Mixte (+7 500 €)</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-8">
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Niveau de finition *</label>
                    <select value={form.finition} onChange={e => setForm({ ...form, finition: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      {Object.entries(prices.finition).map(([k, f]) => (
                        <option key={k} value={k}>{f.label} {f.price > 0 && `+${f.price.toLocaleString()} €`}</option>
                      ))}
                    </select>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.parquetMassif} onChange={e => setForm({ ...form, parquetMassif: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" />
                    <span className="text-[#1F2937] font-medium">Parquet massif (+8 000 €)</span>
                  </label>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6">
                    {Object.entries(prices.toit).map(([k, t]) => (
                      <button key={k} onClick={() => setForm({ ...form, toit: k, options: [] })} className={`p-6 border-2 rounded cursor-pointer transition text-left text-[#1F2937] font-medium ${form.toit === k ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                        <p className="font-bold text-lg">{t.label}</p>
                        <p className="text-sm">+{t.price.toLocaleString()} €</p>
                      </button>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.velux} onChange={e => setForm({ ...form, velux: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" />
                      <span className="text-[#1F2937] font-medium">Velux (+1 500 €)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.panneauxSolaires} onChange={e => setForm({ ...form, panneauxSolaires: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" />
                      <span className="text-[#1F2937] font-medium">Panneaux solaires (+12 000 €)</span>
                    </label>
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <button onClick={() => setForm({ ...form, garage: false })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${!form.garage ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}><p className="font-bold text-lg">Sans garage</p></button>
                    <button onClick={() => setForm({ ...form, garage: true })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${form.garage ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}><p className="font-bold text-lg">Avec garage</p><p className="text-sm">+{prices.options.garage.price.toLocaleString()} €</p></button>
                  </div>
                  {form.garage && (
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.porteMotorisee} onChange={e => setForm({ ...form, porteMotorisee: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" /><span className="text-[#1F2937] font-medium">Porte motorisée (+2 500 €)</span></label>
                      <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.prise220v} onChange={e => setForm({ ...form, prise220v: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" /><span className="text-[#1F2937] font-medium">Prise 220V (+800 €)</span></label>
                    </div>
                  )}
                </div>
              )}

              {step === 8 && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <button onClick={() => setForm({ ...form, domotique: false })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${!form.domotique ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}><p className="font-bold text-lg">Sans domotique</p></button>
                    <button onClick={() => setForm({ ...form, domotique: true })} className={`p-6 border-2 rounded cursor-pointer transition text-[#1F2937] font-medium ${form.domotique ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}><p className="font-bold text-lg">Domotique complète</p><p className="text-sm">+{prices.options.domotique.price.toLocaleString()} €</p></button>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.voletsElectriques} onChange={e => setForm({ ...form, voletsElectriques: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" />
                    <span className="text-[#1F2937] font-medium">Volets roulants électriques (+6 000 €)</span>
                  </label>
                </div>
              )}

              {step === 9 && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6">
                    {Object.entries(prices.isolation).map(([k, i]) => (
                      <button key={k} onClick={() => setForm({ ...form, isolation: k })} className={`p-6 border-2 rounded cursor-pointer transition text-left text-[#1F2937] font-medium ${form.isolation === k ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                        <p className="font-bold text-lg">{i.label}</p>
                        <p className="text-sm">+{i.price.toLocaleString()} €</p>
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Niveau RE2020 *</label>
                    <select value={form.re2020} onChange={e => setForm({ ...form, re2020: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      {Object.entries(prices.re2020).map(([k, r]) => (
                        <option key={k} value={k}>{r.label} {r.price > 0 && `+${r.price.toLocaleString()} €`}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 10 && (
                <div className="grid sm:grid-cols-2 gap-6">
                  {Object.entries(prices.chauffage).map(([k, c]) => (
                    <button key={k} onClick={() => setForm({ ...form, chauffage: k })} className={`p-6 border-2 rounded cursor-pointer transition text-left text-[#1F2937] font-medium ${form.chauffage === k ? "border-[#373737] bg-[#373737] text-white" : "border-gray-300 bg-white hover:border-[#373737]"}`}>
                      <p className="font-bold text-lg">{c.label}</p>
                      <p className="text-sm">+{c.price.toLocaleString()} €</p>
                    </button>
                  ))}
                </div>
              )}

              {step === 11 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-medium text-[#1F2937]">Terrasse</label>
                    <select value={form.terrasse} onChange={e => setForm({ ...form, terrasse: e.target.value })} className="w-full p-4 border border-gray-300 rounded text-[#1F2937] font-medium focus:ring-2 focus:ring-[#373737]">
                      <option value="aucune">Aucune</option>
                      <option value="bois">Bois 20m² (+8 000 €)</option>
                      <option value="composite">Composite 20m² (+12 000 €)</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.pergola} onChange={e => setForm({ ...form, pergola: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" /><span className="text-[#1F2937] font-medium">Pergola (+5 000 €)</span></label>
                  <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.piscine} onChange={e => setForm({ ...form, piscine: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" /><span className="text-[#1F2937] font-medium">Piscine (+35 000 €)</span></label>
                  <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.jardinPaysage} onChange={e => setForm({ ...form, jardinPaysage: e.target.checked })} className="w-5 h-5 text-[#373737] rounded" /><span className="text-[#1F2937] font-medium">Jardin paysagé (+7 000 €)</span></label>
                </div>
              )}

              {step === 12 && (
                <div className="space-y-8 text-left">

                  {/* GRILLE 1-3 COLONNES */}
                  <div className="grid md:grid-cols-3 gap-8">

                    {/* COLONNE 1 */}
                    <div className="space-y-6">

                      {/* 1. Surface & Terrain */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">1. Surface & Terrain</p>
                        <p className="text-lg pl-4 text-stone-500">• Surface : <strong>{form.surface} m²</strong></p>
                        <p className="text-lg pl-4 text-stone-500">• Terrain : <strong>{prices.terrain[form.terrain].label}</strong></p>
                      </div>

                      {/* 2. Chambres & Suite */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">2. Chambres & Suite</p>
                        <p className="text-lg pl-4 text-stone-500">• Chambres : <strong>{form.chambres}</strong></p>
                        {form.suiteParentale !== "aucune" && (
                          <p className="text-lg pl-4 text-stone-500">• Suite : <strong>{form.suiteParentale === "standard" ? "Standard" : "Luxe"}</strong></p>
                        )}
                      </div>

                      {/* 3. Salles de bain */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">3. Salles de bain</p>
                        <p className="text-lg pl-4 text-stone-500">• Nombre : <strong>{form.sdb} SDB</strong></p>
                        {form.doucheItalienne && (
                          <p className="text-lg pl-4 text-stone-500">• Option : <strong>Douche à l’italienne</strong></p>
                        )}
                      </div>

                      {/* 4. Style & Façade */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">4. Style & Façade</p>
                        <p className="text-lg pl-4 text-stone-500">• Style : <strong>{prices.style[form.style].label}</strong></p>
                        <p className="text-lg pl-4 text-stone-500">• Façade : <strong>{form.facade}</strong></p>
                      </div>

                    </div>

                    {/* COLONNE 2 */}
                    <div className="space-y-6">

                      {/* 5. Finition */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">5. Finition</p>
                        <p className="text-lg pl-4 text-stone-500">• Niveau : <strong>{prices.finition[form.finition].label}</strong></p>
                        {form.parquetMassif && (
                          <p className="text-lg pl-4 text-stone-500">• Option : <strong>Parquet massif</strong></p>
                        )}
                      </div>

                      {/* 6. Toit */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">6. Toit</p>
                        <p className="text-lg pl-4 text-stone-500">• Type : <strong>{prices.toit[form.toit].label}</strong></p>
                        {form.velux && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Velux</strong></p>}
                        {form.panneauxSolaires && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Panneaux solaires</strong></p>}
                        {form.options.length > 0 && form.toit === "plat" && (
                          <p className="text-lg pl-4 text-stone-500">• Toit plat : <strong>{form.options.map(o => prices.options[o].label).join(", ")}</strong></p>
                        )}
                      </div>

                      {/* 7. Garage */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">7. Garage</p>
                        <p className="text-lg pl-4 text-stone-500">• Présence : <strong>{form.garage ? "Oui" : "Non"}</strong></p>
                        {form.garage && (
                          <>
                            {form.porteMotorisee && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Porte motorisée</strong></p>}
                            {form.prise220v && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Prise 220V</strong></p>}
                          </>
                        )}
                      </div>

                      {/* 8. Domotique */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">8. Domotique</p>
                        <p className="text-lg pl-4 text-stone-500">• Système : <strong>{form.domotique ? "Oui" : "Non"}</strong></p>
                        {form.voletsElectriques && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Volets électriques</strong></p>}
                      </div>

                    </div>

                    {/* COLONNE 3 */}
                    <div className="space-y-6">

                      {/* 9. Isolation & RE2020 */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">9. Isolation & RE2020</p>
                        <p className="text-lg pl-4 text-stone-500">• Isolation : <strong>{prices.isolation[form.isolation].label}</strong></p>
                        <p className="text-lg pl-4 text-stone-500">• RE2020 : <strong>{prices.re2020[form.re2020].label}</strong></p>
                      </div>

                      {/* 10. Chauffage */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">10. Chauffage</p>
                        <p className="text-lg pl-4 text-stone-500">• Système : <strong>{prices.chauffage[form.chauffage].label}</strong></p>
                      </div>

                      {/* 11. Extérieur */}
                      <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-[#1F2937] mb-2">11. Extérieur</p>
                        {form.terrasse !== "aucune" && (
                          <p className="text-lg pl-4 text-stone-500">• Terrasse : <strong>{form.terrasse === "bois" ? "Bois 20m²" : "Composite 20m²"}</strong></p>
                        )}
                        {form.pergola && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Pergola</strong></p>}
                        {form.piscine && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Piscine</strong></p>}
                        {form.jardinPaysage && <p className="text-lg pl-4 text-stone-500">• Option : <strong>Jardin paysagé</strong></p>}
                        {form.terrasse === "aucune" && !form.pergola && !form.piscine && !form.jardinPaysage && (
                          <p className="text-lg pl-4 text-stone-500">• Aucune option</p>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* TOTAL (pleine largeur) */}
                  <div className="border-t border-gray-300 pt-6 text-center md:text-right">
                    <p className="text-3xl font-bold text-[#1F2937]">Total HT : {total.toLocaleString()} €</p>
                    <p className="text-sm text-[#9CA3AF]">TVA 20% en fin de parcours</p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-end">
                      <Button text="Imprimer PDF" variant="primary" />
                      <Button text="Contacter" variant="outline" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* NAVIGATION + RECOMMENCER */}
            <div className="flex justify-between items-center mt-16">
              <div className="flex justify-between flex flex-col sm:flex-row justify-between items-center gap-4">
                {step > 1 && <Button text="← Précédent" variant="nav" onClick={prev} />}
                {step === 12 && <Button text="Recommencer" variant="nav" onClick={reset} />}
              </div>
              <div className="ml-auto">
                {step < 12 && <Button text="Suivant →" variant="nav" onClick={next} />}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}