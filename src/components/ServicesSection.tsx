import { FadeIn } from './FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'YouTube & Talking Head',
    description:
      'High-retention pacing, motion graphics, and narrative structure for Edubase, UK Video Feeds, and creator channels.',
  },
  {
    number: '02',
    name: 'Commercials & AI Ads',
    description:
      'Conversion-focused brand spots and AI visual ads for Brandem AI, DeniMax Jeans, AI Bike Ads, and Titlark Petwell Center.',
  },
  {
    number: '03',
    name: 'Cinematic Event Films',
    description:
      'Event highlights, runway films, and product launches for BWCW 2023, Heidelberg Materials, REHAB Fair 2025, and Almajlish.',
  },
  {
    number: '04',
    name: 'Music Videos & TV Promos',
    description:
      'Rhythm-driven music video edits, color grading, and broadcast promos for Anarkoli Teaser series and hit tracks.',
  },
  {
    number: '05',
    name: 'Influencer & Interior Visuals',
    description:
      'Scroll-stopping short-form reels, celebrity shoots (Nusraat Faria, Rukaiya Jahan Chamak), and luxury interior showcases.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white border-t border-black/10 rounded-t-[32px] sm:rounded-t-[44px] md:rounded-t-[52px] px-5 sm:px-8 md:px-10 py-12 sm:py-14 md:py-16 pb-14 sm:pb-18 md:pb-20"
    >
      <FadeIn delay={0} y={32}>
        <h2 className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight text-[clamp(2.2rem,6.5vw,84px)] mb-8 sm:mb-10 md:mb-12">
          Services
        </h2>
      </FadeIn>

      <div className="max-w-4xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.08} y={24}>
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 md:gap-10 py-4 sm:py-5 md:py-6 border-t border-black/10 ${
                i === SERVICES.length - 1 ? 'border-b' : ''
              }`}
            >
              <span className="font-black text-[#0C0C0C] leading-none tabular-nums shrink-0 sm:w-[88px] md:w-[108px] text-[clamp(1.85rem,4.5vw,56px)]">
                {service.number}
              </span>

              <div className="flex flex-col gap-1">
                <h3 className="font-medium uppercase text-[#0C0C0C] leading-tight text-base sm:text-lg md:text-[1.3rem]">
                  {service.name}
                </h3>
                <p className="font-light leading-snug max-w-xl text-[#0C0C0C]/65 text-xs sm:text-sm md:text-[0.95rem]">
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
