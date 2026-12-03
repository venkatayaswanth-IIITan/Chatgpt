import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Gift, Mail, Sparkles, UserPlus } from 'lucide-react';
import { STEPS } from '../data/guideData';

const ICON_MAP = {
  Mail,
  UserPlus,
  Gift,
  Sparkles,
};

export default function HowItWorksSection() {
  const [completedSteps, setCompletedSteps] = useState([]);

  const toggleStep = (id) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent = (completedSteps.length / STEPS.length) * 100;

  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-violet-200 uppercase">
            How It Works
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Four Simple Steps to{' '}
            <span className="text-gradient-accent">Check Your Offer</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Follow 4 simple steps to check your eligibility and activate an
            official ChatGPT Plus promotional offer, if available.
          </p>

          {/* Interactive Progress Tracker Pill */}
          <div className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-300">
            <span className="font-medium">
              Your Progress: {completedSteps.length} / {STEPS.length} steps
            </span>
            <span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
              <motion.span
                className="block h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </span>
          </div>
        </motion.div>

        {/* Steps Grid + Animated Connector */}
        <div className="relative mt-16">
          {/* Desktop Animated Horizontal Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-16 left-16 hidden h-[2px] bg-white/[0.08] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 shadow-[0_0_18px_rgba(56,189,248,0.6)]"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = ICON_MAP[step.iconName];
              const isDone = completedSteps.includes(step.id);

              return (
                <motion.article
                  key={step.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={`glass-card glass-card-hover group relative flex flex-col justify-between rounded-2xl p-6 ${
                    isDone
                      ? 'border-cyan-400/45 shadow-[0_0_32px_-10px_rgba(34,211,238,0.35)]'
                      : ''
                  }`}
                >
                  <div>
                    {/* Top row: Icon & Step Number */}
                    <div className="mb-6 flex items-center justify-between">
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#070b18] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                        <div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.accent} opacity-20 blur-md transition-opacity group-hover:opacity-45`}
                        />
                        <Icon className="relative h-6 w-6 text-cyan-300" />
                      </div>

                      <span className="font-display text-3xl font-extrabold tracking-tight text-white/15 tabular-nums transition-colors group-hover:text-cyan-300/35">
                        {step.number}
                      </span>
                    </div>

                    {/* Step Pill */}
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-xs font-bold tracking-[0.14em] text-cyan-300 uppercase">
                        {step.label}
                      </span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs font-medium text-slate-400">
                        {step.shortTag}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>

                  {/* Interactive Checklist Toggle */}
                  <button
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    aria-pressed={isDone}
                    className={`mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      isDone
                        ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        isDone
                          ? 'border-cyan-300 bg-cyan-400 text-[#04060d]'
                          : 'border-slate-500'
                      }`}
                    >
                      {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    {isDone ? 'Step Completed' : 'Mark Step Done'}
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
