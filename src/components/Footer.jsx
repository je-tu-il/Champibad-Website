import React, { useState } from 'react';
import { ArrowUp, ShieldCheck, MapPin, Mail, Phone, X } from 'lucide-react';

export default function Footer() {
  const [legalOpen, setLegalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05080F] border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">

          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-400 p-[2px] shadow-md shadow-emerald-500/20">
                <div className="w-full h-full bg-[#0B1220] rounded-[14px] flex items-center justify-center">
                  <img src="./shuttle.svg" alt="ChampiBAD" className="w-6 h-6" />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold text-white font-['Outfit']">
                  Champi<span className="text-emerald-400">BAD</span>
                </span>
                <p className="text-[11px] text-slate-400">Club de Badminton de Champigneulles</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Association sportive affiliée à la Fédération Française de Badminton (FFBaD).
              Pratique libre, convivialité, entraînement et championnats à Champigneulles (Meurthe-et-Moselle).
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Affiliation FFBaD • Agréé Jeunesse et Sports</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-['Outfit']">Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#club" className="hover:text-emerald-400 transition-colors">Le Club</a></li>
              <li><a href="#creneaux" className="hover:text-emerald-400 transition-colors">Créneaux &amp; Gymnases</a></li>
              <li><a href="#cotisations" className="hover:text-emerald-400 transition-colors">Cotisations &amp; Tarifs</a></li>
              <li><a href="#evenements" className="hover:text-emerald-400 transition-colors">Événements &amp; Tournois</a></li>
              <li><a href="#bureau" className="hover:text-emerald-400 transition-colors">Le Bureau</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Sessions Recap */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-['Outfit']">Créneaux</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><strong className="text-slate-200">Lundi :</strong> 20h00 - 22h30 (Collège)</li>
              <li><strong className="text-slate-200">Mardi :</strong> 20h00 - 22h30 (Collège)</li>
              <li><strong className="text-slate-200">Jeudi :</strong> 20h00 - 22h00 (Bellefontaine)</li>
              <li><strong className="text-slate-200">Samedi :</strong> 09h30 - 12h00 (Bellefontaine)</li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-['Outfit']">Coordonnées</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>1C rue du Poirier de la Mariée, 54250 Champigneulles</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <a href="tel:0628144512" className="hover:text-white transition-colors">06 28 14 45 12</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href="mailto:champibad@gmail.com" className="hover:text-white transition-colors">champibad@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© 2026 ChampiBAD — Association Loi 1901 Champigneulles.</span>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="text-emerald-400 hover:underline cursor-pointer"
            >
              Mentions légales &amp; RGPD
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors p-2 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer"
            >
              <span>Haut de page</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {legalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mentions légales et RGPD"
        >
          <div
            className="max-w-lg w-full bg-[#0B1220] border border-slate-700 rounded-2xl p-6 text-left space-y-3 text-xs text-slate-300 leading-relaxed"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Mentions Légales &amp; Confidentialité</h3>
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p><strong>Éditeur :</strong> Association ChampiBAD (Loi 1901) — 1C rue du Poirier de la Mariée, 54250 Champigneulles. Contact : champibad@gmail.com • 06 28 14 45 12.</p>
            <p><strong>RGPD &amp; Données :</strong> Ce site vitrine n'utilise aucun cookie publicitaire, aucun traceur tiers et héberge ses polices localement (aucune fuite d'IP). Les demandes de séance d'essai servent uniquement à l'organisation des créneaux au gymnase.</p>
          </div>
        </div>
      )}
    </footer>
  );
}
