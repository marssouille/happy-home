// src/app/contact/page.tsx
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { style } from "@/lib/theme";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  const [status, setStatus] = useState("");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Envoi en cours...");

    emailjs
      .sendForm(
        "service_34b41qb",
        "template_0c5jjbc",
        e.currentTarget,
        "sN51BaI2ibaZMqroO"
      )
      .then(() => {
        setStatus("Message envoyé avec succès !");
        (e.target as HTMLFormElement).reset();
      })
      .catch(() => setStatus("Erreur, veuillez réessayer."));
  };

  return (
    <div
      className="pt-24 pb-20 px-6 min-h-screen bg-[#F8FAFC] relative overflow-hidden "
      // style={{
      //   backgroundImage: "url('https://images.unsplash.com/photo-1717609208395-e94cbea70fc2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774')",
      //   backgroundAttachment: 'fixed',
      //   backgroundPosition: 'center',
      //   backgroundSize: 'cover',
      //   backgroundRepeat: 'no-repeat',
      // }}
    >
      {/* Overlay sombre */}
      {/* <div className="absolute inset-0 bg-black/40" /> */}

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className={`${style.fontTitle} text-center mb-4 text-[#2D6A4F]`}>
          Contactez-nous
        </h1>
        <p className="text-center text-[#94A3B8] text-lg mb-16 max-w-3xl mx-auto">
          Une question ? Un projet ? On vous répond en 24h.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* À PROPOS */}
          <div className="bg-white p-8 rounded shadow-md">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">À propos</h2>
            <p className="text-[#94A3B8] mb-4">
              <strong className="text-[#2D6A4F]">HAPPY HOME</strong> construit des maisons en ossature bois depuis 2015.
            </p>
            <p className="text-[#94A3B8]">
              Ateliers en Roumanie • Livraison France entière.
            </p>
          </div>

          {/* FORMULAIRE */}
          <div className="bg-white p-8 rounded shadow-md">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">Envoyez un message</h2>
            <form onSubmit={sendEmail} className="space-y-4">
              <input
                name="nom"
                type="text"
                placeholder="Votre nom"
                required
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition"
              />
              <input
                name="prenom"
                type="text"
                placeholder="Votre prénom"
                required
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition"
              />
              <input
                name="email"
                type="email"
                placeholder="Votre email"
                required
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition"
              />
              <input
                name="telephone"
                type="tel"
                placeholder="Votre téléphone"
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition"
              />
              <input
                name="objet"
                type="text"
                placeholder="Objet de votre message"
                required
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition"
              />
              <textarea
                name="message"
                placeholder="Votre message"
                rows={5}
                required
                className="w-full p-4 border border-gray-200 rounded focus:outline-none focus:border-[#2D6A4F] transition resize-none"
              />
              <Button text="Envoyer le message" variant="accent" />
              {status && (
                <p className={`text-center mt-4 font-medium ${status.includes("succès") ? "text-green-600" : status.includes("Erreur") ? "text-red-600" : "text-[#94A3B8]"}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* MAPS */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 text-center">Où nous trouver</h2>
          <div className="h-96 rounded overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d279477.4947743817!2d2.3812273242513053!3d48.9125330404362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e60d51c4426e4f%3A0x125c1f71e91e6f62!2zc29jacOpdMOpIEhBUFBZIEhPTUU!5e1!3m2!1sfr!2sfr!4v1761601074102!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-center text-[#94A3B8] mt-4">
            Société HAPPY HOME • 12 Bd de Vincennes • 94120 Fontenay-sous-Bois
          </p>
        </div>
      </div>
    </div>
  );
}