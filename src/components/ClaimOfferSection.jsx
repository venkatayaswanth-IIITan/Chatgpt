import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/guideData';

export default function ClaimOfferSection() {
  return (
    <section id="claim-offer" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12 lg:p-16"
        >
          {/* Animated gradient glow backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[80%] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/35 via-blue-500/30 to-cyan-400/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Official Verification Portal
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Explore Your{' '}
              <span className="text-gradient-ai">Free Access?</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Check your account and see whether an official promotional offer
              is available.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={OFFICIAL_URLS.chatgpt}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow-primary inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold text-white sm:w-auto"
              >
                Visit Official ChatGPT
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={OFFICIAL_URLS.guidelines}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold text-slate-100 sm:w-auto"
              >
                <BookOpen className="h-4 w-4 text-violet-300" />
                Read Official Promotion Guidelines
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
