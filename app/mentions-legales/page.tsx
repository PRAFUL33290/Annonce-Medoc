import Link from "next/link";

export const metadata = {
  title: "Mentions légales — annonces-medoc.fr",
  description: "Mentions légales du site annonces-medoc.fr",
};

export default function MentionsLegalesPage() {
  return (
    <div className="bg-[#F6F6F6] min-h-screen">
      <div className="max-w-[800px] mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-[#E5E5E5] p-8 md:p-12 space-y-10">

          {/* Titre */}
          <div className="border-b border-[#E5E5E5] pb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#2B2B2B] mb-2">Mentions légales</h1>
            <p className="text-sm text-[#6B6B6B]">Dernière mise à jour : mars 2026</p>
          </div>

          {/* 1 — Éditeur */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
              Éditeur du site
            </h2>
            <div className="bg-[#F6F6F6] rounded-xl p-4 text-sm text-[#2B2B2B] space-y-1">
              <p><strong>Site :</strong> annonces-medoc.fr</p>
              <p><strong>Responsable de publication :</strong> Julien Guerrier</p>
              <p><strong>Email :</strong>{" "}
                <a href="mailto:contact@praful-design.fr" className="text-[#FF6E14] hover:underline">
                  contact@praful-design.fr
                </a>
              </p>
              <p><strong>Téléphone :</strong>{" "}
                <a href="tel:+33631321053" className="text-[#FF6E14] hover:underline">
                  06 31 32 10 53
                </a>
              </p>
              <p><strong>Statut :</strong> Particulier / Auto-entrepreneur</p>
            </div>
          </section>

          {/* 2 — Hébergement */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
              Hébergement
            </h2>
            <div className="bg-[#F6F6F6] rounded-xl p-4 text-sm text-[#2B2B2B] space-y-1">
              <p><strong>Hébergeur :</strong> Hostinger International Ltd.</p>
              <p><strong>Adresse :</strong> 61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
              <p><strong>Site :</strong>{" "}
                <a href="https://www.hostinger.fr" target="_blank" rel="noopener noreferrer" className="text-[#FF6E14] hover:underline">
                  www.hostinger.fr
                </a>
              </p>
            </div>
            <p className="text-sm text-[#6B6B6B]">
              Les données utilisateurs (comptes, annonces, messages) sont stockées sur la plateforme{" "}
              <strong>Supabase</strong> (infrastructure Amazon Web Services, région Europe de l'Ouest).
            </p>
          </section>

          {/* 3 — Objet du site */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
              Objet du site
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              annonces-medoc.fr est une plateforme de petites annonces gratuites destinée aux habitants
              du Médoc et des communes avoisinantes. Elle permet à tout particulier ou professionnel
              de déposer et de consulter gratuitement des annonces dans diverses catégories
              (immobilier, véhicules, emploi, services, etc.) et de communiquer via une messagerie
              interne sécurisée.
            </p>
          </section>

          {/* 4 — Propriété intellectuelle */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">4</span>
              Propriété intellectuelle
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              L'ensemble des éléments composant le site (design, textes, logo, structure) est la propriété
              exclusive de Julien Guerrier et est protégé par les lois françaises et internationales sur
              la propriété intellectuelle. Toute reproduction, même partielle, est interdite sans
              autorisation préalable écrite.
            </p>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Les annonces publiées par les utilisateurs restent la propriété de leurs auteurs. En déposant
              une annonce, l'utilisateur accorde à annonces-medoc.fr une licence non-exclusive d'affichage
              sur la plateforme.
            </p>
          </section>

          {/* 5 — Responsabilité */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">5</span>
              Limitation de responsabilité
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              annonces-medoc.fr est une plateforme de mise en relation. L'éditeur ne peut être tenu responsable
              du contenu des annonces publiées par les utilisateurs, ni des transactions réalisées entre
              particuliers. Les utilisateurs sont seuls responsables du contenu qu'ils publient et des
              échanges qu'ils engagent.
            </p>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              L'éditeur s'engage à supprimer tout contenu signalé comme illégal dans les meilleurs délais
              après en avoir pris connaissance, conformément à la loi pour la confiance dans l'économie
              numérique (LCEN) du 21 juin 2004.
            </p>
          </section>

          {/* 6 — Cookies */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">6</span>
              Cookies
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Le site utilise des cookies essentiels au fonctionnement du service (session, authentification).
              Ces cookies ne nécessitent pas votre consentement préalable. Des cookies analytiques anonymes
              peuvent être déposés avec votre accord. Consultez notre{" "}
              <Link href="/confidentialite" className="text-[#FF6E14] hover:underline">
                politique de confidentialité
              </Link>{" "}
              pour plus de détails.
            </p>
          </section>

          {/* 7 — Droit applicable */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">7</span>
              Droit applicable et juridiction
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Les présentes mentions légales sont régies par le droit français. En cas de litige,
              et après tentative de résolution amiable, les tribunaux français seront seuls compétents.
            </p>
          </section>

          {/* 8 — Contact */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">8</span>
              Contact
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Pour toute question concernant ces mentions légales ou le fonctionnement du site, vous pouvez
              nous contacter à l'adresse :{" "}
              <a href="mailto:contact@praful-design.fr" className="text-[#FF6E14] hover:underline">
                contact@praful-design.fr
              </a>
            </p>
          </section>

          {/* Navigation bas */}
          <div className="border-t border-[#E5E5E5] pt-6 flex flex-wrap gap-4 text-sm">
            <Link href="/" className="text-[#FF6E14] hover:underline font-medium">← Retour à l'accueil</Link>
            <Link href="/confidentialite" className="text-[#6B6B6B] hover:text-[#FF6E14]">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
