"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Heart, User } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAnnonces } from "../context/AnnoncesContext";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export function BottomNav() {
  const pathname = usePathname();
  const { openModal } = useAnnonces();
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setAuthUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E5E5E5] safe-area-pb">
      <div className="flex items-end justify-around px-2 pb-2 pt-1 relative">

        {/* Accueil */}
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
            isActive("/") ? "text-[#FF6E14]" : "text-[#6B6B6B]"
          }`}
        >
          <Home className={`w-6 h-6 ${isActive("/") ? "fill-[#FF6E14] stroke-[#FF6E14]" : ""}`} />
          <span className="text-[10px] font-medium">Accueil</span>
        </Link>

        {/* Favoris */}
        <Link
          href="/annonces"
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
            isActive("/annonces") ? "text-[#FF6E14]" : "text-[#6B6B6B]"
          }`}
        >
          <Heart className={`w-6 h-6 ${isActive("/annonces") ? "fill-[#FF6E14] stroke-[#FF6E14]" : ""}`} />
          <span className="text-[10px] font-medium">Annonces</span>
        </Link>

        {/* Bouton + central */}
        <div className="flex flex-col items-center -mt-5">
          <button
            onClick={openModal}
            className="w-14 h-14 rounded-full bg-[#FF6E14] shadow-lg flex items-center justify-center hover:bg-[#e55e00] active:scale-95 transition-all border-4 border-white"
            aria-label="Déposer une annonce"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <span className="text-[10px] font-medium text-[#6B6B6B] mt-1">Déposer</span>
        </div>

        {/* Messages */}
        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
            isActive("/dashboard") && !authUser ? "text-[#FF6E14]" : isActive("/dashboard") ? "text-[#FF6E14]" : "text-[#6B6B6B]"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          <span className="text-[10px] font-medium">Messages</span>
        </Link>

        {/* Profil / Connexion */}
        {authUser ? (
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors text-[#6B6B6B]"
          >
            <div className="w-6 h-6 rounded-full bg-[#FF6E14] flex items-center justify-center text-white text-xs font-bold">
              {authUser.email?.charAt(0).toUpperCase()}
            </div>
            <span className="text-[10px] font-medium">Profil</span>
          </Link>
        ) : (
          <Link
            href="/login"
            className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
              isActive("/login") ? "text-[#FF6E14]" : "text-[#6B6B6B]"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">Connexion</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
