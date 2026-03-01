"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check } from "lucide-react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  }

  function refuse() {
    localStorage.setItem("cookie-consent", "refused");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[999] md:bottom-6 md:left-6 md:right-auto md:max-w-[480px]">
      <div className="bg-white border border-[#E5E5E5] shadow-2xl rounded-t-2xl md:rounded-2xl p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="bg-[#FF6E14]/10 rounded-xl p-2 shrink-0">
            <Cookie className="w-5 h-5 text-[#FF6E14]" />
          </div>
          <div>
            <h2 className="font-bold text-[#2B2B2B] text-base leading-tight">
              Vos données personnelles
            </h2>
            <p className="text-xs text-[#6B6B6B] mt-0.5">annonces-medoc.fr</p>
          </div>
          <button
            onClick={refuse}
            className="ml-auto text-[#6B6B6B] hover:text-[#2B2B2B] shrink-0"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Texte */}
        <p className="text-sm text-[#6B6B6B] leading-relaxed mb-3">
          Nous utilisons des cookies et traitons vos données personnelles pour{" "}
          <strong className="text-[#2B2B2B]">faire fonctionner le service</strong>{" "}
          de dépôt et de consultation d'annonces, gérer votre compte et assurer
          la messagerie entre utilisateurs.
        </p>

        {/* Détails */}
        {showDetails && (
          <div className="bg-[#F6F6F6] rounded-xl p-3 mb-3 text-xs text-[#6B6B6B] space-y-2">
            <div className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
              <span><strong className="text-[#2B2B2B]">Cookies essentiels</strong> — authentification, session utilisateur (obligatoires, non désactivables)</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
              <span><strong className="text-[#2B2B2B]">Données de compte</strong> — email, nom d'affichage, annonces déposées, messages</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#6B6B6B] mt-0.5 shrink-0" />
              <span><strong className="text-[#2B2B2B]">Cookies analytiques</strong> — statistiques de consultation anonymes (optionnels)</span>
            </div>
            <p className="pt-1">
              Base légale : exécution du contrat (service) et intérêt légitime (sécurité). Données hébergées en Europe (Supabase / Hostinger).
            </p>
          </div>
        )}

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs text-[#FF6E14] underline hover:no-underline mb-4 block"
        >
          {showDetails ? "Masquer les détails" : "En savoir plus"}
        </button>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={refuse}
            className="flex-1 py-2.5 px-4 rounded-xl border border-[#E5E5E5] text-sm font-semibold text-[#6B6B6B] hover:border-[#2B2B2B] hover:text-[#2B2B2B] transition-colors"
          >
            Refuser
          </button>
          <button
            onClick={accept}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#FF6E14] text-white text-sm font-semibold hover:bg-[#e55e00] transition-colors"
          >
            Accepter
          </button>
        </div>

        <p className="text-[10px] text-[#6B6B6B] text-center mt-3 leading-relaxed">
          En continuant à naviguer, vous acceptez les cookies essentiels.{" "}
          <Link href="/mentions-legales" className="underline hover:text-[#FF6E14]">Mentions légales</Link>{" "}
          •{" "}
          <Link href="/confidentialite" className="underline hover:text-[#FF6E14]">Politique de confidentialité</Link>
        </p>
      </div>
    </div>
  );
}
