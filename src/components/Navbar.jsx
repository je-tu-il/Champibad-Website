import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Menu, X, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export default function Navbar({ onOpenTrialModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Le Club', href: '#club' },
    { name: 'Créneaux & Lieux', href: '#creneaux' },
    { name: 'Cotisations', href: '#cotisations' },
    { name: 'Événements', href: '#evenements' },
    { name: 'Le Bureau', href: '#bureau' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080C14]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-black/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-cyan-400 p-[2px] shadow-lg shadow-emerald-500/25 transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#0B1220] rounded-[14px] flex items-center justify-center overflow-hidden">
                <img src="/shuttle.svg" alt="ChampiBAD Icon" className="w-7 h-7 drop-shadow-sm group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white font-['Outfit']">
                  Champi<span className="text-emerald-400">BAD</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  54
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Champigneulles Badminton</p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#creneaux"
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-emerald-400 px-3 py-2 rounded-xl transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>4 créneaux / sem.</span>
            </a>

            <button
              onClick={onOpenTrialModal}
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 hover:from-emerald-300 hover:to-cyan-300 transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Séance Gratuite</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenTrialModal}
              className="text-xs font-bold px-3 py-1.5 bg-emerald-400 text-slate-950 rounded-full"
            >
              Essai Offert
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0B1220]/95 backdrop-blur-2xl border-b border-slate-800 px-4 pt-3 pb-6 mt-2 space-y-2 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="py-2 border-b border-slate-800 mb-2">
            <div className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">
              Club affilié FFBaD
            </div>
            <p className="text-xs text-slate-400">Pratique libre à Champigneulles dès 15 ans</p>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-300 shadow-lg shadow-emerald-500/20"
            >
              <Sparkles className="w-4 h-4" />
              Réserver 1 séance d'essai offerte
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
