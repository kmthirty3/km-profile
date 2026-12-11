import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { LivingPortrait } from './LivingPortrait';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 75, damping: 22, mass: 0.9 });
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 22, mass: 0.9 });

  const glowX = useTransform(smoothX, [-1, 1], [-85, 85]);
  const glowY = useTransform(smoothY, [-1, 1], [-32, 32]);
  const headingX = useTransform(smoothX, [-1, 1], [26, -26]);
  const headingY = useTransform(smoothY, [-1, 1], [14, -14]);
  const headingRotateY = useTransform(smoothX, [-1, 1], [3.5, -3.5]);
  const headingRotateX = useTransform(smoothY, [-1, 1], [-3, 3]);
  const headingScale = useTransform(smoothY, [-1, 1], [1.015, 0.985]);

  useEffect(() => {
    if (prefersReduced) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      rawX.set(nx);
      rawY.set(ny);
    };

    const onPointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-20 px-6 md:px-10 pt-6 md:pt-8 pb-4 md:pb-5 border-b border-[#D7E2EA]/10">
        <nav aria-label="Primary navigation" className="flex items-center justify-between w-full">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="cursor-pointer text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 overflow-visible px-4 sm:px-6 md:px-10">
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { x: glowX, y: glowY }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] max-w-5xl h-28 sm:h-36 md:h-44 rounded-full blur-3xl opacity-55 bg-[radial-gradient(ellipse_at_center,rgba(215,226,234,0.24)_0%,rgba(187,204,215,0.09)_48%,transparent_78%)]"
        />
        <FadeIn delay={0.15} y={40}>
          <motion.h1
            style={
              prefersReduced
                ? undefined
                : {
                    x: headingX,
                    y: headingY,
                    rotateX: headingRotateX,
                    rotateY: headingRotateY,
                    scale: headingScale,
                    transformPerspective: 900,
                  }
            }
            className="font-bold uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[8.2vw] sm:text-[8.6vw] md:text-[9vw] lg:text-[9.2vw] mt-6 sm:mt-4 md:-mt-2 select-none bg-gradient-to-b from-[#EEF4F8]/75 via-[#C4D3DE]/48 to-[#7D8995]/20 bg-clip-text text-transparent blur-[1.5px] md:blur-[2px] drop-shadow-[0_0_26px_rgba(215,226,234,0.18)] will-change-transform"
          >
            I&apos;M ABDUL KAIUM
          </motion.h1>
        </FadeIn>
      </div>

      {/* Centered Living Portrait */}
      <LivingPortrait smoothX={smoothX} smoothY={smoothY} />

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[200px] sm:max-w-[260px] md:max-w-[340px]"
            style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
          >
            A VIDEO EDITOR &amp; CREATIVE LEAD DRIVEN BY CRAFTING HIGH-RETENTION, UNFORGETTABLE VISUAL STORIES.
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
