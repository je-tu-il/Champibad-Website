import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Navigation, CheckCircle2, AlertCircle, Sparkles, Filter } from 'lucide-react';

export default function ScheduleTracker({ onOpenTrialModal }) {
  const [filter, setFilter] = useState('all');

  // Compute live current day info
  const dayIndex = new Date().getDay(); // 0 is Sunday, 1 Monday, etc.

  const sessions = [
    {
      id: 'mon',
      day: 'Lundi',
      dayIndex: 1,
      time: '20h00 - 22h30',
      duration: '2h30 de jeu',
      gym: 'Gymnase du Collège Julien Gracq',
      category: 'college',
      address: 'Rue de Nancy, 54250 Champigneulles',
      type: 'Pratique libre • Simples & Doubles',
      status: dayIndex === 1 ? 'Aujourd’hui' : (dayIndex === 0 ? 'Demain' : 'Hebdomadaire'),
      badgeColor: 'emerald',
      features: ['6 terrains de badminton', 'Vestiaires & douches', 'Parking sur place', 'Ambiance conviviale'],
      mapsUrl: 'https://maps.google.com/?q=Gymnase+du+College+Champigneulles',
    },
    {
      id: 'tue',
      day: 'Mardi',
      dayIndex: 2,
      time: '20h00 - 22h30',
      duration: '2h30 de jeu',
      gym: 'Gymnase du Collège Julien Gracq',
      category: 'college',
      address: 'Rue de Nancy, 54250 Champigneulles',
      type: 'Pratique libre • Tous niveaux',
      status: dayIndex === 2 ? 'Aujourd’hui' : (dayIndex === 1 ? 'Demain' : 'Hebdomadaire'),
      badgeColor: 'emerald',
      features: ['6 terrains', 'Rotation dynamique', 'Matchs d’entraînement', 'Conseils entre joueurs'],
      mapsUrl: 'https://maps.google.com/?q=Gymnase+du+College+Champigneulles',
    },
    {
      id: 'thu',
      day: 'Jeudi',
      dayIndex: 4,
      time: '20h00 - 22h00',
      duration: '2h00 de jeu',
      gym: 'Complexe Sportif de Bellefontaine',
      category: 'bellefontaine',
      address: 'Rue de Bellefontaine, 54250 Champigneulles',
      type: 'Pratique libre & Interclubs',
      status: dayIndex === 4 ? 'Aujourd’hui' : (dayIndex === 3 ? 'Demain' : 'Hebdomadaire'),
      badgeColor: 'cyan',
      features: ['Grand complexe moderne', 'Préparation interclubs', 'Vestiaires spacieux', 'Accès facile'],
      mapsUrl: 'https://maps.google.com/?q=Complexe+Sportif+Bellefontaine+Champigneulles',
    },
    {
      id: 'sat',
      day: 'Samedi',
      dayIndex: 6,
      time: '09h30 - 12h00',
      duration: '2h30 de jeu',
      gym: 'Complexe Sportif de Bellefontaine',
      category: 'bellefontaine',
      address: 'Rue de Bellefontaine, 54250 Champigneulles',
      type: 'Pratique libre du week-end',
      status: dayIndex === 6 ? 'Aujourd’hui' : (dayIndex === 5 ? 'Demain' : 'Hebdomadaire'),
      badgeColor: 'cyan',
      features: ['Créneau matinal détendu', 'Idéal pour bien démarrer le week-end', 'Simples ou doubles libres'],
      mapsUrl: 'https://maps.google.com/?q=Complexe+Sportif+Bellefontaine+Champigneulles',
    },
  ];

  const filteredSessions = filter === 'all' 
    ? sessions 
    : sessions.filter(s => s.category === filter);

  // Status helper text
  const getNextSessionText = () => {
    switch(dayIndex) {
      case 1: return "Séance aujourd'hui au Gymnase du Collège (20h00 - 22h30)";
      case 2: return "Séance ce soir au Gymnase du Collège (20h00 - 22h30)";
      case 3: return "Prochaine séance demain jeudi à Bellefontaine (20h00 - 22h00)";
      case 4: return "Séance ce soir au Complexe Bellefontaine (20h00 - 22h00)";
      case 5: return "Prochaine séance demain matin à Bellefontaine (09h30 - 12h00)";
      case 6: return "Séance ce matin à Bellefontaine (09h30 - 12h00)";
      default: return "Prochaine séance lundi soir au Collège (20h00 - 22h30)";
    }
  };

  return (
    <section id="creneaux" className="py-24 relative bg-[#090E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>Créneaux Hebdomadaires 2024–2025</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            4 rendez-vous par semaine sur 2 sites
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            ChampiBAD met à disposition <strong className="text-white">4 créneaux de jeu libre</strong> chaque semaine 
            à Champigneulles. Venez quand vous le souhaitez, avec ou sans partenaire !
          </p>

          {/* Live Dynamic Status Ribbon */}
          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-800/90 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold text-emerald-300">
              {getNextSessionText()}
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filter === 'all'
                  ? 'bg-emerald-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Tous les créneaux (4)
            </button>
            <button
              onClick={() => setFilter('college')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filter === 'college'
                  ? 'bg-emerald-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Gymnase du Collège (Lun & Mar)
            </button>
            <button
              onClick={() => setFilter('bellefontaine')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                filter === 'bellefontaine'
                  ? 'bg-emerald-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Complexe Bellefontaine (Jeu & Sam)
            </button>
          </div>
        </div>

        {/* Sessions Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSessions.map((session) => {
            const isToday = session.dayIndex === dayIndex;

            return (
              <div
                key={session.id}
                className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 border flex flex-col justify-between ${
                  isToday
                    ? 'bg-gradient-to-br from-emerald-950/40 via-slate-900/90 to-slate-900/90 border-emerald-500/50 shadow-2xl shadow-emerald-950/40'
                    : 'glass-panel glass-panel-hover border-slate-800'
                }`}
              >
                {/* Header of card */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
                        {session.day}
                      </span>
                      {isToday && (
                        <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-400 text-slate-950 shadow-sm animate-pulse">
                          Aujourd'hui
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700/60">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs font-bold text-slate-200">{session.time}</span>
                    </div>
                  </div>

                  {/* Gymnase Name & Address */}
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                      {session.gym}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 pl-6">{session.address}</p>
                  </div>

                  {/* Type of practice */}
                  <div className="mb-5 inline-block text-xs font-semibold text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    {session.type} • {session.duration}
                  </div>

                  {/* Facility perks checklist */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-3 border-t border-slate-800/80 mb-6">
                    {session.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    onClick={onOpenTrialModal}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-md shadow-emerald-500/15 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Venir essayer sur ce créneau</span>
                  </button>

                  <a
                    href={session.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto py-3 px-4 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Itinéraire</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Practical info banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800/80 to-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Conseil pratique pour votre première séance</h4>
              <p className="text-xs text-slate-300 mt-1">
                Munissez-vous d'une tenue de sport, d'une gourde et impérativement de{' '}
                <strong className="text-emerald-300">chaussures de sport propres réservées aux salles intérieures</strong>{' '}
                (semelles non marquantes). Des raquettes peuvent vous être prêtées pour l'essai !
              </p>
            </div>
          </div>
          <button
            onClick={onOpenTrialModal}
            className="shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500/40 transition-all cursor-pointer"
          >
            Poser une question au club
          </button>
        </div>

      </div>
    </section>
  );
}
