import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { MARQUEE_VIDEOS, type DriveVideoItem } from '../data/portfolioData';

const ROW_1 = MARQUEE_VIDEOS.slice(0, 11);
const ROW_2 = MARQUEE_VIDEOS.slice(11);

const ROW_1_TRIPLED = [...ROW_1, ...ROW_1, ...ROW_1];
const ROW_2_TRIPLED = [...ROW_2, ...ROW_2, ...ROW_2];

interface MarqueeSectionProps {
  onSelectVideo: (video: DriveVideoItem) => void;
}

export function MarqueeSection({ onSelectVideo }: MarqueeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const renderTile = (video: DriveVideoItem, key: string) => (
    <button
      key={key}
      type="button"
      onClick={() => onSelectVideo(video)}
      className="group relative w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40 transition-colors bg-[#141414] cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
    >
      <img
        src={video.thumbnail}
        alt={video.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src !== window.location.origin + video.fallbackThumbnail) {
            img.src = video.fallbackThumbnail;
          }
        }}
        className="w-[420px] h-[270px] rounded-2xl object-cover block transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/70">
              {video.category}
            </p>
            <p className="text-sm font-medium text-white truncate">
              {video.title}
            </p>
          </div>
          <span className="w-10 h-10 rounded-full border border-white/40 bg-black/50 flex items-center justify-center shrink-0">
            <Play className="w-4 h-4 text-white fill-white" />
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/10 pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="-ml-[2200px]">
          <div
            ref={row1Ref}
            className="flex gap-3 w-max"
            style={{ willChange: 'transform', transform: 'translateX(-200px)' }}
          >
            {ROW_1_TRIPLED.map((video, i) => renderTile(video, `r1-${video.id}-${i}`))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="-ml-[1200px]">
          <div
            ref={row2Ref}
            className="flex gap-3 w-max"
            style={{ willChange: 'transform', transform: 'translateX(200px)' }}
          >
            {ROW_2_TRIPLED.map((video, i) => renderTile(video, `r2-${video.id}-${i}`))}
          </div>
        </div>
      </div>
    </section>
  );
}
