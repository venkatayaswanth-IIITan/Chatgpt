import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhatYouGetSection from './components/WhatYouGetSection';
import ClaimOfferSection from './components/ClaimOfferSection';
import ImportantInfoSection from './components/ImportantInfoSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import PrivacyModal from './components/PrivacyModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const timer = window.setTimeout(
      () => setIsLoading(false),
      prefersReduced ? 0 : 480
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#04060d] text-slate-100">
        {/* Initial Brand Loading Animation */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="page-loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              aria-hidden="true"
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060d]"
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-400 p-[1px] shadow-[0_0_40px_rgba(56,189,248,0.45)]">
                  <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#070b18]">
                    <Sparkles className="h-7 w-7 animate-pulse text-cyan-300" />
                  </div>
                </div>
                <div className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Particle & Gradient Background */}
        <ParticleBackground />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection />
          <HowItWorksSection />
          <WhatYouGetSection />
          <ClaimOfferSection />
          <ImportantInfoSection />
          <FaqSection />
        </main>

        {/* Footer */}
        <div className="relative z-10">
          <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
        </div>

        {/* Privacy Policy Modal */}
        <PrivacyModal
          isOpen={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
        />

        {/* Floating Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="glass-card glass-card-hover fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-cyan-300"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
