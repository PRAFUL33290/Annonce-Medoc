"use client";

import { useState, useRef } from "react";
import { X, ImagePlus, Trash2, MapPin, User, Phone, Tag, AlignLeft, Euro, ChevronDown, Zap, Star, TrendingUp, Clock, Shield, Rocket } from "lucide-react";
import { useAnnonces } from "../context/AnnoncesContext";
import { categories, cities } from "../lib/mock-data";

type BoostId = "remontee" | "urgent" | "avance" | "boost7" | "boost30" | "pack" | "premium" | "";

const BOOSTS: { id: BoostId; label: string; desc: string; price: number; badge?: string; icon: React.ReactNode }[] = [
  { id: "remontee",  label: "Remonter en tête",       desc: "Repasse en haut des résultats",           price: 1.50, icon: <TrendingUp className="w-4 h-4" /> },
  { id: "urgent",   label: "Annonce urgente",        desc: "Badge URGENT visible sur votre annonce",  price: 2,    icon: <Clock className="w-4 h-4" /> },
  { id: "avance",   label: "Mise en avant",          desc: "Priorité sur la page catégorie",          price: 3,    icon: <Star className="w-4 h-4" /> },
  { id: "boost7",   label: "Booster 7 jours",        desc: "Visibilité renforcée 7 jours",            price: 5,    icon: <Zap className="w-4 h-4" /> },
  { id: "boost30",  label: "Booster 30 jours",       desc: "Visibilité renforcée 30 jours",           price: 9,    icon: <Zap className="w-4 h-4" /> },
  { id: "pack",     label: "Pack Boost Médoc",        desc: "Tête + Urgent + Mise en avant — tout-en-un", price: 7, badge: "Économisez 0,50 €", icon: <Rocket className="w-4 h-4" /> },
  { id: "premium",  label: "Annonce Premium",        desc: "Haut de page accueil · 3 places max",     price: 10,   badge: "Exclusif", icon: <Shield className="w-4 h-4" /> },
];

