import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, ExternalLink, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSent(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10B981', '#06B6D4', '#F59E0B'],
    });
  };

  return (
    <section id="contact" className="py-24 relative bg-[#090E1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Échangeons ensemble</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Contactez le Club ChampiBAD
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Vous avez une question sur les créneaux, les inscriptions en cours d'année 
            ou l'organisation des interclubs ? Nous vous répondons avec plaisir !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Téléphone / SMS</div>
                <a
                  href="tel:0628144512"
                  className="text-lg font-bold text-white hover:text-emerald-400 transition-colors block mt-1"
                >
                  06 28 14 45 12
                </a>
                <p className="text-xs text-slate-400 mt-0.5">Aurélien Reymond (Président du club)</p>
              </div>
            </div>

            {/* Email Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Adresse E-mail</div>
                <a
                  href="mailto:champibad@gmail.com"
                  className="text-lg font-bold text-white hover:text-cyan-400 transition-colors block mt-1"
                >
                  champibad@gmail.com
                </a>
                <p className="text-xs text-slate-400 mt-0.5">Réponse rapide assurée</p>
              </div>
            </div>

            {/* Address Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Siège Social</div>
                <div className="text-sm font-bold text-white mt-1">1C rue du Poirier de la Mariée</div>
                <p className="text-xs text-slate-400 mt-0.5">54250 Champigneulles • Meurthe-et-Moselle</p>
              </div>
            </div>

            {/* Kalisport Portal */}
            <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-white">Espace Gestion Kalisport</div>
                  <div className="text-[11px] text-slate-400">Portail officiel des résultats & pronos</div>
                </div>
              </div>
              <a
                href="https://champibad.kalisport.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Ouvrir Kalisport"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800">
            {!sent ? (
              <form onSubmit={handleSendMessage} className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">Envoyez-nous un message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Votre Nom *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jean Dupont"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Votre E-mail *</label>
                    <input
                      type="email"
                      required
                      placeholder="jean.dupont@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Objet du message *</label>
                  <input
                    type="text"
                    required
                    placeholder="Renseignement inscription / tournoi / créneaux"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Votre message *</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Bonjour, je souhaiterais savoir s'il reste des places disponibles..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 hover:to-cyan-200 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer mon message</span>
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white font-['Outfit']">Message transmis !</h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Merci <strong>{form.name}</strong>, les responsables de ChampiBAD ont bien reçu votre demande et vous répondront très rapidement.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-xs text-emerald-400 hover:underline cursor-pointer pt-2"
                >
                  Envoyer un autre message
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
