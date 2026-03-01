import Link from "next/link";

export const metadata = {
  title: "Politique de confidentialité & RGPD — annonces-medoc.fr",
  description: "Politique de confidentialité et protection des données personnelles du site annonces-medoc.fr",
};

export default function ConfidentialitePage() {
  return (
    <div className="bg-[#F6F6F6] min-h-screen">
      <div className="max-w-[800px] mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-[#E5E5E5] p-8 md:p-12 space-y-10">

          {/* Titre */}
          <div className="border-b border-[#E5E5E5] pb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#2B2B2B] mb-2">
              Politique de confidentialité
            </h1>
            <p className="text-sm text-[#6B6B6B]">
              Conformément au Règlement Général sur la Protection des Données (RGPD — UE 2016/679) •{" "}
              Dernière mise à jour : mars 2026
            </p>
          </div>

          {/* Intro */}
          <div className="bg-[#FFF5EF] border border-[#FF6E14]/20 rounded-xl p-4 text-sm text-[#2B2B2B] leading-relaxed">
            <strong>annonces-medoc.fr</strong> respecte votre vie privée et s'engage à protéger vos données
            personnelles. Cette politique vous informe sur la manière dont nous collectons, utilisons
            et protégeons vos données lorsque vous utilisez notre service.
          </div>

          {/* 1 — Responsable */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
              Responsable du traitement
            </h2>
            <div className="bg-[#F6F6F6] rounded-xl p-4 text-sm text-[#2B2B2B] space-y-1">
              <p><strong>Nom :</strong> Julien Guerrier</p>
              <p><strong>Site :</strong> annonces-medoc.fr</p>
              <p><strong>Email DPO :</strong>{" "}
                <a href="mailto:contact@praful-design.fr" className="text-[#FF6E14] hover:underline">
                  contact@praful-design.fr
                </a>
              </p>
              <p><strong>Téléphone :</strong>{" "}
                <a href="tel:+33631321053" className="text-[#FF6E14] hover:underline">
                  06 31 32 10 53
                </a>
              </p>
            </div>
          </section>

          {/* 2 — Données collectées */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
              Données personnelles collectées
            </h2>

            <div className="space-y-3">
              <div className="border border-[#E5E5E5] rounded-xl overflow-hidden">
                <div className="bg-[#F6F6F6] px-4 py-2 font-semibold text-sm text-[#2B2B2B] border-b border-[#E5E5E5]">
                  Lors de la création de compte
                </div>
                <ul className="px-4 py-3 text-sm text-[#6B6B6B] space-y-1 list-disc list-inside">
                  <li>Adresse email</li>
                  <li>Mot de passe (chiffré, non accessible en clair)</li>
                  <li>Nom d'affichage (optionnel)</li>
                  <li>Photo de profil (optionnel)</li>
                </ul>
              </div>

              <div className="border border-[#E5E5E5] rounded-xl overflow-hidden">
                <div className="bg-[#F6F6F6] px-4 py-2 font-semibold text-sm text-[#2B2B2B] border-b border-[#E5E5E5]">
                  Lors du dépôt d'une annonce
                </div>
                <ul className="px-4 py-3 text-sm text-[#6B6B6B] space-y-1 list-disc list-inside">
                  <li>Titre, description et prix de l'annonce</li>
                  <li>Catégorie et localisation (ville dans le Médoc)</li>
                  <li>Photos associées à l'annonce</li>
                  <li>Date et heure de publication</li>
                </ul>
              </div>

              <div className="border border-[#E5E5E5] rounded-xl overflow-hidden">
                <div className="bg-[#F6F6F6] px-4 py-2 font-semibold text-sm text-[#2B2B2B] border-b border-[#E5E5E5]">
                  Lors de l'utilisation de la messagerie
                </div>
                <ul className="px-4 py-3 text-sm text-[#6B6B6B] space-y-1 list-disc list-inside">
                  <li>Contenu des messages échangés entre utilisateurs</li>
                  <li>Fichiers et images partagés dans les conversations</li>
                  <li>Horodatage des messages</li>
                </ul>
              </div>

              <div className="border border-[#E5E5E5] rounded-xl overflow-hidden">
                <div className="bg-[#F6F6F6] px-4 py-2 font-semibold text-sm text-[#2B2B2B] border-b border-[#E5E5E5]">
                  Données techniques automatiques
                </div>
                <ul className="px-4 py-3 text-sm text-[#6B6B6B] space-y-1 list-disc list-inside">
                  <li>Adresse IP (collectée par l'hébergeur à des fins de sécurité)</li>
                  <li>Type de navigateur et système d'exploitation</li>
                  <li>Pages visitées et durée de visite (analytique anonyme)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3 — Finalités */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
              Finalités et bases légales du traitement
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F6F6F6]">
                    <th className="text-left px-3 py-2 font-semibold text-[#2B2B2B] border border-[#E5E5E5]">Finalité</th>
                    <th className="text-left px-3 py-2 font-semibold text-[#2B2B2B] border border-[#E5E5E5]">Base légale</th>
                  </tr>
                </thead>
                <tbody className="text-[#6B6B6B]">
                  <tr>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Gestion des comptes utilisateurs</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Exécution du contrat (CGU)</td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-3 py-2 border border-[#E5E5E5]">Affichage et gestion des annonces</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Exécution du contrat</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Messagerie entre utilisateurs</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Exécution du contrat</td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-3 py-2 border border-[#E5E5E5]">Envoi d'emails de confirmation / sécurité</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Exécution du contrat + intérêt légitime</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Lutte contre la fraude et la sécurité</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Intérêt légitime</td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-3 py-2 border border-[#E5E5E5]">Statistiques de fréquentation anonymes</td>
                    <td className="px-3 py-2 border border-[#E5E5E5]">Consentement</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 — Durée conservation */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">4</span>
              Durée de conservation
            </h2>
            <ul className="text-sm text-[#6B6B6B] leading-relaxed space-y-2 list-disc list-inside">
              <li><strong className="text-[#2B2B2B]">Données de compte :</strong> conservées jusqu'à la suppression du compte par l'utilisateur, puis 30 jours en archive avant purge définitive.</li>
              <li><strong className="text-[#2B2B2B]">Annonces :</strong> conservées tant que l'annonce est active. Supprimées à la demande ou après 12 mois d'inactivité.</li>
              <li><strong className="text-[#2B2B2B]">Messages :</strong> conservés jusqu'à la clôture de la conversation ou la suppression du compte.</li>
              <li><strong className="text-[#2B2B2B]">Logs techniques :</strong> 12 mois maximum (obligation légale).</li>
            </ul>
          </section>

          {/* 5 — Destinataires */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">5</span>
              Destinataires des données
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Vos données ne sont <strong className="text-[#2B2B2B]">jamais vendues</strong> à des tiers.
              Elles sont partagées uniquement avec :
            </p>
            <ul className="text-sm text-[#6B6B6B] space-y-2 list-disc list-inside">
              <li><strong className="text-[#2B2B2B]">Supabase</strong> (base de données, authentification, stockage fichiers) — infrastructure AWS Europe</li>
              <li><strong className="text-[#2B2B2B]">Hostinger</strong> (hébergement du site) — Chypre / UE</li>
              <li>Les <strong className="text-[#2B2B2B]">autres utilisateurs</strong> voient uniquement les données que vous choisissez de rendre publiques (annonce, messages que vous leur envoyez)</li>
            </ul>
          </section>

          {/* 6 — Cookies */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">6</span>
              Cookies et traceurs
            </h2>
            <div className="space-y-3">
              <div className="border-l-4 border-[#FF6E14] pl-4">
                <p className="text-sm font-semibold text-[#2B2B2B]">Cookies essentiels (obligatoires)</p>
                <p className="text-sm text-[#6B6B6B] mt-1">
                  Token d'authentification Supabase, préférences de session. Sans ces cookies, le service
                  ne peut pas fonctionner. Aucun consentement préalable requis (Article 5.3 Directive 2002/58/CE).
                </p>
              </div>
              <div className="border-l-4 border-[#E5E5E5] pl-4">
                <p className="text-sm font-semibold text-[#2B2B2B]">Cookies analytiques (optionnels)</p>
                <p className="text-sm text-[#6B6B6B] mt-1">
                  Statistiques de fréquentation anonymisées. Déposés uniquement avec votre accord via le
                  bandeau de consentement. Vous pouvez retirer votre consentement à tout moment en
                  effaçant les cookies de votre navigateur.
                </p>
              </div>
            </div>
          </section>

          {/* 7 — Droits */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">7</span>
              Vos droits RGPD
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Conformément au RGPD, vous disposez des droits suivants sur vos données personnelles :
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { droit: "Droit d'accès", desc: "Obtenir une copie de vos données" },
                { droit: "Droit de rectification", desc: "Corriger des données inexactes" },
                { droit: "Droit à l'effacement", desc: "Supprimer votre compte et données" },
                { droit: "Droit à la portabilité", desc: "Récupérer vos données en format lisible" },
                { droit: "Droit d'opposition", desc: "S'opposer à certains traitements" },
                { droit: "Droit de limitation", desc: "Restreindre le traitement de vos données" },
              ].map(({ droit, desc }) => (
                <div key={droit} className="bg-[#F6F6F6] rounded-xl p-3">
                  <p className="text-sm font-semibold text-[#2B2B2B]">{droit}</p>
                  <p className="text-xs text-[#6B6B6B] mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-[#FFF5EF] border border-[#FF6E14]/20 rounded-xl p-4 text-sm">
              <p className="font-semibold text-[#2B2B2B] mb-1">Exercer vos droits</p>
              <p className="text-[#6B6B6B]">
                Adressez votre demande par email à{" "}
                <a href="mailto:contact@praful-design.fr" className="text-[#FF6E14] hover:underline">
                  contact@praful-design.fr
                </a>{" "}
                en précisant votre identité. Nous nous engageons à répondre dans un délai d'<strong>un mois</strong>.
              </p>
              <p className="text-[#6B6B6B] mt-2">
                Vous pouvez également introduire une réclamation auprès de la{" "}
                <strong>CNIL</strong> :{" "}
                <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-[#FF6E14] hover:underline">
                  www.cnil.fr
                </a>
              </p>
            </div>
          </section>

          {/* 8 — Sécurité */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">8</span>
              Sécurité des données
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger
              vos données contre toute perte, accès non autorisé, altération ou divulgation :
            </p>
            <ul className="text-sm text-[#6B6B6B] space-y-1 list-disc list-inside">
              <li>Chiffrement des mots de passe (bcrypt)</li>
              <li>Connexions HTTPS obligatoires (TLS)</li>
              <li>Règles de sécurité au niveau des lignes (Row Level Security) sur la base de données</li>
              <li>Accès aux données restreint au seul responsable de traitement</li>
              <li>Infrastructure hébergée en Europe</li>
            </ul>
          </section>

          {/* 9 — Mineurs */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">9</span>
              Protection des mineurs
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Le service est destiné aux personnes de 16 ans et plus. Les personnes de moins de 16 ans
              doivent obtenir le consentement de leur représentant légal avant de créer un compte.
            </p>
          </section>

          {/* 10 — Mise à jour */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#2B2B2B] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FF6E14] text-white text-xs font-bold flex items-center justify-center shrink-0">10</span>
              Mise à jour de cette politique
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              Cette politique peut être mise à jour pour refléter les évolutions du service ou les
              exigences légales. En cas de modification substantielle, vous serez informé par email
              ou par un bandeau visible sur le site. La date de dernière mise à jour est indiquée
              en haut de cette page.
            </p>
          </section>

          {/* Navigation bas */}
          <div className="border-t border-[#E5E5E5] pt-6 flex flex-wrap gap-4 text-sm">
            <Link href="/" className="text-[#FF6E14] hover:underline font-medium">← Retour à l'accueil</Link>
            <Link href="/mentions-legales" className="text-[#6B6B6B] hover:text-[#FF6E14]">Mentions légales</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
