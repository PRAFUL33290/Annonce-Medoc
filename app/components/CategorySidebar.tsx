"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ChevronDown, LayoutGrid } from "lucide-react";

const sidebarCategories = [
  {
    id: "immobilier",
    name: "Immobilier",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    id: "vehicules",
    name: "Véhicules",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M5 17h14M5 17a2 2 0 01-2-2v-3l2-5h10l2 5v3a2 2 0 01-2 2M5 17a2 2 0 002 2h0a2 2 0 002-2M15 17a2 2 0 002 2h0a2 2 0 002-2" />
        <circle cx="7.5" cy="17" r="0.5" fill="currentColor" />
        <circle cx="16.5" cy="17" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "maison",
    name: "Maison & Jardin",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="8" width="18" height="12" rx="1" />
        <path d="M7 8V6a2 2 0 012-2h6a2 2 0 012 2v2" />
        <path d="M12 12v4M10 14h4" />
      </svg>
    ),
  },
  {
    id: "multimedia",
    name: "Multimédia",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    id: "mode",
    name: "Mode",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M6.5 2H12l-1.5 5H6L4 12h4.5l-1 10L18 8h-5l1.5-6H9" />
      </svg>
    ),
  },
  {
    id: "loisirs",
    name: "Loisirs",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "emploi",
    name: "Emploi",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <path d="M12 12h.01" />
      </svg>
    ),
  },
  {
    id: "services",
    name: "Services",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: "enfants",
    name: "Enfants",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 00-16 0" />
      </svg>
    ),
  },
  {
    id: "animaux",
    name: "Animaux",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 21c-1.5 0-5-2.5-5-7.5S8.5 6 12 3c3.5 3 5 5.5 5 10.5S13.5 21 12 21z" />
        <path d="M5 8c1-1 2.5-.5 3 .5" />
        <path d="M19 8c-1-1-2.5-.5-3 .5" />
        <circle cx="9" cy="12" r="0.5" fill="currentColor" />
        <circle cx="15" cy="12" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "electromenager",
    name: "Électroménager",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <circle cx="12" cy="14" r="4" />
        <line x1="8" y1="6" x2="8.01" y2="6" strokeWidth="2" />
        <line x1="12" y1="6" x2="16" y2="6" />
      </svg>
    ),
  },
];

export function CategorySidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="hidden md:block w-[260px] shrink-0">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-[#FF6E14] text-white font-bold px-4 py-3 rounded-t-xl"
      >
        <span className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5" />
          CATÉGORIES
        </span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "" : "-rotate-90"}`} />
      </button>

      {/* List */}
      <div className={`bg-white border border-t-0 border-[#E5E5E5] rounded-b-xl overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="py-1">
          {sidebarCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/annonces?categorie=${cat.id}`}
              className={`flex items-center justify-between px-4 py-3 text-sm transition-all duration-200 border-l-3 ${
                hoveredId === cat.id
                  ? "bg-[#FFF5EF] text-[#FF6E14] border-l-[#FF6E14]"
                  : "text-[#2B2B2B] border-l-transparent hover:bg-[#FFF5EF] hover:text-[#FF6E14]"
              }`}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <span className="flex items-center gap-3">
                <span className={`transition-colors duration-200 ${hoveredId === cat.id ? "text-[#FF6E14]" : "text-[#6B6B6B]"}`}>
                  {cat.svg}
                </span>
                <span className="font-medium">{cat.name}</span>
              </span>
              <ChevronRight className={`w-4 h-4 transition-all duration-200 ${hoveredId === cat.id ? "text-[#FF6E14] translate-x-0.5" : "text-[#E5E5E5]"}`} />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
