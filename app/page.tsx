"use client";

import Link from "next/link";
import { Search, MapPin, Handshake, Recycle, Heart, Gift, Users, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { cities } from "./lib/mock-data";
import { CategorySidebar } from "./components/CategorySidebar";
import { AnnoncesRecentes } from "./components/AnnoncesRecentes";
import { useAnnonces } from "./context/AnnoncesContext";

export default function Home() {
  const { openModal } = useAnnonces();
  return (
    <div className="flex flex-col">

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* HERO — Identité + "Annonce Gratuite" */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FF6E14] via-[#FF8534] to-[#FF6E14] text-white">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />

        <div className="max-w-[1200px] mx-auto px-4 relative z-10 py-10 md:py-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">

            {/* Sidebar catégories — à gauche */}
            <CategorySidebar />

            {/* Contenu hero — à droite */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-bold px-5 py-2 rounded-full text-sm mb-6 animate-[bounce_2s_ease-in-out_infinite]">
                <Sparkles className="w-4 h-4" />
                100 % GRATUIT — Aucun frais, aucune commission
                <Sparkles className="w-4 h-4" />
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-5">
                L&apos;entraide entre voisins<br className="hidden md:block" /> commence ici.
              </h1>

              <p className="text-lg text-white/90 max-w-xl mb-8 leading-relaxed">
                <strong>annonces-medoc.fr</strong> est la plateforme de petites annonces <strong>100 % gratuites</strong> dédiée au Médoc proche. 
                Vendez ce que vous n&apos;utilisez plus, trouvez ce dont vous avez besoin.
              </p>

              {/* Search Form */}
              <form className="bg-white/15 backdrop-blur-md rounded-2xl p-3 flex flex-col sm:flex-row gap-3 border border-white/20 max-w-xl">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Que recherchez-vous ?"
                    className="w-full h-12 pl-4 pr-4 rounded-xl bg-white text-[#2B2B2B] placeholder:text-[#6B6B6B] border-none focus:outline-none focus:ring-2 focus:ring-white"
                  />
                </div>
                <div className="flex-1 sm:max-w-[180px] relative">
                  <MapPin className="absolute left-3 top-3.5 text-[#6B6B6B] w-5 h-5 z-10" />
                  <select className="w-full h-12 pl-10 pr-4 rounded-xl bg-white text-[#2B2B2B] border-none focus:outline-none focus:ring-2 focus:ring-white appearance-none cursor-pointer">
                    <option value="">Communes</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="h-12 bg-[#2B2B2B] hover:bg-black text-white font-bold rounded-xl px-6 transition-colors flex items-center justify-center gap-2 shrink-0">
                  <Search className="w-5 h-5" />
                </button>
              </form>

              <p className="mt-4 text-white/60 text-xs">
                Parempuyre · Blanquefort · Le Pian-Médoc · Ludon-Médoc · Macau · Arsac · Le Taillan-Médoc
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ANNONCES RÉCENTES (dynamique, apparaît après dépôt)           */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <AnnoncesRecentes />

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION — Pourquoi annonces-medoc.fr ? (valeurs / identité)    */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#2B2B2B] mb-4">
              Pourquoi <span className="text-[#FF6E14]">annonces-medoc.fr</span> ?
            </h2>
            <p className="text-[#6B6B6B] text-lg max-w-2xl mx-auto">
              Bien plus qu&apos;un site d&apos;annonces. C&apos;est un projet pensé pour les habitants du Médoc, par des habitants du Médoc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Valeur 1 — Gratuit */}
            <div className="group bg-[#F6F6F6] rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-[#FF6E14]">
              <div className="w-16 h-16 bg-[#FF6E14] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Gift className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] mb-3">100 % Gratuit</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                Déposez et consultez les annonces <strong>sans aucun frais</strong>. Pas d&apos;abonnement, pas de commissions cachées. 
                Votre portefeuille vous dira merci.
              </p>
            </div>

            {/* Valeur 2 — Local */}
            <div className="group bg-[#F6F6F6] rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-[#1E6FD9]">
              <div className="w-16 h-16 bg-[#1E6FD9] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] mb-3">Ultra-local</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                Fini les vendeurs à 100 km. Ici, tout se passe <strong>entre voisins</strong> dans le Médoc proche : 
                Parempuyre, Blanquefort, Le Pian-Médoc et alentours.
              </p>
            </div>

            {/* Valeur 3 — Confiance */}
            <div className="group bg-[#F6F6F6] rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-[#16a34a]">
              <div className="w-16 h-16 bg-[#16a34a] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] mb-3">Confiance</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                Échangez en toute sérénité avec vos voisins. Profils vérifiés, messagerie sécurisée et 
                une communauté <strong>bienveillante</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION — Entraide & Économie circulaire (Texte animé)        */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-[#F6F6F6] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4">

          {/* Bloc 1 — Se libérer */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-20">
            <div className="flex-1 order-2 md:order-1">
              <div className="inline-flex items-center gap-2 text-[#FF6E14] font-bold text-sm mb-4 bg-[#FF6E14]/10 px-4 py-2 rounded-full">
                <Recycle className="w-4 h-4" />
                Économie circulaire
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#2B2B2B] mb-4 leading-tight">
                Libérez-vous des objets<br />que vous n&apos;utilisez plus.
              </h2>
              <p className="text-[#6B6B6B] text-lg leading-relaxed mb-6">
                Ce vélo qui prend la poussière au garage ? Cette table qui attend dans le grenier ? 
                Au lieu de les jeter, <strong>donnez-leur une seconde vie</strong> auprès de quelqu&apos;un à deux rues de chez vous.
              </p>
              <p className="text-[#6B6B6B] leading-relaxed">
                Chaque objet vendu, c&apos;est un objet sauvé de la déchetterie, un peu d&apos;argent en plus pour vous, 
                et un voisin content. <strong>Tout le monde y gagne.</strong>
              </p>
            </div>
            {/* Animation visuelle texte rotatif */}
            <div className="flex-1 order-1 md:order-2 w-full">
              <div className="bg-white rounded-2xl border border-[#E5E5E5] p-8 md:p-10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6E14]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="space-y-5 relative z-10">
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_both]">
                    <span className="text-3xl">🚲</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Mon vélo encombrait le garage depuis 2 ans…&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">Vendu en 3 jours à un voisin de Parempuyre.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.2s_both]">
                    <span className="text-3xl">🪑</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Table de jardin à donner, je déménage !&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">Récupérée en 24h par une famille de Blanquefort.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.4s_both]">
                    <span className="text-3xl">📱</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Mon ancien iPhone traînait dans un tiroir.&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">450 € de récupérés, livrée en main propre au Pian.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.6s_both]">
                    <span className="text-3xl">👶</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Poussette qui ne servait plus à rien…&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">Une jeune maman de Ludon-Médoc l&apos;a adorée !</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc 2 — Entraide */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            {/* Animation visuelle texte */}
            <div className="flex-1 w-full">
              <div className="bg-white rounded-2xl border border-[#E5E5E5] p-8 md:p-10 shadow-sm relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#1E6FD9]/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="space-y-5 relative z-10">
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_both]">
                    <span className="text-3xl">🔧</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Besoin d&apos;un coup de main pour tailler ma haie.&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">Un retraité de Macau s&apos;est proposé dès le lendemain.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.2s_both]">
                    <span className="text-3xl">🐕</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Qui peut garder mon chien ce week-end ?&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">3 réponses en moins de 2h depuis le quartier.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.4s_both]">
                    <span className="text-3xl">📚</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Cours de maths pour mon fils en 3ème.&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">Un étudiant d&apos;Arsac propose ses services.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.6s_both]">
                    <span className="text-3xl">🚗</span>
                    <div>
                      <div className="font-bold text-[#2B2B2B]">&ldquo;Covoiturage vers Bordeaux le matin ?&rdquo;</div>
                      <div className="text-sm text-[#6B6B6B]">4 personnes intéressées sur Parempuyre / Le Taillan.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-[#1E6FD9] font-bold text-sm mb-4 bg-[#1E6FD9]/10 px-4 py-2 rounded-full">
                <Handshake className="w-4 h-4" />
                Entraide locale
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#2B2B2B] mb-4 leading-tight">
                S&apos;entraider entre voisins,<br />c&apos;est aussi simple que ça.
              </h2>
              <p className="text-[#6B6B6B] text-lg leading-relaxed mb-6">
                Besoin d&apos;un service ? D&apos;un conseil ? D&apos;un coup de main ? Avant de chercher loin, 
                <strong> demandez à côté</strong>. Le Médoc regorge de personnes prêtes à aider.
              </p>
              <p className="text-[#6B6B6B] leading-relaxed">
                Notre plateforme permet de <strong>créer du lien concret</strong> entre habitants. 
                Car la vraie richesse d&apos;un territoire, ce sont les gens qui y vivent.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* BANNIÈRE — Annonce Gratuite (CTA immense)                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-[#2B2B2B] py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#FF6E14] rounded-full blur-[100px]" />
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#1E6FD9] rounded-full blur-[100px]" />
        </div>
        <div className="max-w-[900px] mx-auto px-4 text-center relative z-10">
          <div className="inline-block bg-[#FF6E14] text-white font-extrabold text-sm md:text-base px-6 py-2 rounded-full mb-6 animate-[bounce_2s_ease-in-out_infinite]">
            <Heart className="w-4 h-4 inline mr-2 mb-0.5" />
            ANNONCE GRATUITE
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">
            Déposez votre annonce en 2 minutes.<br />C&apos;est gratuit. C&apos;est local. C&apos;est maintenant.
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Rejoignez des centaines d&apos;habitants du Médoc qui vendent, achètent et s&apos;entraident chaque jour.
          </p>
          <button
            onClick={openModal}
            className="inline-flex items-center gap-3 bg-[#FF6E14] hover:bg-[#e55e00] text-white font-bold text-lg px-10 py-4 rounded-xl transition-colors shadow-lg shadow-[#FF6E14]/30 cursor-pointer"
          >
            Déposer une annonce gratuite
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>



      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* Annonces par ville                                             */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="py-12 bg-[#F6F6F6]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 md:p-10">
            <h2 className="text-xl font-bold text-[#2B2B2B] mb-6">Rechercher par ville proche</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {cities.map(city => (
                <Link href={`/annonces?ville=${city}`} key={city} className="text-[#6B6B6B] hover:text-[#1E6FD9] hover:underline py-1">
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* Bloc SEO                                                       */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-lg font-bold text-[#2B2B2B] mb-4">Petites annonces gratuites dans le Médoc</h2>
          <p className="text-[#6B6B6B] text-sm leading-relaxed">
            annonces-medoc.fr est le nouveau site de référence pour tous les habitants de Parempuyre, Blanquefort, Ludon-Médoc, Le Pian-Médoc et alentours. Publiez vos annonces gratuitement : voitures, meubles, vêtements, électroménager, services entre particuliers. Favorisez l&apos;économie circulaire et l&apos;entraide locale dans notre territoire du Médoc. Inscription et dépôt d&apos;annonce 100 % gratuits.
          </p>
        </div>
      </section>

    </div>
  );
}
