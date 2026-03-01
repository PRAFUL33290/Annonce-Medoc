"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, X, PackageOpen } from "lucide-react";
import { cities, topAnnonces, latestAnnonces } from "../lib/mock-data";

const ALL_ANNONCES = [...topAnnonces, ...latestAnnonces];

type Sort = "recent" | "price_asc" | "price_desc";

// ── Catégories avec icônes SVG ───────────────────────────────
const CATEGORIES = [
  {
    id: "immobilier", name: "Immobilier",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" /><path d="M9 21V12h6v9" /></svg>,
  },
  {
    id: "vehicules", name: "Véhicules",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M5 17h14M5 17a2 2 0 01-2-2v-3l2-5h10l2 5v3a2 2 0 01-2 2M5 17a2 2 0 002 2h0a2 2 0 002-2M15 17a2 2 0 002 2h0a2 2 0 002-2" /><circle cx="7.5" cy="17" r="0.5" fill="currentColor" /><circle cx="16.5" cy="17" r="0.5" fill="currentColor" /></svg>,
  },
  {
    id: "maison", name: "Maison & Jardin",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="8" width="18" height="12" rx="1" /><path d="M7 8V6a2 2 0 012-2h6a2 2 0 012 2v2" /><path d="M12 12v4M10 14h4" /></svg>,
  },
  {
    id: "multimedia", name: "Multimédia",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
  },
  {
    id: "emploi", name: "Emploi",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" /></svg>,
  },
  {
    id: "services", name: "Services",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" /></svg>,
  },
  {
    id: "loisirs", name: "Loisirs",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" /><line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" /></svg>,
  },
  {
    id: "animaux", name: "Animaux",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 21c-1.5 0-5-2.5-5-7.5S8.5 6 12 3c3.5 3 5 5.5 5 10.5S13.5 21 12 21z" /><path d="M5 8c1-1 2.5-.5 3 .5" /><path d="M19 8c-1-1-2.5-.5-3 .5" /></svg>,
  },
  {
    id: "mode", name: "Mode",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M6.5 2H12l-1.5 5H6L4 12h4.5l-1 10L18 8h-5l1.5-6H9" /></svg>,
  },
  {
    id: "electromenager", name: "Électroménager",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="14" r="4" /><line x1="8" y1="6" x2="8.01" y2="6" strokeWidth="2" /><line x1="12" y1="6" x2="16" y2="6" /></svg>,
  },
  {
    id: "enfants", name: "Enfants",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 00-16 0" /></svg>,
  },
];

