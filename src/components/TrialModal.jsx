import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Calendar, MapPin, Send, Trophy, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TrialModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    slot: 'Lundi 20h00 (Gymnase du Collège)',
    level: 'Débutant',
    needRacket: 'Non',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Fire fireworks confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22C55E', '#06B6D4', '#FACC15', '#38BDF8'],
    });
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#0B1220] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-emerald-950/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative corner glows */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Offre Découverte ChampiBAD
              </span>
            </div>

            <h3 className="text-2xl font-black text-white font-['Outfit']">
              Réserver votre séance d'essai gratuite
            </h3>
            <p className="text-xs text-slate-300 mt-1 mb-6">
              Aucun engagement, venez tester les terrains et rencontrer les joueurs lors d'un de nos 4 créneaux.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Alex Dupont"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Numéro de Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="ex: 06 12 34 56 78"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Adresse E-mail *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ex: alex.dupont@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Créneau préféré
                  </label>
                  <select
                    value={formData.slot}
                    onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
                  >
                    <option value="Lundi 20h00 (Gymnase du Collège)">Lundi 20h00 — Collège</option>
                    <option value="Mardi 20h00 (Gymnase du Collège)">Mardi 20h00 — Collège</option>
                    <option value="Jeudi 20h00 (Complexe Bellefontaine)">Jeudi 20h00 — Bellefontaine</option>
                    <option value="Samedi 09h30 (Complexe Bellefontaine)">Samedi 09h30 — Bellefontaine</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Besoin d'un prêt de raquette ?
                  </label>
                  <select
                    value={formData.needRacket}
                    onChange={(e) => setFormData({ ...formData, needRacket: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 cursor-pointer"
                  >
                    <option value="Non">Non, j'ai ma raquette</option>
                    <option value="Oui">Oui, merci de m'en prêter une</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Message ou question (optionnel)
                </label>
                <textarea
                  rows="2"
                  placeholder="ex: Je viens avec un ami, à quelle heure arriver ?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-2xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 hover:to-cyan-200 transition-all duration-200 shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Confirmer ma demande d'essai gratuit</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400">
                Pensez à apporter des chaussures de sport propres à semelle non marquante pour la salle.
              </p>
            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="py-6 text-center space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white font-['Outfit']">
                Demande envoyée avec succès !
              </h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Merci <strong className="text-emerald-400">{formData.name}</strong> ! Le club ChampiBAD a bien reçu votre réservation pour le créneau :
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 text-left max-w-sm mx-auto text-xs space-y-1.5">
              <div className="text-slate-400 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span className="text-white font-bold">{formData.slot}</span>
              </div>
              <div className="text-slate-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Champigneulles (54250)</span>
              </div>
              <div className="text-slate-400 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Prêt de raquette : <strong className="text-white">{formData.needRacket}</strong></span>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Un membre du bureau vous contactera sous 24h par email ou SMS au <strong>{formData.phone}</strong>.
            </p>

            <button
              onClick={resetAndClose}
              className="px-6 py-3 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-md cursor-pointer"
            >
              Fermer la fenêtre
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
