import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-6 lg:py-0">
      {/* Ambient aura behind illustration */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/30 blur-3xl"
      />

      {/* Main glass frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card relative w-full overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        {/* Top window bar */}
        <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
            <span className="ml-2 text-xs font-medium text-slate-400">
              Official Offer Walkthrough
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            4-Step Ready
          </span>
        </div>

        {/* Center ChatGPT-inspired geometric AI Core */}
        <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          {/* Outer rotating dashed orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-cyan-400/25"
          />
          {/* Counter-rotating purple ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-5 rounded-full border border-violet-400/30"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]" />
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_16px_#a78bfa]" />
          </motion.div>

          {/* Radial SVG ChatGPT-inspired 6-petal neural knot */}
          <motion.svg
            viewBox="0 0 200 200"
            className="relative z-10 h-44 w-44 drop-shadow-[0_0_28px_rgba(56,189,248,0.35)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="coreGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
              <linearGradient id="coreGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Six interwoven orbital loops */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <ellipse
                  cx="100"
                  cy="64"
                  rx="24"
                  ry="42"
                  fill="none"
                  stroke="url(#coreGrad1)"
                  strokeWidth="2.2"
                  strokeOpacity="0.8"
                />
                <circle cx="100" cy="24" r="3" fill="#22d3ee" opacity="0.85" />
              </g>
            ))}

            {/* Inner glowing hexagon + core */}
            <circle
              cx="100"
              cy="100"
              r="24"
              fill="#070b18"
              stroke="url(#coreGrad2)"
              strokeWidth="2.5"
            />
          </motion.svg>

          {/* Center pulsing icon */}
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.65)]"
          >
            <Sparkles className="h-6 w-6 text-white" />
          </motion.div>

          {/* Floating badge: Reasoning */}
          <motion.div
            animate={{ y: [-4, 5, -4] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-card absolute -top-1 -left-3 z-20 flex items-center gap-2 rounded-xl px-3 py-2 sm:-left-6"
          >
            <Cpu className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold text-slate-100">
              Advanced Reasoning
            </span>
          </motion.div>

          {/* Floating badge: Image Studio */}
          <motion.div
            animate={{ y: [5, -4, 5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-card absolute -right-3 bottom-6 z-20 flex items-center gap-2 rounded-xl px-3 py-2 sm:-right-6"
          >
            <Wand2 className="h-4 w-4 text-cyan-300" />
            <span className="text-xs font-semibold text-slate-100">
              Image &amp; File Tools
            </span>
          </motion.div>
        </div>

        {/* Bottom preview strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              Account Check
            </div>
            <p className="mt-1 text-sm font-semibold text-white">
              Official Upgrade Page
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
              Zero Third-Party Risk
            </div>
            <p className="mt-1 text-sm font-semibold text-white">
              chatgpt.com Only
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
