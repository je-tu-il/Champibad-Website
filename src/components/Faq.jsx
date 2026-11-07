import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "À partir de quel âge peut-on rejoindre ChampiBAD ?",
      a: "Le club accueille les joueurs à partir de 15 ans (lycéens, étudiants, adultes et seniors). Nos créneaux sont organisés en pratique libre, ce qui permet à chacun d'évoluer à son rythme aux côtés de partenaires de tous âges.",
    },
    {
      q: "Je suis débutant(e), puis-je m'inscrire ?",
      a: "Oui, à 100% ! ChampiBAD est réputé pour son esprit bienveillant. Aucun prérequis technique n'est demandé : nos adhérents réguliers se feront un plaisir de vous expliquer les règles du service, le comptage des points et les bases des déplacements.",
    },
    {
      q: "Dois-je obligatoirement venir avec un partenaire de jeu ?",
      a: "Pas du tout ! La majorité de nos adhérents viennent seuls. À ChampiBAD, les terrains tournent continuellement : on pose sa raquette, on fait des matchs de double ou de simple, et on change de partenaires toute la soirée.",
    },
    {
      q: "Quel équipement dois-je apporter pour mon premier essai ?",
      a: "Apportez une tenue de sport confortable, une bouteille d'eau et obligatoirement une paire de baskets propres réservées à l'usage intérieur (semelles qui ne marquent pas le sol des gymnases). Nous pouvons vous prêter une raquette de badminton sur place !",
    },
    {
      q: "Puis-je faire une séance d'essai avant de payer ma cotisation ?",
      a: "Tout à fait ! ChampiBAD offre une séance d'essai gratuite sans aucun engagement. Cela vous permet de tester l'ambiance, de voir les terrains et de discuter avec les membres du bureau avant de valider votre adhésion.",
    },
    {
      q: "Comment fonctionne la compétition / interclubs ?",
      a: "Si vous souhaitez disputer des matchs officiels, nous inscrivons une ou plusieurs équipes en Championnat Interclubs Départemental de Meurthe-et-Moselle (FFBaD). Les rencontres ont lieu en soirée en semaine ou le week-end dans une ambiance très conviviale.",
    },
  ];

  return (
    <section id="faq" className="py-24 relative bg-[#080C14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Foire Aux Questions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Tout ce que vous devez savoir avant de chausser vos baskets
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Une question sur les inscriptions, le matériel ou l'accès aux gymnases ? 
            Retrouvez les réponses les plus fréquentes ci-dessous.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-200 border ${
                  isOpen
                    ? 'bg-slate-900/90 border-emerald-500/40 shadow-lg shadow-emerald-950/20'
                    : 'glass-panel border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white pr-4">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-emerald-400 text-slate-950 rotate-180' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
