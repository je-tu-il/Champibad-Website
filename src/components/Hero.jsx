import React from 'react';
import { ArrowRight, Sparkles, MapPin, ShieldCheck, Flame, Users2, Trophy, Clock } from 'lucide-react';
import BadmintonCourtVisual from './BadmintonCourtVisual';

export default function Hero({ onOpenTrialModal }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden glow-mesh court-pattern">
      {/* Dynamic Background Light Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Pill Tags */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Affilié Fédération Française de Badminton (FFBaD)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700/60">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                Champigneulles (54)
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-['Outfit'] leading-[1.08]">
              Le Badminton qui fait{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                vibrer Champigneulles
              </span>.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Que vous cherchiez la <strong className="text-white font-semibold">pratique libre sans prise de tête</strong>, 
              le plaisir de transpirer entre amis ou le frisson des <strong className="text-emerald-400 font-semibold">tournois et interclubs</strong>, 
              rejoignez ChampiBAD dans une ambiance chaleureuse et dynamique.
            </p>

            {/* Quick Benefits Bullet List */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Ouvert dès 15 ans • Tout niveau</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>4 créneaux par semaine</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Prêt de raquette pour essai</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-sm font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300 hover:from-emerald-300 hover:to-cyan-200 transition-all duration-300 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 cursor-pointer group"
              >
                <span>Réserver 1 séance d'essai offerte</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#creneaux"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all duration-200"
              >
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Consulter les horaires</span>
              </a>
            </div>

            {/* Micro assurance */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Essai sans engagement • Venez en tenue de sport avec baskets propres d'intérieur</span>
            </div>

          </div>

          {/* Right Column: Interactive 3D Badminton Visual Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <BadmintonCourtVisual />
          </div>

        </div>

        {/* Highlight Stats Strip */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-center">
            <div className="flex justify-center mb-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">4 Créneaux</div>
            <p className="text-xs text-slate-400 mt-1">Du lundi au samedi</p>
          </div>

          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-center">
            <div className="flex justify-center mb-2">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <MapPin className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">2 Gymnases</div>
            <p className="text-xs text-slate-400 mt-1">Collège & Bellefontaine</p>
          </div>

          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-center">
            <div className="flex justify-center mb-2">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Trophy className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">FFBaD</div>
            <p className="text-xs text-slate-400 mt-1">Affiliation officielle</p>
          </div>

          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-center">
            <div className="flex justify-center mb-2">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <Users2 className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">100% Convivial</div>
            <p className="text-xs text-slate-400 mt-1">Jeu libre, double & tournois</p>
          </div>
        </div>

      </div>
    </section>
  );
}
