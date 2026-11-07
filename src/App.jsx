import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScheduleTracker from './components/ScheduleTracker';
import ClubValues from './components/ClubValues';
import Simulator from './components/Simulator';
import Events from './components/Events';
import BoardMembers from './components/BoardMembers';
import Faq from './components/Faq';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TrialModal from './components/TrialModal';

export default function App() {
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-black">
      {/* Navigation Header */}
      <Navbar onOpenTrialModal={() => setIsTrialModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section with Interactive Badminton Court visual */}
        <Hero onOpenTrialModal={() => setIsTrialModalOpen(true)} />

        {/* Live Schedule & Locations Tracker */}
        <ScheduleTracker onOpenTrialModal={() => setIsTrialModalOpen(true)} />

        {/* Club Values & Spirit */}
        <ClubValues />

        {/* Membership & Price Simulator */}
        <Simulator onOpenTrialModal={() => setIsTrialModalOpen(true)} />

        {/* Tournaments & Events */}
        <Events onOpenTrialModal={() => setIsTrialModalOpen(true)} />

        {/* Board & Team Members */}
        <BoardMembers />

        {/* FAQ */}
        <Faq />

        {/* Contact Form & Coordinates */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Booking Modal with Confetti Celebration */}
      <TrialModal
        isOpen={isTrialModalOpen}
        onClose={() => setIsTrialModalOpen(false)}
      />
    </div>
  );
}
