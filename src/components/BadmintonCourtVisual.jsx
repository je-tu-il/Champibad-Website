import React, { useState } from 'react';
import { Zap, Activity, Users, Shield } from 'lucide-react';

export default function BadmintonCourtVisual() {
  const [activeZone, setActiveZone] = useState('avant');

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-3xl p-6 glass-panel border border-emerald-500/20 shadow-2xl shadow-emerald-950/40 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400">Terrain Interactif</span>
        </div>
        <span className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60 font-mono">
          Jeu Libre & Double
        </span>
      </div>

      {/* Interactive Court SVG */}
      <div className="relative aspect-[16/10] bg-slate-900/90 rounded-2xl border border-slate-700/80 p-3 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Court markings SVG */}
        <svg viewBox="0 0 500 320" className="w-full h-full drop-shadow-md">
          {/* Main court floor */}
          <rect x="20" y="20" width="460" height="280" rx="6" fill="#0C1527" stroke="#10B981" strokeWidth="2.5" />

          {/* Outer Doubles sidelines */}
          <rect x="20" y="38" width="460" height="244" fill="none" stroke="#22C55E" strokeWidth="1.2" strokeOpacity="0.8" />

          {/* Inner Singles sidelines */}
          <line x1="20" y1="58" x2="480" y2="58" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" />
          <line x1="20" y1="262" x2="480" y2="262" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" />

          {/* Center Line */}
          <line x1="20" y1="160" x2="190" y2="160" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" />
          <line x1="310" y1="160" x2="480" y2="160" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" />

          {/* Short Service Lines */}
          <line x1="190" y1="38" x2="190" y2="282" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.9" />
          <line x1="310" y1="38" x2="310" y2="282" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.9" />

          {/* Long Service Line for Doubles */}
          <line x1="56" y1="38" x2="56" y2="282" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" strokeDasharray="4 3" />
          <line x1="444" y1="38" x2="444" y2="282" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.7" strokeDasharray="4 3" />

          {/* NET in the Center */}
          <g>
            <rect x="247" y="10" width="6" height="300" fill="#E2E8F0" rx="3" filter="drop-shadow(0 0 6px rgba(255,255,255,0.4))" />
            <line x1="250" y1="15" x2="250" y2="305" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx="250" cy="15" r="4" fill="#10B981" />
            <circle cx="250" cy="305" r="4" fill="#10B981" />
          </g>

          {/* Trajectory / Smashing Arc */}
          <path
            d="M 120,90 Q 250,20 380,180"
            fill="none"
            stroke="url(#arcGradient)"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="animate-pulse"
          />

          {/* Shuttlecock icon at apex / smash point */}
          <g transform="translate(372, 172) rotate(45)">
            <circle cx="0" cy="0" r="7" fill="#22C55E" className="animate-ping opacity-75" />
            <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
            <path d="M -4,-3 L -12,-12 L -2,-10 Z" fill="#22C55E" opacity="0.8" />
            <path d="M 4,-3 L 12,-12 L 2,-10 Z" fill="#22C55E" opacity="0.8" />
          </g>

          {/* Player avatars on court */}
          <g transform="translate(100, 100)" className="cursor-pointer">
            <circle cx="0" cy="0" r="14" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">J1</text>
          </g>
          <g transform="translate(100, 220)" className="cursor-pointer">
            <circle cx="0" cy="0" r="14" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">J2</text>
          </g>
          <g transform="translate(390, 100)" className="cursor-pointer">
            <circle cx="0" cy="0" r="14" fill="#059669" stroke="#10B981" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">J3</text>
          </g>
          <g transform="translate(410, 220)" className="cursor-pointer">
            <circle cx="0" cy="0" r="14" fill="#059669" stroke="#10B981" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">J4</text>
          </g>

          <defs>
            <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#22C55E" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Overlay Speed pill */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur border border-emerald-500/40 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-lg">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-200">Smash : <strong className="text-emerald-400">300+ km/h</strong></span>
        </div>
      </div>

      {/* Interactive Micro Features */}
      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-2.5">
          <div className="text-emerald-400 font-bold text-sm">Pratique Libre</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Dès 15 ans</div>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-2.5">
          <div className="text-cyan-400 font-bold text-sm">2 Gymnases</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Champigneulles</div>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-2.5">
          <div className="text-amber-400 font-bold text-sm">FFBaD</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Club Affilié</div>
        </div>
      </div>
    </div>
  );
}
