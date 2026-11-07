import React from 'react';
import { Calendar, Trophy, Sparkles, Flame, PartyPopper, Users, ArrowUpRight } from 'lucide-react';

export default function Events({ onOpenTrialModal }) {
  const events = [
    {
      date: 'Novembre - Mars',
      title: 'Championnat Interclubs FFBaD 54',
      badge: 'Officiel FFBaD',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      description: 'L’équipe de ChampiBAD défend les couleurs du club lors des rencontres départementales face aux autres clubs de Meurthe-et-Moselle (Nancy, Villers, Toul, Saint-Max...).',
      icon: Trophy,
    },
    {
      date: 'Décembre',
      title: 'Tournoi Interne de Noël à la Mêlée',
      badge: 'Tradition Club',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      description: 'Un tournoi festif en double avec tirage au sort des paires : joueurs aguerris et débutants font équipe dans une ambiance conviviale avec papillotes et surprises.',
      icon: Sparkles,
    },
    {
      date: 'Janvier',
      title: 'Soirée Galette des Rois & Matchs Fluo',
      badge: 'Convivialité',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'Après l’effort sur le court, place à la dégustation des galettes offertes par l’association pour couronner les rois et reines du smash.',
      icon: PartyPopper,
    },
    {
      date: 'Juin',
      title: 'Tournoi de Fin de Saison & Barbecue',
      badge: 'Clôture de Saison',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      description: 'La grande fête de clôture annuelle avec mini-olympiades de badminton, remise des récompenses et barbecue géant partagé entre adhérents et familles.',
      icon: Flame,
    },
  ];

  return (
    <section id="evenements" className="py-24 relative bg-[#090E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Agenda & Compétitions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Les temps forts de la saison ChampiBAD
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Tout au long de l'année, nous combinons le frisson de la compétition sportive 
            avec de grands moments de partage entre adhérents.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((ev, index) => {
            const Icon = ev.icon;
            return (
              <div
                key={index}
                className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                      {ev.date}
                    </span>
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${ev.badgeColor}`}>
                      {ev.badge}
                    </span>
                  </div>

                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-emerald-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-['Outfit']">
                      {ev.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pl-14">
                    {ev.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Ouvert à tous les adhérents</span>
                  <button
                    onClick={onOpenTrialModal}
                    className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Participer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
