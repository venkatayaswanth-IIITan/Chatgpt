import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cpu,
  FileSpreadsheet,
  Gauge,
  Image,
  Info,
  Layers,
} from 'lucide-react';
import { PLUS_FEATURES } from '../data/guideData';

const FEATURE_ICONS = {
  Cpu,
  Gauge,
  Image,
  FileSpreadsheet,
  BrainCircuit,
  Layers,
};

export default function WhatYouGetSection() {
  return (
    <section id="what-you-get" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-cyan-200 uppercase">
            What You Get
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built for Deeper Thinking,{' '}
            <span className="text-gradient-ai">Speed &amp; Creativity</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            When an eligible promotional offer is activated, ChatGPT Plus
            unlocks upgraded AI capabilities across writing, research, coding,
            and visual creation.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLUS_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.iconName];

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                {/* Soft top-right radial wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gradient-to-br ${feature.gradient} blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] shadow-inner">
                    <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-300">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="font-display relative mt-5 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Subscription Terms Note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-5 py-2.5 text-center text-xs text-slate-400 sm:text-sm"
        >
          <Info className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            Note: Exact features, model availability, and usage limits depend on
            the current official ChatGPT Plus subscription terms.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
