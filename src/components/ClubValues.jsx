import React from 'react';
import { HeartHandshake, Zap, Target, Trophy, Users, Shield, Smile, Sparkles } from 'lucide-react';

export default function ClubValues() {
  const pillars = [
    {
      icon: HeartHandshake,
      title: 'Convivialité & Esprit de Famille',
      description: 'À ChampiBAD, la bonne humeur est reine. On joue dur sur le terrain, et on partage un sourire et un verre à la fin de la séance. Pas d’élitisme, que du plaisir !',
      badge: '100% Bienveillant',
      accent: 'emerald',
    },
    {
      icon: Zap,
      title: 'Liberté Totale de Jeu',
      description: 'Venez aux créneaux qui s’adaptent à votre planning : 1 fois, 2 fois ou les 4 soirs par semaine ! Vous alternez simples et doubles avec tous les adhérents.',
      badge: 'Flexibilité',
      accent: 'cyan',
    },
    {
      icon: Users,
      title: 'Dès 15 ans & Tous Niveaux',
      description: 'Adolescents, adultes, seniors, débutants qui découvrent la raquette ou joueurs aguerris : chacun progresse à son rythme grâce aux conseils des anciens.',
      badge: 'Mixité & Partage',
      accent: 'amber',
    },
    {
      icon: Trophy,
      title: 'Compétition & Interclubs FFBaD',
      description: 'Envie de mesurer vos progrès ? Le club engage des équipes en interclubs 54 et facilite votre participation aux tournois officiels FFBaD de la région.',
      badge: 'Affilié FFBaD',
      accent: 'indigo',
    },
  ];

  return (
    <section id="club" className="py-24 relative bg-[#080C14] overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pourquoi choisir ChampiBAD ?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Bien plus qu'un sport, une véritable communauté
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Fondée sur la passion du volant et le partage, notre association fait bouger Champigneulles 
            depuis de nombreuses années dans un cadre accueillant et dynamique.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <span>Esprit ChampiBAD</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Focus Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/20 p-8 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                La vie du club au fil de l'année
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                Tournois internes, galettes des rois & barbecue de fin de saison
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                ChampiBAD ce ne sont pas seulement des matchs : c’est aussi un calendrier d’animations festives ! 
                Tournoi interne de Noël en double à la mêlée, dégustation de la galette des rois en janvier, 
                soirées crêpes, et le traditionnel barbecue de juin pour clôturer la saison sportive en beauté.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center sm:items-start lg:items-end justify-center">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-xl text-center sm:text-left w-full sm:w-auto">
                <div className="text-xs text-slate-400">Ambiance certifiée</div>
                <div className="text-xl font-bold text-emerald-400 mt-1">Conviviale & Sportive</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Ouvert à tous les Champigneullais & extérieurs</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
