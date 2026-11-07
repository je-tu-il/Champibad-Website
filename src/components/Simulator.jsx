import React, { useState } from 'react';
import { Calculator, Check, FileText, Download, Sparkles, HelpCircle, Shield, ArrowRight } from 'lucide-react';

export default function Simulator({ onOpenTrialModal }) {
  const [profile, setProfile] = useState('adulte_loisir'); // adulte_loisir, adulte_comp, jeune
  const [hasPassSport, setHasPassSport] = useState(false);
  const [hasFamilyDiscount, setHasFamilyDiscount] = useState(false);

  // Pricing matrix
  const basePrices = {
    adulte_loisir: 95,
    adulte_comp: 130,
    jeune: 80,
  };

  const getPrice = () => {
    let price = basePrices[profile];
    if (hasFamilyDiscount) price = Math.max(0, price - 10);
    if (hasPassSport) price = Math.max(0, price - 50);
    return price;
  };

  return (
    <section id="cotisations" className="py-24 relative bg-[#090E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Tarifs & Inscriptions Clairs</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Estimez votre cotisation annuelle
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Une adhésion tout compris pour la saison entière (septembre à juin) : accès aux 4 créneaux, 
            licence FFBaD officielle, assurance responsabilité civile et volants de pratique fournis.
          </p>
        </div>

        {/* Interactive Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>1. Choisissez votre formule</span>
            </h3>

            {/* Profile Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setProfile('adulte_loisir')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  profile === 'adulte_loisir'
                    ? 'bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1">Populaire</div>
                <div className="text-base font-bold text-white">Adulte Loisir</div>
                <div className="text-xs text-slate-400 mt-1">Dès 18 ans • Jeu libre illimité</div>
                <div className="mt-3 text-sm font-black text-emerald-400">95 € / an</div>
              </button>

              <button
                type="button"
                onClick={() => setProfile('adulte_comp')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  profile === 'adulte_comp'
                    ? 'bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-400 mb-1">Compétition</div>
                <div className="text-base font-bold text-white">Adulte Compétiteur</div>
                <div className="text-xs text-slate-400 mt-1">Interclubs & Tournois FFBaD</div>
                <div className="mt-3 text-sm font-black text-cyan-400">130 € / an</div>
              </button>

              <button
                type="button"
                onClick={() => setProfile('jeune')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  profile === 'jeune'
                    ? 'bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-1">Jeune</div>
                <div className="text-base font-bold text-white">Jeune (15 - 18 ans)</div>
                <div className="text-xs text-slate-400 mt-1">Lycéens & étudiants</div>
                <div className="mt-3 text-sm font-black text-amber-400">80 € / an</div>
              </button>
            </div>

            {/* Reductions / Discounts */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                2. Réductions applicables
              </h4>

              {/* Pass Sport Toggle */}
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={hasPassSport}
                    onChange={(e) => setHasPassSport(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400 bg-slate-800 border-slate-700 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">Éligible au Pass'Sport de l'État</div>
                    <div className="text-[11px] text-slate-400">Aide gouvernementale pour jeunes et bénéficiaires de l'ARS</div>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  -50 €
                </span>
              </label>

              {/* Family discount Toggle */}
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={hasFamilyDiscount}
                    onChange={(e) => setHasFamilyDiscount(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400 bg-slate-800 border-slate-700 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">Réduction Famille (dès le 2e membre)</div>
                    <div className="text-[11px] text-slate-400">Pour les membres d'un même foyer fiscal</div>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  -10 €
                </span>
              </label>
            </div>

            {/* What's included checklist */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Ce qui est toujours inclus :
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Accès aux 4 créneaux (7h30/sem.)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Licence FFBaD & Assurance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Volants fournis pour les séances</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Animations & tournois internes</span>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing Result Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-slate-900 to-[#0F172A] border border-emerald-500/30 p-6 sm:p-8 shadow-2xl shadow-emerald-950/30 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulation personnalisée</span>
              </div>

              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Cotisation annuelle totale</div>
              
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-5xl font-black text-white font-['Outfit'] tracking-tight">
                  {getPrice()} €
                </span>
                <span className="text-sm font-semibold text-slate-400">/ saison complète</span>
              </div>

              <div className="text-xs text-slate-400 mt-2">
                Paiement possible par chèque, espèces ou virement bancaire. Chèques vacances acceptés.
              </div>

              {/* Formula summary */}
              <div className="mt-6 p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Formule sélectionnée :</span>
                  <span className="font-bold text-white capitalize">{profile.replace('_', ' ')}</span>
                </div>
                {hasPassSport && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Aide Pass'Sport :</span>
                    <span className="font-bold">- 50 €</span>
                  </div>
                )}
                {hasFamilyDiscount && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Réduction Famille :</span>
                    <span className="font-bold">- 10 €</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={onOpenTrialModal}
                className="w-full py-4 rounded-2xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 hover:to-cyan-200 transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>S'inscrire ou demander un essai</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-slate-400">
                1 séance d'essai gratuite avant tout engagement définitif.
              </p>
            </div>

          </div>

        </div>

        {/* Documents utiles */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Documents officiels FFBaD pour l'inscription</h4>
              <p className="text-xs text-slate-400 mt-1">
                Formulaire d'inscription, questionnaire de santé adulte et certificat médical officiel.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://champibad.kalisport.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Dossier Kalisport</span>
            </a>

            <a
              href="http://www.ffbad.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>Portail FFBaD</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