export function DeposerModal() {
  const { isModalOpen, closeModal, addAnnonce } = useAnnonces();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [boostOption, setBoostOption] = useState<BoostId>("");

  if (!isModalOpen) return null;

  const handleImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const remaining = 5 - images.length;
    const toProcess = Array.from(files).slice(0, remaining);

    toProcess.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setImages(prev => {
            if (prev.length >= 5) return prev;
            return [...prev, ev.target!.result as string];
          });
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) { setError("Veuillez entrer un titre"); return; }
    if (!description.trim()) { setError("Veuillez entrer une description"); return; }
    if (!price.trim() || isNaN(Number(price))) { setError("Veuillez entrer un prix valide"); return; }
    if (!city) { setError("Veuillez choisir une commune"); return; }
    if (!category) { setError("Veuillez choisir une catégorie"); return; }
    if (!sellerName.trim()) { setError("Veuillez entrer votre nom"); return; }
    if (!sellerPhone.trim()) { setError("Veuillez entrer votre numéro de téléphone"); return; }

    addAnnonce({
      title: title.trim(),
      description: description.trim(),
      price: Number(price),
      city,
      category,
      sellerName: sellerName.trim(),
      sellerPhone: sellerPhone.trim(),
      images: images.length > 0 ? images : ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop"],
    });

    // Reset
    setTitle("");
    setDescription("");
    setPrice("");
    setCity("");
    setCategory("");
    setSellerName("");
    setSellerPhone("");
    setImages([]);
    setBoostOption("");
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-[fadeSlideUp_0.3s_ease-out_both]">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E5E5E5] px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div>
            <h2 className="text-xl font-bold text-[#2B2B2B]">Déposer une annonce</h2>
            <p className="text-sm text-[#6B6B6B]">C&apos;est gratuit et rapide !</p>
          </div>
          <button onClick={closeModal} className="w-10 h-10 rounded-full bg-[#F6F6F6] hover:bg-[#E5E5E5] flex items-center justify-center transition-colors">
            <X className="w-5 h-5 text-[#2B2B2B]" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">

          {/* Photos */}
          <div>
            <label className="block font-semibold text-[#2B2B2B] mb-2">
              Photos <span className="text-[#6B6B6B] font-normal text-sm">({images.length}/5)</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-[#E5E5E5] group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                  >
                    <Trash2 className="w-5 h-5 text-white" />
                  </button>
                </div>
              ))}
              {images.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-24 h-24 rounded-xl border-2 border-dashed border-[#E5E5E5] hover:border-[#FF6E14] flex flex-col items-center justify-center text-[#6B6B6B] hover:text-[#FF6E14] transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-6 h-6 mb-1" />
                  <span className="text-xs">Ajouter</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageAdd}
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block font-semibold text-[#2B2B2B] mb-2">
              <Tag className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
              Titre de l&apos;annonce
            </label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Ex : Vélo électrique très bon état"
              className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-[#2B2B2B] mb-2">
              <AlignLeft className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
              Description
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Décrivez votre article en détail : état, dimensions, raison de la vente…"
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B] resize-none"
            />
          </div>

          {/* Price + Category row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#2B2B2B] mb-2">
                <Euro className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
                Prix (€)
              </label>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(e.target.value)}
                placeholder="0"
                min="0"
                className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#2B2B2B] mb-2">
                <ChevronDown className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
                Catégorie
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] text-[#2B2B2B] appearance-none cursor-pointer"
              >
                <option value="">Choisir…</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block font-semibold text-[#2B2B2B] mb-2">
              <MapPin className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
              Lieu de l&apos;article
            </label>
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] text-[#2B2B2B] appearance-none cursor-pointer"
            >
              <option value="">Choisir une commune…</option>
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Seller info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#2B2B2B] mb-2">
                <User className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
                Votre nom
              </label>
              <input
                type="text"
                value={sellerName}
                onChange={e => setSellerName(e.target.value)}
                placeholder="Jean Dupont"
                className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#2B2B2B] mb-2">
                <Phone className="w-4 h-4 inline mr-2 mb-0.5 text-[#FF6E14]" />
                Téléphone
              </label>
              <input
                type="tel"
                value={sellerPhone}
                onChange={e => setSellerPhone(e.target.value)}
                placeholder="06 12 34 56 78"
                className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B]"
              />
            </div>
          </div>

          {/* ── SECTION BOOST ─────────────────────────────── */}
          <div className="rounded-2xl border-2 border-[#FF6E14]/30 bg-[#FFF9F5] p-5 space-y-4">
            {/* Accroche */}
            <div className="flex items-start gap-3">
              <div className="bg-[#FF6E14] rounded-xl p-2 shrink-0">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#2B2B2B] text-base leading-tight">Boostez votre annonce</p>
                <p className="text-sm text-[#6B6B6B] mt-0.5">
                  Les annonces boostées sont vues <strong className="text-[#FF6E14]">5× plus</strong> que les autres. C&apos;est moins cher que Leboncoin.
                </p>
              </div>
            </div>

            {/* Grille options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BOOSTS.map(b => {
                const active = boostOption === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBoostOption(active ? "" : b.id)}
                    className={`relative flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                      active
                        ? "border-[#FF6E14] bg-white shadow-sm"
                        : "border-[#E5E5E5] bg-white hover:border-[#FF6E14]/50"
                    } ${ (b.id === "pack" || b.id === "premium") ? "sm:col-span-2" : "" }`}
                  >
                    {/* Icône */}
                    <span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                      active ? "bg-[#FF6E14] text-white" : "bg-[#F6F6F6] text-[#6B6B6B]"
                    }`}>{b.icon}</span>

                    {/* Texte */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#2B2B2B] leading-tight">{b.label}</span>
                        {b.badge && (
                          <span className="text-[10px] font-bold bg-[#FF6E14] text-white px-1.5 py-0.5 rounded-full leading-none shrink-0">
                            {b.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#6B6B6B] mt-0.5 leading-tight">{b.desc}</p>
                    </div>

                    {/* Prix */}
                    <span className={`shrink-0 text-sm font-extrabold ${ active ? "text-[#FF6E14]" : "text-[#2B2B2B]" }`}>
                      {b.price % 1 === 0 ? b.price : b.price.toFixed(2)} €
                    </span>

                    {/* Check */}
                    {active && (
                      <span className="absolute top-2 right-2 w-4 h-4 bg-[#FF6E14] rounded-full flex items-center justify-center">
                        <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                          <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Stripe note */}
            <div className="flex items-center justify-center gap-2 text-xs text-[#6B6B6B]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              Paiement sécurisé via <strong className="text-[#635BFF]">&nbsp;Stripe</strong> — disponible prochainement
            </div>
          </div>
          {/* ───────────────────────────────────────────────── */}

          {/* Error */}
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-14 bg-[#FF6E14] hover:bg-[#e55e00] text-white font-bold text-lg rounded-xl transition-colors shadow-lg shadow-[#FF6E14]/20 flex items-center justify-center gap-2"
          >
            {boostOption ? (
              <>
                <Zap className="w-5 h-5" />
                Publier + Booster ({BOOSTS.find(b => b.id === boostOption)?.price.toFixed(2)} €)
              </>
            ) : (
              "Publier mon annonce gratuitement"
            )}
          </button>

          <p className="text-center text-xs text-[#6B6B6B]">
            En publiant, vous acceptez nos conditions générales d&apos;utilisation.
          </p>
        </form>
      </div>
    </div>
  );
}
