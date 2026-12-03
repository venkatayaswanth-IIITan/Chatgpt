import { ExternalLink, Sparkles } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/guideData';

export default function Footer({ onOpenPrivacy }) {
  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#03050b]/90 pt-14 pb-12 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 p-[1px]">
              <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#070b18]">
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </span>
            </span>
            <div>
              <p className="font-display text-base font-bold text-white">
                ChatGPT Plus Free Access Guide
              </p>
              <p className="text-xs text-slate-400">
                AI Access Guide 2026 • Independent Educational Resource
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-300"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="transition-colors hover:text-cyan-300"
            >
              Home
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#how-it-works');
              }}
              className="transition-colors hover:text-cyan-300"
            >
              How It Works
            </a>
            <a
              href={OFFICIAL_URLS.chatgpt}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
            >
              Official ChatGPT
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={OFFICIAL_URLS.guidelines}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
            >
              Promotion Guidelines
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="cursor-pointer transition-colors hover:text-cyan-300"
            >
              Privacy Policy
            </button>
          </nav>
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-10 border-t border-white/[0.07] pt-7">
          <p className="max-w-4xl text-xs leading-relaxed text-slate-400 sm:text-sm">
            This is an independent educational guide and is not affiliated with,
            endorsed by, or sponsored by OpenAI. All promotions are subject to
            official eligibility requirements and terms.
          </p>
        </div>
      </div>
    </footer>
  );
}
