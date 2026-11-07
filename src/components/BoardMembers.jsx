import React from 'react';
import { Mail, Phone, ShieldCheck, UserCheck, Award, Heart } from 'lucide-react';

export default function BoardMembers() {
  const members = [
    {
      name: 'Aurélien Reymond',
      role: 'Président du Club',
      tag: 'Direction & Dynamique',
      description: 'Garant de l’esprit convivial du club, de l’organisation des séances et des relations avec la mairie et la FFBaD.',
      phone: '06 28 14 45 12',
      email: 'champibad@gmail.com',
      avatar: 'AR',
      accent: 'emerald',
    },
    {
      name: 'David Nanquette',
      role: 'Secrétaire Général',
      tag: 'Inscriptions & Administratif',
      description: 'En charge du suivi des adhésions, des licences FFBaD, de la communication interne et du planning des compétitions.',
      phone: null,
      email: 'champibad@gmail.com',
      avatar: 'DN',
      accent: 'cyan',
    },
    {
      name: 'Elodie Gérard',
      role: 'Trésorière',
      tag: 'Gestion & Finances',
      description: 'Supervise la gestion financière de l’association, les commandes de matériel (volants, filets) et les partenariats.',
      phone: null,
      email: 'champibad@gmail.com',
      avatar: 'EG',
      accent: 'amber',
    },
  ];

  return (
    <section id="bureau" className="py-24 relative bg-[#080C14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Une équipe bénévole dévouée</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Le Bureau & Les Bénévoles de ChampiBAD
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Derrière chaque smash et chaque éclat de rire, une équipe investie veille au bon fonctionnement 
            du club et à l'accueil de chaque nouvel adhérent.
          </p>
        </div>

        {/* Board Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div
              key={index}
              className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between"
            >
              <div>
                {/* Avatar and role */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-cyan-500 p-[2px] shadow-lg shadow-emerald-500/20 shrink-0">
                    <div className="w-full h-full bg-[#0B1220] rounded-[14px] flex items-center justify-center font-black text-xl text-white font-['Outfit']">
                      {member.avatar}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {member.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{member.name}</h3>
                    <p className="text-xs text-slate-400">{member.role}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {member.description}
                </p>
              </div>

              {/* Contact direct */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2 text-xs">
                {member.phone && (
                  <a
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{member.phone}</span>
                  </a>
                )}
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{member.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Association headquarters card */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Siège Social de l'association</div>
            <div className="text-sm font-semibold text-white mt-0.5">
              1C rue du Poirier de la Mariée, 54250 Champigneulles
            </div>
            <div className="text-xs text-slate-400">Association loi 1901 déclarée en préfecture de Meurthe-et-Moselle</div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/60">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400/20" />
            <span>100% Passion Badminton</span>
          </div>
        </div>

      </div>
    </section>
  );
}