export default function AnnoncesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState<Sort>("recent");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...ALL_ANNONCES];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(a => a.title.toLowerCase().includes(q));
    }
    if (city) result = result.filter(a => a.city === city);
    if (priceMin !== "") result = result.filter(a => a.price >= Number(priceMin));
    if (priceMax !== "") result = result.filter(a => a.price <= Number(priceMax));
    if (sort === "price_asc") result.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
    return result;
  }, [search, city, priceMin, priceMax, sort]);

  function resetFilters() {
    setSearch(""); setCategory(""); setCity("");
    setPriceMin(""); setPriceMax(""); setSort("recent");
  }

  const hasActiveFilters = !!(search || category || city || priceMin || priceMax);

  return (
    <div className="bg-[#F6F6F6] min-h-screen pb-12">

      {/* Barre de recherche */}
      <div className="bg-white border-b border-[#E5E5E5] py-4 sticky top-16 z-40 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 flex gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-[#6B6B6B] w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher une annonce..."
              className="w-full h-10 pl-10 pr-10 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14]"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-2.5 text-[#6B6B6B] hover:text-[#FF6E14]">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="md:hidden flex items-center gap-2 h-10 px-4 bg-white border border-[#E5E5E5] rounded-lg font-medium text-[#2B2B2B] shrink-0"
          >
            Filtres {hasActiveFilters ? "•" : ""}
          </button>
        </div>

        {/* Filtres mobiles */}
        {mobileFiltersOpen && (
          <div className="md:hidden border-t border-[#E5E5E5] bg-white px-4 pt-5 pb-6 mt-3 space-y-5">
            <CategoriesGrid category={category} setCategory={setCategory} />
            <CityFilter city={city} setCity={setCity} />
            <PriceFilter priceMin={priceMin} priceMax={priceMax} setPriceMin={setPriceMin} setPriceMax={setPriceMax} />
            {hasActiveFilters && (
              <button onClick={resetFilters} className="w-full py-2.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl font-medium flex items-center justify-center gap-2">
                <X className="w-4 h-4" /> Réinitialiser
              </button>
            )}
          </div>
        )}
      </div>

      <div className="max-w-[1200px] mx-auto px-4 mt-6 flex flex-col md:flex-row gap-8">

        {/* Sidebar Desktop */}
        <aside className="hidden md:block w-[270px] shrink-0">
          <div className="bg-white rounded-xl border border-[#E5E5E5] p-5 sticky top-36 space-y-6">
            <h2 className="font-bold text-[#2B2B2B]">Filtres</h2>

            <CategoriesGrid category={category} setCategory={setCategory} />
            <CityFilter city={city} setCity={setCity} />
            <PriceFilter priceMin={priceMin} priceMax={priceMax} setPriceMin={setPriceMin} setPriceMax={setPriceMax} />

            {hasActiveFilters && (
              <button onClick={resetFilters} className="w-full py-2.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl font-medium flex items-center justify-center gap-2 text-sm">
                <X className="w-4 h-4" /> Réinitialiser les filtres
              </button>
            )}

            <p className="text-xs text-center text-[#6B6B6B]">
              {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
            </p>
          </div>
        </aside>

        {/* Résultats */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Barre résultats + tri */}
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-[#E5E5E5]">
            <h1 className="font-semibold text-[#2B2B2B]">
              <span className="text-[#FF6E14] font-bold">{filtered.length}</span>{" "}
              annonce{filtered.length > 1 ? "s" : ""} dans le Médoc
            </h1>
            <select
              value={sort}
              onChange={e => setSort(e.target.value as Sort)}
              className="hidden md:block text-sm border-none bg-transparent text-[#6B6B6B] font-medium focus:outline-none cursor-pointer"
            >
              <option value="recent">Plus récentes</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
            </select>
          </div>

          {/* Tags filtres actifs */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {search && <FilterTag label={`"${search}"`} onRemove={() => setSearch("")} />}
              {city && <FilterTag label={city} onRemove={() => setCity("")} />}
              {category && <FilterTag label={CATEGORIES.find(c => c.id === category)?.name ?? category} onRemove={() => setCategory("")} />}
              {(priceMin || priceMax) && (
                <FilterTag label={`${priceMin || "0"} – ${priceMax || "∞"} €`} onRemove={() => { setPriceMin(""); setPriceMax(""); }} />
              )}
            </div>
          )}

          {/* Grille ou vide */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E5E5] py-20 text-center">
              <div className="w-16 h-16 bg-[#F6F6F6] rounded-full flex items-center justify-center mx-auto mb-4">
                <PackageOpen className="w-7 h-7 text-[#6B6B6B]" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2B2B2B] mb-2">Aucune annonce</h2>
              <p className="text-sm text-[#6B6B6B] mb-5">Aucun résultat ne correspond à vos critères.</p>
              <button onClick={resetFilters}
                className="inline-flex items-center gap-2 border border-[#FF6E14] text-[#FF6E14] hover:bg-[#FF6E14] hover:text-white font-semibold px-5 py-2 rounded-xl transition-colors">
                <X className="w-4 h-4" /> Supprimer les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(annonce => (
                <Link href={`/annonce/${annonce.id}`} key={annonce.id}
                  className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E5E5E5] hover:shadow-md transition-shadow">
                  <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={annonce.image} alt={annonce.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                    {annonce.isBoosted && (
                      <div className="absolute top-2 left-2 bg-[#FF6E14] text-white text-xs font-bold px-2 py-1 rounded shadow-sm">À la une</div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-semibold text-[17px] text-[#2B2B2B] line-clamp-1 mb-1">{annonce.title}</h3>
                    <div className="text-[20px] font-bold text-[#FF6E14] mb-3">{annonce.price} €</div>
                    <div className="flex-grow" />
                    <div className="text-[13px] text-[#6B6B6B] flex items-center justify-between pt-3 border-t border-[#E5E5E5]">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{annonce.city}</span>
                      <span>{annonce.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Sous-composants STABLES (hors du composant parent) ────────

function CategoriesGrid({ category, setCategory }: { category: string; setCategory: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#2B2B2B] mb-3">Catégorie</label>
      <div className="grid grid-cols-3 gap-2">
        {CATEGORIES.map(cat => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setCategory(active ? "" : cat.id)}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-center transition-all text-xs font-medium ${
                active
                  ? "border-[#FF6E14] bg-[#FF6E14]/10 text-[#FF6E14]"
                  : "border-[#E5E5E5] bg-[#F6F6F6] text-[#6B6B6B] hover:border-[#FF6E14]/50 hover:text-[#FF6E14] hover:bg-[#FFF5EF]"
              }`}
            >
              <span className={active ? "text-[#FF6E14]" : "text-[#6B6B6B]"}>{cat.svg}</span>
              <span className="leading-tight">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CityFilter({ city, setCity }: { city: string; setCity: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Ville</label>
      <div className="relative">
        <MapPin className="absolute left-3 top-2.5 text-[#6B6B6B] w-4 h-4" />
        <select value={city} onChange={e => setCity(e.target.value)}
          className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] appearance-none cursor-pointer text-sm">
          <option value="">Le Médoc proche</option>
          {["Parempuyre","Le Pian-Médoc","Blanquefort","Ludon-Médoc","Le Taillan-Médoc","Macau","Arsac","Margaux-Cantenac","Soussans","Labarde"].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function PriceFilter({ priceMin, priceMax, setPriceMin, setPriceMax }: {
  priceMin: string; priceMax: string;
  setPriceMin: (v: string) => void; setPriceMax: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Prix (€)</label>
      <div className="flex gap-2 items-center">
        <input
          type="number"
          placeholder="Min"
          value={priceMin}
          min={0}
          onChange={e => setPriceMin(e.target.value)}
          className="w-full h-10 px-3 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] text-sm"
        />
        <span className="text-[#6B6B6B] shrink-0">—</span>
        <input
          type="number"
          placeholder="Max"
          value={priceMax}
          min={0}
          onChange={e => setPriceMax(e.target.value)}
          className="w-full h-10 px-3 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] text-sm"
        />
      </div>
    </div>
  );
}

function FilterTag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 bg-[#FF6E14]/10 text-[#FF6E14] text-xs font-semibold px-3 py-1 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:text-red-600 ml-1"><X className="w-3 h-3" /></button>
    </span>
  );
}
