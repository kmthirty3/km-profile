import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import type { DriveVideoItem, ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialVideo: DriveVideoItem | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export function ProjectModal({
  project,
  initialVideo,
  onClose,
  onOpenContact,
}: ProjectModalProps) {
  const [activeVideo, setActiveVideo] = useState<DriveVideoItem | null>(null);

  useEffect(() => {
    if (initialVideo) {
      setActiveVideo(initialVideo);
    } else if (project && project.videos.length > 0) {
      setActiveVideo(project.videos[0]);
    } else {
      setActiveVideo(null);
    }
  }, [project, initialVideo]);

  const isOpen = Boolean(project || initialVideo);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const playlist = project?.videos ?? (initialVideo ? [initialVideo] : []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-5xl rounded-[32px] sm:rounded-[44px] border border-[#D7E2EA]/20 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] my-auto"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                  {project ? (
                    <>
                      <span>{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </>
                  ) : (
                    <span>{activeVideo?.category}</span>
                  )}
                </div>
                <h2
                  id="project-modal-title"
                  className="text-xl sm:text-3xl font-bold uppercase tracking-tight"
                >
                  {project ? project.name : activeVideo?.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="cursor-pointer w-11 h-11 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {project && (
              <p className="text-sm sm:text-base text-[#D7E2EA]/80 max-w-2xl leading-relaxed mb-4">
                {project.summary}
              </p>
            )}

            {/* Embedded Google Drive Player */}
            {activeVideo && (
              <div className="mb-5">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#141414] border border-[#D7E2EA]/15">
                  <iframe
                    key={activeVideo.id}
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                  <p className="text-sm font-medium text-[#D7E2EA]">
                    Now Playing: {activeVideo.title}
                  </p>
                  <a
                    href={activeVideo.driveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-white transition-colors"
                  >
                    Open in Google Drive
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Video Reel Playlist */}
            {playlist.length > 1 && (
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2.5">
                  Included Cuts ({playlist.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1">
                  {playlist.map((vid) => {
                    const isActive = activeVideo?.id === vid.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideo(vid)}
                        className={`cursor-pointer flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-colors ${
                          isActive
                            ? 'border-[#D7E2EA] bg-[#D7E2EA]/10'
                            : 'border-[#D7E2EA]/15 bg-[#141414] hover:border-[#D7E2EA]/40'
                        }`}
                      >
                        <div className="w-16 h-10 rounded-lg overflow-hidden border border-[#D7E2EA]/15 bg-black shrink-0 relative">
                          <img
                            src={vid.thumbnail}
                            alt={vid.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.src !== window.location.origin + vid.fallbackThumbnail) {
                                img.src = vid.fallbackThumbnail;
                              }
                            }}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                            <Play className="w-3.5 h-3.5 text-white fill-white" />
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#D7E2EA] truncate">
                            {vid.title}
                          </p>
                          <p className="text-[11px] uppercase tracking-wider text-[#D7E2EA]/50 truncate">
                            {vid.category}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {project ? (
                <a
                  href={project.folderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/75 hover:text-white transition-colors"
                >
                  Open Drive Folder
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full border border-[#D7E2EA]/30 px-6 py-3 text-xs font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="cursor-pointer rounded-full border border-[#D7E2EA]/50 hover:border-[#D7E2EA] px-7 py-3 text-xs font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  Request Similar Edit
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
