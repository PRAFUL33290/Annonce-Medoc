"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus, AlertCircle, CheckCircle } from "lucide-react";
import { createClient } from "../lib/supabase";

type Mode = "login" | "register" | "forgot";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const supabaseConfigured =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://VOTRE_PROJECT_ID.supabase.co";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!supabaseConfigured) {
      setError("Supabase n'est pas encore configuré. Consultez le guide ci-dessous.");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
      } else if (mode === "register") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (error) throw error;
        setSuccess("Compte créé ! Vérifiez votre email pour confirmer votre inscription.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSuccess("Email envoyé ! Vérifiez votre boîte mail pour réinitialiser votre mot de passe.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Une erreur est survenue";
      const frMessages: Record<string, string> = {
        "Invalid login credentials": "Email ou mot de passe incorrect.",
        "Email not confirmed": "Veuillez confirmer votre email avant de vous connecter.",
        "User already registered": "Un compte existe déjà avec cet email.",
        "Password should be at least 6 characters": "Le mot de passe doit contenir au moins 6 caractères.",
      };
      setError(frMessages[msg] ?? msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#F6F6F6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E5E5] overflow-hidden">

          {/* Header card */}
          <div className="bg-gradient-to-r from-[#FF6E14] to-[#FF8534] px-8 py-7 text-white text-center">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              {mode === "register" ? (
                <UserPlus className="w-7 h-7" />
              ) : (
                <LogIn className="w-7 h-7" />
              )}
            </div>
            <h1 className="text-2xl font-extrabold">
              {mode === "login" && "Se connecter"}
              {mode === "register" && "Créer un compte"}
              {mode === "forgot" && "Mot de passe oublié"}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              {mode === "login" && "Accédez à votre espace annonces-medoc.fr"}
              {mode === "register" && "Rejoignez la communauté du Médoc"}
              {mode === "forgot" && "On vous envoie un lien de réinitialisation"}
            </p>
          </div>

          {/* Corps */}
          <div className="px-8 py-8">

            {/* Alerte Supabase non configuré */}
            {!supabaseConfigured && (
              <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm">
                <div className="flex items-start gap-2 font-semibold text-amber-800 mb-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  Configuration Supabase requise
                </div>
                <p className="text-amber-700 leading-relaxed">
                  Pour activer l&apos;authentification, créez un fichier{" "}
                  <code className="bg-amber-100 px-1 rounded">.env.local</code> à la racine du projet avec :
                </p>
                <pre className="mt-2 bg-amber-100 rounded-lg p-3 text-xs overflow-x-auto text-amber-900">
{`NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...`}
                </pre>
                <p className="mt-2 text-amber-700">
                  👉 Créez votre projet gratuit sur{" "}
                  <a
                    href="https://supabase.com"
                    target="_blank"
                    rel="noreferrer"
                    className="underline font-semibold"
                  >
                    supabase.com
                  </a>{" "}
                  puis copiez l&apos;URL et la clé anon depuis{" "}
                  <strong>Settings → API</strong>.
                </p>
              </div>
            )}

            {/* Message erreur */}
            {error && (
              <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Message succès */}
            {success && (
              <div className="mb-5 flex items-start gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-700">
                <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-[#6B6B6B]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.fr"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E5E5E5] bg-[#F6F6F6] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B] text-sm"
                  />
                </div>
              </div>

              {/* Mot de passe */}
              {mode !== "forgot" && (
                <div>
                  <label className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-[#6B6B6B]" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === "register" ? "Minimum 6 caractères" : "Votre mot de passe"}
                      className="w-full h-11 pl-10 pr-12 rounded-xl border border-[#E5E5E5] bg-[#F6F6F6] focus:outline-none focus:border-[#FF6E14] focus:ring-1 focus:ring-[#FF6E14] text-[#2B2B2B] text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-[#6B6B6B] hover:text-[#FF6E14] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Mot de passe oublié */}
              {mode === "login" && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => { setMode("forgot"); setError(null); setSuccess(null); }}
                    className="text-xs text-[#6B6B6B] hover:text-[#FF6E14] transition-colors"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
              )}

              {/* Bouton submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-[#FF6E14] hover:bg-[#e55e00] disabled:bg-[#FF6E14]/60 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : mode === "login" ? (
                  <>
                    <LogIn className="w-5 h-5" />
                    Se connecter
                  </>
                ) : mode === "register" ? (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Créer mon compte
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    Envoyer le lien
                  </>
                )}
              </button>
            </form>

            {/* Switch mode */}
            <div className="mt-6 pt-6 border-t border-[#E5E5E5] text-center text-sm text-[#6B6B6B]">
              {mode === "login" && (
                <>
                  Pas encore de compte ?{" "}
                  <button
                    onClick={() => { setMode("register"); setError(null); setSuccess(null); }}
                    className="text-[#FF6E14] font-semibold hover:underline"
                  >
                    Créer un compte gratuit
                  </button>
                </>
              )}
              {(mode === "register" || mode === "forgot") && (
                <>
                  Déjà un compte ?{" "}
                  <button
                    onClick={() => { setMode("login"); setError(null); setSuccess(null); }}
                    className="text-[#FF6E14] font-semibold hover:underline"
                  >
                    Se connecter
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Retour accueil */}
        <div className="mt-5 text-center">
          <Link href="/" className="text-sm text-[#6B6B6B] hover:text-[#FF6E14] transition-colors">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
