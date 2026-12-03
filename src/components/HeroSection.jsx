import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import HeroIllustration from './HeroIllustration';

export default function HeroSection() {
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Required Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span className="text-xs font-bold tracking-[0.16em] text-cyan-200 uppercase">
                AI ACCESS GUIDE 2026
              </span>
            </div>

            {/* Concept Headline */}
            <p className="mb-3 text-sm font-semibold tracking-wide text-violet-300 sm:text-base">
              Unlock ChatGPT Plus. Explore Your Free Access Opportunity.
            </p>

            {/* Hero Main Heading */}
            <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.45rem]">
              Get More From AI.{' '}
              <span className="text-gradient-ai">
                Explore ChatGPT Plus for Free.
              </span>
            </h1>

            {/* Hero Description */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Want to experience advanced AI features? Follow our simple
              step-by-step guide to check whether you qualify for a free ChatGPT
              Plus promotional offer.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#claim-offer')}
                className="btn-glow-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white"
              >
                Check Eligibility
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#how-it-works')}
                className="glass-card glass-card-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-slate-100"
              >
                Explore Steps
                <ArrowDownRight className="h-4 w-4 text-cyan-300" />
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                Official ChatGPT workflow only
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-violet-400" />
                Independent educational guide
              </span>
            </div>
          </motion.div>

          {/* Right Column: Abstract AI Illustration */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
