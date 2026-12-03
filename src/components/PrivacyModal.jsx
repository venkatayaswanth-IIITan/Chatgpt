import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield, X } from 'lucide-react';

export default function PrivacyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="glass-card relative z-10 w-full max-w-lg rounded-2xl border border-white/15 bg-[#090e20]/95 p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="privacy-modal-title"
                    className="font-display text-lg font-bold text-white"
                  >
                    Privacy Policy
                  </h3>
                  <p className="text-xs text-slate-400">
                    ChatGPT Plus Free Access Guide
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy modal"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
              <p>
                This website is a static, independent educational guide. We do
                not require sign-up, collect email addresses, store payment
                details, or ask for your ChatGPT password or OTP codes.
              </p>
              <p>
                Interactive features on this page (such as the 4-step checklist
                and FAQ accordions) run entirely in your browser session and are
                never transmitted to external servers.
              </p>
              <p>
                External links lead directly to official OpenAI domains (
                <span className="text-cyan-300">chatgpt.com</span> and{' '}
                <span className="text-cyan-300">help.openai.com</span>), which
                are governed by OpenAI’s own Privacy Policy and Terms of Use.
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-glow-primary cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-white"
              >
                Got It
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
