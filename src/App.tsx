import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofMetricsBar } from './components/ProofMetricsBar';
import { ResultsShowcase } from './components/ResultsShowcase';
import { TRFModal } from './components/TRFModal';
import { ScoreUpgradeSandbox } from './components/ScoreUpgradeSandbox';
import { SprintCalculator } from './components/SprintCalculator';
import { Methodology } from './components/Methodology';
import { Courses } from './components/Courses';
import { Instructors } from './components/Instructors';
import { StudentStories } from './components/StudentStories';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTRFId, setSelectedTRFId] = useState<string | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (courseId?: string) => {
    setSelectedCourseId(courseId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleOpenTRF = (studentId: string) => {
    setSelectedTRFId(studentId);
  };

  const handleCloseTRF = () => {
    setSelectedTRFId(null);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-oxford-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 flex flex-col justify-between">
      {/* Navigation Header */}
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onScrollToSection={handleScrollToSection}
      />

      <main className="flex-1">
        {/* 1. Hero Section with Thesis, Real Score Badge, Immediate Proof */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenTRF={handleOpenTRF}
          onScrollToSection={handleScrollToSection}
        />

        {/* 2. Statistical Proof Metrics Bar */}
        <ProofMetricsBar />

        {/* 3. Core Showcase: Real Verified Student Scores (7.0, 7.5, 8.0+), Audio Speaking, and Essay Upgrades */}
        <ResultsShowcase
          onOpenTRF={handleOpenTRF}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 4. Interactive Sandbox: Band 6.0 vs Band 7.5 Upgrade Mechanics */}
        <ScoreUpgradeSandbox />

        {/* 5. Interactive Sprint & Velocity Calculator */}
        <SprintCalculator
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 6. Rapid-Learning Methodology & Comparison Matrix */}
        <Methodology />

        {/* 7. Sprint Programs, Pricing & Formal Guarantees */}
        <Courses
          onOpenBooking={handleOpenBooking}
        />

        {/* 8. Certified Examiners & Lead Instructors */}
        <Instructors />

        {/* 9. Student Stories & Video Reviews */}
        <StudentStories />

        {/* 10. Frequently Asked Questions */}
        <FAQ
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onScrollToSection={handleScrollToSection}
      />

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialCourseId={selectedCourseId}
      />

      <TRFModal
        studentId={selectedTRFId}
        onClose={handleCloseTRF}
        onOpenBooking={() => handleOpenBooking()}
      />
    </div>
  );
};

export default App;
