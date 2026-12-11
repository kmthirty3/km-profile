import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('YouTube & Talking Head');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_INFO.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  const handleResetAndClose = () => {
    setSent(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-xl rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/20 bg-[#0C0C0C] p-6 sm:p-10 text-[#D7E2EA] my-auto"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                  Start a project with {CONTACT_INFO.name}
                </p>
                <h2
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none"
                >
                  Get in touch
                </h2>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="cursor-pointer w-11 h-11 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Direct Contact Channels */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/25 px-3.5 py-1.5 uppercase tracking-wider text-[#D7E2EA]/85 hover:border-[#D7E2EA] transition-colors"
              >
                WhatsApp: {CONTACT_INFO.whatsappDisplay}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/25 px-3.5 py-1.5 uppercase tracking-wider text-[#D7E2EA]/85 hover:border-[#D7E2EA] transition-colors"
              >
                {CONTACT_INFO.facebookDisplay}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {sent ? (
              <div className="py-10 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#D7E2EA]/60 flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#D7E2EA]" />
                </div>
                <h3 className="text-xl font-medium uppercase tracking-wide">
                  Inquiry Ready
                </h3>
                <p className="text-sm text-[#D7E2EA]/70 max-w-sm leading-relaxed">
                  Thank you, {name}. Your {scope.toLowerCase()} brief is ready — you can also message
                  directly on WhatsApp or email {CONTACT_INFO.email}.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${scope} — ${name}`,
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nFocus: ${scope}\n\n${message}`,
                    )}`}
                    className="rounded-full border border-[#D7E2EA]/50 hover:border-[#D7E2EA] px-7 py-3 text-xs font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    Open Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="cursor-pointer rounded-full border border-[#D7E2EA]/30 px-7 py-3 text-xs font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    Back to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                    Your Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Kim"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                    Email Address
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                  Service Focus
                  <div className="flex flex-wrap gap-2">
                    {[
                      'YouTube & Talking Head',
                      'Commercials & AI Ads',
                      'Cinematic Events',
                      'Music Videos & TV',
                      'Influencer Reels',
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                          scope === item
                            ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                            : 'border border-[#D7E2EA]/25 text-[#D7E2EA]/80 hover:border-[#D7E2EA]/60'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                  Project Details
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your raw footage link, pacing references, and target deadline..."
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA] resize-none"
                  />
                </label>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? `Copied ${CONTACT_INFO.email}` : `Copy ${CONTACT_INFO.email}`}
                  </button>

                  <button
                    type="submit"
                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '1px solid rgba(255, 255, 255, 0.55)',
                      outlineOffset: '-2px',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
