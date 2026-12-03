import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { DISCLAIMER_POINTS } from '../data/guideData';

export default function ImportantInfoSection() {
  return (
    <section id="important-info" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-2xl border border-amber-400/25 bg-gradient-to-br from-amber-500/[0.08] via-[#0b1124]/90 to-violet-500/[0.06] p-6 shadow-[0_20px_50px_-20px_rgba(245,158,11,0.2)] backdrop-blur-xl sm:p-8"
        >
          {/* Subtle top border accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400/0 via-amber-400/70 to-amber-400/0"
          />

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 text-amber-300">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Important Information
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                  <ShieldCheck className="h-3 w-3" />
                  Read Before Claiming
                </span>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {DISCLAIMER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-sm leading-relaxed text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
