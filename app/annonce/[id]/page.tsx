import Link from "next/link";
import { ChevronLeft, MapPin, Calendar, User, ShieldCheck, Mail, Heart, Share2, AlertTriangle } from "lucide-react";
import { topAnnonces, latestAnnonces } from "../../lib/mock-data";

export default async function AnnonceDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const allAnnonces = [...topAnnonces, ...latestAnnonces];
  const annonce = allAnnonces.find(a => a.id === resolvedParams.id) || allAnnonces[0];

  return (
    <div className="bg-[#F6F6F6] min-h-screen pb-12 pt-6">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Back navigation */}
        <Link href="/annonces" className="inline-flex items-center text-[#6B6B6B] hover:text-[#1E6FD9] hover:underline mb-6 text-sm font-medium">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Retour aux résultats
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Image + Details */}
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Gallery */}
            <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden">
              <div className="aspect-[4/3] md:aspect-[16/9] bg-gray-200 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={annonce.image} alt={annonce.title} className="w-full h-full object-cover" />
                {annonce.isBoosted && (
                  <div className="absolute top-4 left-4 bg-[#FF6E14] text-white text-sm font-bold px-3 py-1.5 rounded shadow-sm">
                    Annonce à la une
                  </div>
                )}
              </div>
              <div className="p-4 flex gap-2 overflow-x-auto">
                {/* Mock Thumbnails */}
                {[1, 2, 3].map((num) => (
                  <button key={num} className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 ${num === 1 ? 'border-[#FF6E14]' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={annonce.image} alt={`Miniature ${num}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Content box */}
            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6 lg:p-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 pb-6 border-b border-[#E5E5E5]">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-[#2B2B2B] mb-2">{annonce.title}</h1>
                  <div className="text-3xl font-bold text-[#FF6E14]">{annonce.price} €</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#6B6B6B] hover:text-[#FF6E14] hover:bg-[#F6F6F6] transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#6B6B6B] hover:text-[#1E6FD9] hover:bg-[#F6F6F6] transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm text-[#6B6B6B] mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#FF6E14]" />
                  <span>Publié {annonce.date.toLowerCase()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF6E14]" />
                  <span>{annonce.city} (Gironde)</span>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-bold text-[#2B2B2B] mb-4">Description</h2>
                <div className="text-[#2B2B2B] leading-relaxed space-y-4">
                  <p>Bonjour,</p>
                  <p>Je vends ce produit en excellent état. Acheté il y a quelques mois, très peu utilisé. Il fonctionne parfaitement.</p>
                  <p>Remise en main propre privilégiée sur {annonce.city} ou possibilité de se retrouver autour de Bordeaux Métropole Nord.</p>
                  <p>N'hésitez pas à me contacter par messagerie pour plus d'informations ou des photos supplémentaires.</p>
                  <p>Paiement en espèces ou Paylib/Lydia.</p>
                  <p>Cordialement.</p>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E5E5E5]">
                <h2 className="text-xl font-bold text-[#2B2B2B] mb-4">Localisation</h2>
                <div className="bg-gray-100 rounded-lg aspect-[21/9] flex items-center justify-center border border-[#E5E5E5]">
                   <span className="text-[#6B6B6B]">Carte centée sur {annonce.city}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E5E5] flex justify-end">
                <button className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2B2B2B] text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  Signaler l'annonce
                </button>
              </div>

            </div>

          </div>

          {/* Right Column: Seller & Contact Sticky */}
          <aside className="lg:w-[350px] shrink-0">
            <div className="bg-white rounded-xl border border-[#E5E5E5] p-6 sticky top-24 shadow-sm">
              <h2 className="font-bold text-lg text-[#2B2B2B] mb-6">Le Vendeur</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#E5E5E5] flex items-center justify-center text-[#6B6B6B]">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <div className="font-bold text-[#2B2B2B] text-lg">MaisonMedoc33</div>
                  <div className="text-sm text-[#6B6B6B]">Membre depuis 2024</div>
                </div>
              </div>

              <div className="bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0] p-3 rounded-lg text-sm flex items-start gap-3 mb-6">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>Pièce d'identité vérifiée. Vendeur de confiance sur le secteur du Médoc.</span>
              </div>

              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-2 bg-[#FF6E14] hover:bg-[#e55e00] text-white font-bold h-12 rounded-lg transition-colors">
                  <Mail className="w-5 h-5" />
                  Message
                </button>
                <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#1E6FD9] text-[#1E6FD9] hover:bg-[#EFF6FF] font-bold h-12 rounded-lg transition-colors">
                  Voir le numéro
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E5E5E5] text-center">
                <Link href="#" className="text-[#1E6FD9] hover:underline text-sm font-medium">
                  Voir les autres annonces de ce vendeur
                </Link>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
