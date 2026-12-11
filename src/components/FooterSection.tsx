import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { CONTACT_INFO } from '../data/portfolioData';

export function FooterSection() {
  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] border-t border-white/10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-12 sm:pb-16"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none mb-5"
            style={{ fontSize: 'clamp(3rem, 9vw, 110px)' }}
          >
            LET&apos;S CREATE
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20}>
          <p className="text-[#D7E2EA]/80 text-sm sm:text-base md:text-lg max-w-md leading-relaxed mb-8">
            Send over your raw footage or project brief—happy to cut a quick
            sample clip to match your exact style.
          </p>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-block rounded-full px-10 py-3.5 text-white text-xs sm:text-sm font-semibold uppercase tracking-widest mb-8 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0"
            style={{
              background:
                'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow:
                '0px 4px 14px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
              outline: '1px solid rgba(255, 255, 255, 0.55)',
              outlineOffset: '-2px',
            }}
          >
            EMAIL ME
          </a>
        </FadeIn>

        <FadeIn delay={0.2} y={20} className="w-full">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
            <a
              href={CONTACT_INFO.driveFolderUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 bg-[#12161A] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/60 transition-colors whitespace-nowrap shrink-0"
            >
              GOOGLE DRIVE PORTFOLIO
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 bg-[#12161A] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/60 transition-colors whitespace-nowrap shrink-0"
            >
              FACEBOOK
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 bg-[#12161A] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/60 transition-colors whitespace-nowrap shrink-0"
            >
              WHATSAPP ({CONTACT_INFO.whatsappDisplay})
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </FadeIn>

        <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/40">
          &copy; 2026 KM ABDUL KAIUM &mdash; VIDEO EDITOR &amp; CREATIVE LEAD
        </p>
      </div>
    </footer>
  );
}
