"use client";

import Link from "next/link";
import { Clock, Tag, MapPin, ArrowRight } from "lucide-react";
import { latestAnnonces } from "../lib/mock-data";
import { useAnnonces } from "../context/AnnoncesContext";

export function AnnoncesRecentes() {
  const { annonces: userAnnonces } = useAnnonces();

  // Annonces utilisateur converties dans le même format d'affichage
  const userCards = userAnnonces.map((a) => ({
    id: a.id,
    title: a.title,
    price: a.price,
    city: a.city,
    image: a.images?.[0] ?? "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500&h=400&fit=crop",
    date: a.date,
    isNew: true,
  }));

  const mockCards = latestAnnonces.map((a) => ({
    id: a.id,
    title: a.title,
    price: a.price,
    city: a.city,
    image: a.image,
    date: a.date,
    isNew: false,
  }));

  const allCards = [...userCards, ...mockCards];

  return (
    <section className="py-14 md:py-20 bg-[#F6F6F6]">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* En-tête */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-[#FF6E14] font-bold text-sm mb-1">
              <Clock className="w-4 h-4" />
              Mises en ligne récemment
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#2B2B2B]">
              Dernières annonces
              {userAnnonces.length > 0 && (
                <span className="ml-3 inline-block bg-[#FF6E14] text-white text-sm font-bold px-3 py-1 rounded-full align-middle">
                  +{userAnnonces.length} nouvelle{userAnnonces.length > 1 ? "s" : ""}
                </span>
              )}
            </h2>
          </div>
          <Link
            href="/annonces"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#FF6E14] hover:underline"
          >
            Voir toutes les annonces
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {allCards.map((annonce) => (
            <Link
              href={`/annonce/${annonce.id}`}
              key={annonce.id}
              className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E5E5E5] hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={annonce.image}
                  alt={annonce.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                {annonce.isNew && (
                  <div className="absolute top-2 left-2 bg-[#16a34a] text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                    Nouveau
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-[16px] text-[#2B2B2B] line-clamp-2 mb-2 leading-snug">
                  {annonce.title}
                </h3>
                <div className="text-[22px] font-extrabold text-[#FF6E14] mb-3">
                  {annonce.price} €
                </div>
                <div className="flex-grow" />
                <div className="flex items-center justify-between text-[12px] text-[#6B6B6B] pt-3 border-t border-[#E5E5E5]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {annonce.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3 shrink-0" />
                    {annonce.date}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Lien mobile */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/annonces"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6E14] border border-[#FF6E14] px-5 py-2 rounded-lg hover:bg-[#FF6E14] hover:text-white transition-colors"
          >
            Voir toutes les annonces
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
