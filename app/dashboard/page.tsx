"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User, Mail, LogOut, PlusCircle, Eye, Trash2, CheckCircle, Clock,
  LayoutDashboard, Tag, Settings, Heart, Camera
} from "lucide-react";
import { Messagerie } from "../components/Messagerie";
import { supabase } from "../lib/supabase";
import { useAnnonces } from "../context/AnnoncesContext";
import type { User as SupabaseUser } from "@supabase/supabase-js";

type NavItem = "dashboard" | "annonces" | "favoris" | "messages" | "parametres";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeNav, setActiveNav] = useState<NavItem>("dashboard");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { annonces: userAnnonces, openModal } = useAnnonces();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/login");
      } else {
        setUser(data.user);
        // Récupérer l'avatar depuis les metadata
        const avatarPath = data.user.user_metadata?.avatar_url;
        if (avatarPath) setAvatarUrl(avatarPath);
      }
      setLoading(false);
    });
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  async function uploadAvatar(event: React.ChangeEvent<HTMLInputElement>) {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0 || !user) return;

      const file = event.target.files[0];
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      // Upload vers Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("profiles")
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Récupérer l'URL publique
      const { data } = supabase.storage.from("profiles").getPublicUrl(filePath);
      const publicUrl = data.publicUrl;

      // Mettre à jour les metadata de l'utilisateur
      await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      });

      setAvatarUrl(publicUrl);
    } catch (error) {
      console.error("Erreur upload:", error);
      alert("Erreur lors de l'upload de l'image");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#FF6E14]/30 border-t-[#FF6E14] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const email = user.email ?? "";
  const initiale = email.charAt(0).toUpperCase();
  const membre_depuis = new Date(user.created_at).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#F6F6F6] flex">
      
      {/* ────────────────────────────────────────────────────────────── */}
      {/* SIDEBAR GAUCHE */}
      {/* ────────────────────────────────────────────────────────────── */}
      <aside className="hidden lg:block w-72 bg-white border-r border-[#E5E5E5] sticky top-0 h-[calc(100vh-140px)]">
        <div className="p-6 space-y-6">
          
          {/* Profil */}
          <div className="text-center">
            <div className="relative inline-block mb-3">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FF6E14]"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FF6E14] to-[#FF8534] flex items-center justify-center text-white text-3xl font-extrabold">
                  {initiale}
                </div>
              )}
              
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="absolute bottom-0 right-0 w-7 h-7 bg-white border-2 border-[#FF6E14] rounded-full flex items-center justify-center text-[#FF6E14] hover:bg-[#FF6E14] hover:text-white transition-colors shadow-sm"
                title="Changer la photo"
              >
                {uploading ? (
                  <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={uploadAvatar}
                className="hidden"
              />
            </div>
            
            <h2 className="font-extrabold text-[#2B2B2B] truncate">{email}</h2>
            <div className="flex items-center justify-center gap-1 text-xs text-green-600 mt-1">
              <CheckCircle className="w-3 h-3" />
              <span>Compte vérifié</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            <NavButton
              active={activeNav === "dashboard"}
              icon={<LayoutDashboard className="w-4 h-4" />}
              label="Tableau de bord"
              onClick={() => setActiveNav("dashboard")}
            />
            <NavButton
              active={activeNav === "annonces"}
              icon={<Tag className="w-4 h-4" />}
              label="Mes annonces"
              badge={userAnnonces.length}
              onClick={() => setActiveNav("annonces")}
            />
            <NavButton
              active={activeNav === "favoris"}
              icon={<Heart className="w-4 h-4" />}
              label="Favoris"
              onClick={() => setActiveNav("favoris")}
            />
            <NavButton
              active={activeNav === "messages"}
              icon={<Mail className="w-4 h-4" />}
              label="Messages"
              onClick={() => setActiveNav("messages")}
            />
            <NavButton
              active={activeNav === "parametres"}
              icon={<Settings className="w-4 h-4" />}
              label="Paramètres"
              onClick={() => setActiveNav("parametres")}
            />
          </nav>

          {/* Déconnexion */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-sm text-red-600 hover:text-red-700 border border-red-200 hover:border-red-300 hover:bg-red-50 px-4 py-2.5 rounded-xl transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </button>
        </div>
      </aside>

      {/* ────────────────────────────────────────────────────────────── */}
      {/* CONTENU PRINCIPAL */}
      {/* ────────────────────────────────────────────────────────────── */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-[1000px] mx-auto space-y-6">

          {/* Vue Dashboard */}
          {activeNav === "dashboard" && (
            <>
              <div>
                <h1 className="text-2xl font-extrabold text-[#2B2B2B] mb-1">Tableau de bord</h1>
                <p className="text-sm text-[#6B6B6B]">Membre depuis le {membre_depuis}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard icon={<Tag className="w-5 h-5" />} label="Annonces" value={userAnnonces.length} />
                <StatCard icon={<Eye className="w-5 h-5" />} label="Vues" value="—" />
                <StatCard icon={<Mail className="w-5 h-5" />} label="Messages" value="—" />
              </div>

              {/* Action rapide */}
              <div className="bg-gradient-to-r from-[#FF6E14] to-[#FF8534] rounded-2xl p-6 text-white">
                <h3 className="text-lg font-extrabold mb-2">Déposer une nouvelle annonce</h3>
                <p className="text-white/90 text-sm mb-4">C&apos;est gratuit et ça prend moins de 2 minutes</p>
                <button
                  onClick={openModal}
                  className="bg-white text-[#FF6E14] font-bold px-5 py-2.5 rounded-xl hover:bg-white/95 transition-colors flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  Créer une annonce
                </button>
              </div>
            </>
          )}

          {/* Vue Mes annonces */}
          {activeNav === "annonces" && (
            <>
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-[#2B2B2B]">Mes annonces</h1>
                <button
                  onClick={openModal}
                  className="flex items-center gap-2 bg-[#FF6E14] hover:bg-[#e55e00] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  Nouvelle annonce
                </button>
              </div>

              {userAnnonces.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#E5E5E5] py-16 text-center">
                  <div className="w-16 h-16 bg-[#F6F6F6] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Tag className="w-7 h-7 text-[#6B6B6B]" />
                  </div>
                  <p className="text-[#2B2B2B] font-semibold mb-1">Aucune annonce</p>
                  <p className="text-sm text-[#6B6B6B] mb-5">Déposez votre première annonce gratuitement</p>
                  <button
                    onClick={openModal}
                    className="inline-flex items-center gap-2 bg-[#FF6E14] hover:bg-[#e55e00] text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Créer une annonce
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden divide-y divide-[#E5E5E5]">
                  {userAnnonces.map((a) => (
                    <div key={a.id} className="flex items-center gap-4 p-5 hover:bg-[#F6F6F6] transition-colors">
                      {a.images?.[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={a.images[0]} alt={a.title} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E5E5E5]" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-[#F6F6F6] flex items-center justify-center shrink-0 border border-[#E5E5E5]">
                          <Tag className="w-5 h-5 text-[#6B6B6B]" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#2B2B2B] truncate">{a.title}</p>
                        <p className="text-sm text-[#6B6B6B] flex items-center gap-2 mt-0.5">
                          <span className="text-[#FF6E14] font-bold">{a.price} €</span>
                          <span>·</span>
                          <span>{a.city}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {a.date}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          href={`/annonce/${a.id}`}
                          className="p-2 rounded-lg text-[#6B6B6B] hover:text-[#FF6E14] hover:bg-[#FF6E14]/10 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-2 rounded-lg text-[#6B6B6B] hover:text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Autres vues (placeholder) */}
          {activeNav === "favoris" && <PlaceholderView icon={<Heart />} title="Favoris" />}
          {activeNav === "messages" && <Messagerie currentUser={user} />}
          {activeNav === "parametres" && <PlaceholderView icon={<Settings />} title="Paramètres" />}

        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 flex items-center gap-4">
      <div className="w-10 h-10 bg-[#FF6E14]/10 rounded-xl flex items-center justify-center text-[#FF6E14]">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-[#2B2B2B]">{value}</p>
        <p className="text-xs text-[#6B6B6B]">{label}</p>
      </div>
    </div>
  );
}

function NavButton({
  active,
  icon,
  label,
  badge,
  onClick
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors font-medium text-sm ${
        active
          ? "bg-[#FF6E14] text-white"
          : "text-[#6B6B6B] hover:bg-[#F6F6F6] hover:text-[#2B2B2B]"
      }`}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
          active ? "bg-white/20 text-white" : "bg-[#FF6E14] text-white"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function PlaceholderView({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] py-20 text-center">
      <div className="w-16 h-16 bg-[#F6F6F6] rounded-full flex items-center justify-center mx-auto mb-4 text-[#6B6B6B]">
        {icon}
      </div>
      <h2 className="text-xl font-extrabold text-[#2B2B2B] mb-2">{title}</h2>
      <p className="text-sm text-[#6B6B6B]">Section en cours de développement</p>
    </div>
  );
}

