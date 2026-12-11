import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Play } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { PROJECTS, type DriveVideoItem, type ProjectItem } from '../data/portfolioData';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem, initialVideo?: DriveVideoItem) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: StickyProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.035;
  const start = index * 0.28;
  const settle = Math.min(start + 0.25, 0.92);
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const y = useTransform(
    progress,
    [Math.max(0, start - 0.22), settle, 1],
    [index === 0 ? 36 : 90, 0, -(totalCards - 1 - index) * 18],
  );

  const findVideo = (videoId: string) =>
    project.videos.find((v) => v.id === videoId) ?? project.videos[0];

  const withFallback = (fallback: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.src !== window.location.origin + fallback) {
      img.src = fallback;
    }
  };

  const renderPlayTile = (
    src: string,
    fallback: string,
    videoId: string,
    alt: string,
    className: string,
    style?: React.CSSProperties,
  ) => {
    const video = findVideo(videoId);
    return (
      <button
        type="button"
        onClick={() => onSelectProject(project, video)}
        aria-label={`Play ${video?.title ?? alt}`}
        style={style}
        className={`group relative cursor-pointer overflow-hidden border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40 transition-colors bg-[#141414] text-left focus-visible:ring-2 focus-visible:ring-[#D7E2EA] ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={withFallback(fallback)}
          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/60 bg-black/55 backdrop-blur-md flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C] group-hover:border-[#D7E2EA]">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
          </span>
        </span>
        {video && (
          <span className="pointer-events-none absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-center justify-between gap-2 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="text-xs sm:text-sm font-medium text-white truncate drop-shadow">
              {video.title}
            </span>
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="md:min-h-[820px] md:h-[115vh] mb-10 md:mb-0 flex items-start justify-center">
      <motion.article
        style={{
          scale,
          y,
          zIndex: index + 1,
          top: `calc(3.5rem + ${index * 24}px)`,
        }}
        className="md:sticky w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top will-change-transform"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black text-[#D7E2EA] leading-none tabular-nums"
              style={{ fontSize: 'clamp(3rem, 7vw, 100px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-widest font-light">
                {project.category}
              </span>
              <h3
                className="text-[#D7E2EA] font-medium uppercase leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project)} />
        </div>

        {/* Bottom Row: 2-column playable video thumbnails (40% / 60%) */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch">
          {/* Left column (40%) */}
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
            {renderPlayTile(
              project.col1Top,
              project.col1TopFallback,
              project.col1TopVideoId,
              `${project.name} showcase 1`,
              'w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px]',
              { height: 'clamp(130px, 16vw, 230px)' },
            )}
            {renderPlayTile(
              project.col1Bottom,
              project.col1BottomFallback,
              project.col1BottomVideoId,
              `${project.name} showcase 2`,
              'w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px]',
              { height: 'clamp(160px, 22vw, 340px)' },
            )}
          </div>

          {/* Right column (60%) */}
          {renderPlayTile(
            project.col2Tall,
            project.col2TallFallback,
            project.col2TallVideoId,
            `${project.name} primary frame`,
            'w-full md:w-[60%] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] min-h-[220px] md:min-h-0',
          )}
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, initialVideo?: DriveVideoItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
