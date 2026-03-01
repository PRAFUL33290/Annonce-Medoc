"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, PlusCircle, User, LayoutDashboard } from "lucide-react";
import { topAnnonces, latestAnnonces } from "../lib/mock-data";
import { useAnnonces } from "../context/AnnoncesContext";
import { supabase } from "../lib/supabase";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export function Header() {
  const { openModal, annonces: userAnnonces } = useAnnonces();
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setAuthUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);
  const allAnnonces = [...userAnnonces.map(a => ({ title: a.title, price: a.price, city: a.city })), ...topAnnonces, ...latestAnnonces];
  const marqueeText = allAnnonces
    .map(a => `🔸 ${a.title} — ${a.price} € — ${a.city}`)
    .join("     ");

  return (
    <header className="bg-white border-b border-[#E5E5E5] sticky top-0 z-50">
      {/* Marquee Banner - Dernières annonces */}
      <div className="bg-[#2B2B2B] text-white text-sm py-1.5 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[marquee_40s_linear_infinite]">
          <span className="inline-block">
            {marqueeText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{marqueeText}
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 w-full">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-[#FF6E14] font-bold text-xl md:text-2xl tracking-tight">
              annonces-medoc.fr
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative">
            <input 
              type="text" 
              placeholder="Que recherchez-vous dans le Médoc ?" 
              className="w-full h-10 pl-4 pr-12 rounded-lg bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B]"
            />
            <button className="absolute right-0 top-0 h-10 w-12 flex items-center justify-center bg-[#FF6E14] text-white rounded-r-lg hover:bg-[#e55e00] transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <button onClick={openModal} className="hidden md:flex items-center gap-2 bg-[#FF6E14] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#e55e00] transition-colors cursor-pointer">
              <PlusCircle className="w-5 h-5" />
              <span>Déposer une annonce</span>
            </button>
            
            {authUser ? (
              <Link href="/dashboard" className="flex items-center gap-2 text-[#2B2B2B] hover:text-[#FF6E14] px-2 py-2 transition-colors">
                <div className="w-7 h-7 rounded-full bg-[#FF6E14] flex items-center justify-center text-white text-xs font-bold">
                  {authUser.email?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline font-medium">Mon espace</span>
              </Link>
            ) : (
              <Link href="/login" className="flex items-center gap-2 text-[#2B2B2B] hover:text-[#FF6E14] px-2 py-2 transition-colors">
                <User className="w-6 h-6" />
                <span className="hidden sm:inline font-medium">Se connecter</span>
              </Link>
            )}
          </div>
        </div>

      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden border-t border-[#E5E5E5] p-2 bg-[#F6F6F6]">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Que recherchez-vous ?" 
            className="w-full h-10 pl-4 pr-12 rounded-lg bg-white border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14]"
          />
          <button className="absolute right-0 top-0 h-10 w-12 flex items-center justify-center bg-[#FF6E14] text-white rounded-r-lg">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
