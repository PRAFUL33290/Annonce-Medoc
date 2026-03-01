import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E5E5] mt-12 py-8">
      <div className="max-w-[1200px] mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-[#2B2B2B]">annonces-medoc.fr</h3>
            <p className="text-[#6B6B6B] text-sm leading-relaxed">
              La plateforme de petites annonces gratuites ultra-locales dédiée au Médoc proche pour acheter et vendre facilement entre voisins.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-[#2B2B2B]">À propos</h4>
            <ul className="space-y-2 text-sm text-[#6B6B6B]">
              <li><Link href="/qui-sommes-nous" className="hover:text-[#FF6E14]">Qui sommes-nous ?</Link></li>
              <li><Link href="/aide" className="hover:text-[#FF6E14]">Besoin d'aide ?</Link></li>
              <li><Link href="/contact" className="hover:text-[#FF6E14]">Nous contacter</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-[#2B2B2B]">Informations légales</h4>
            <ul className="space-y-2 text-sm text-[#6B6B6B]">
              <li><Link href="/cgv" className="hover:text-[#FF6E14]">Conditions générales</Link></li>
              <li><Link href="/mentions-legales" className="hover:text-[#FF6E14]">Mentions légales</Link></li>
              <li><Link href="/confidentialite" className="hover:text-[#FF6E14]">Données personnelles</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-[#2B2B2B]">Suivez-nous</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-[#6B6B6B] hover:text-[#1E6FD9] transition-colors"><Facebook className="w-6 h-6" /></Link>
              <Link href="#" className="text-[#6B6B6B] hover:text-[#FF6E14] transition-colors"><Instagram className="w-6 h-6" /></Link>
              <Link href="#" className="text-[#6B6B6B] hover:text-[#1E6FD9] transition-colors"><Twitter className="w-6 h-6" /></Link>
            </div>
          </div>
          
        </div>

        <div className="mt-8 pt-8 border-t border-[#E5E5E5] text-center text-sm text-[#6B6B6B]">
          © {new Date().getFullYear()} annonces-medoc.fr - Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
