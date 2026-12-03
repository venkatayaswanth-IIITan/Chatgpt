import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../data/guideData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#04060d]/80 py-3 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 p-[1px] shadow-[0_0_24px_-4px_rgba(59,130,246,0.65)] transition-transform duration-300 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#070b18]">
              <Sparkles className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              ChatGPT Plus
            </span>
            <span className="text-[11px] font-medium tracking-wider text-cyan-300/85 uppercase">
              Free Access Guide
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#claim-offer"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#claim-offer');
            }}
            className="btn-glow-primary hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white md:inline-flex"
          >
            Check Eligibility
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#080d1e]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-white/[0.07] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#claim-offer"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#claim-offer');
                }}
                className="btn-glow-primary mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-white"
              >
                Check Eligibility
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
