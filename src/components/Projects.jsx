import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Layers, ArrowRight } from 'lucide-react';
import { projectsData, openToWorkData, cvData } from '../data/content';
import Icon from './Icon';

const featureIconMap = {
  'Interactive Lessons': 'book',
  'Oral Reading Activities': 'microphone',
  Gamification: 'gamepad',
  'XP & Badges': 'xp',
  'Teacher Progress Monitoring': 'progress-chart',
  'Cross-Platform': 'cross-platform',
};

export default function Projects({ onOpenLightbox }) {
  const { featured, accomplishment } = projectsData;
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  const activeScreen = featured.screenshots[activeScreenIndex];

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-y-2 border-[#2D3142] bg-[#1A5FD7] py-16 sm:py-24"
    >
      {/* Tasteful Pop-Art Halftone & Concentric Arcs Decoration */}
      <div aria-hidden="true" className="halftone-bg-light pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 opacity-20"
      >
        <Icon name="decor-arcs" size={220} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border-2 border-[#2D3142] bg-[#F26327] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#2D3142] shadow-[2px_2px_0_#2D3142]">
            {projectsData.sectionTag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {projectsData.heading}
          </h2>
        </div>

        {/* Featured Project Showcase Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-3xl border-[3px] border-[#2D3142] bg-white p-5 shadow-[5px_5px_0_#2D3142] sm:p-8 sm:shadow-[8px_8px_0_#2D3142] lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Project Details */}
            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#2D3142] bg-[#2D3142] px-3.5 py-1 text-white">
                <Layers className="h-3.5 w-3.5 text-[#F26327]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold tracking-wider">
                  {featured.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#2D3142] sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wide text-[#1A5FD7]">
                {featured.fullTitle}
              </p>

              <p className="mt-3 text-base font-bold leading-snug text-[#2D3142]">
                {featured.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#2D3142]/85 sm:text-base">
                {featured.description}
              </p>

              {/* Key Features Chips */}
              <div className="mt-6">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]/70">
                  Key Features
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {featured.features.map((feature, idx) => {
                    const featureIcon = featureIconMap[feature] || 'code';
                    return (
                      <li
                        key={feature}
                        className={`inline-flex items-center gap-2 rounded-lg border-2 border-[#2D3142] px-3 py-1.5 text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 sm:text-sm ${
                          idx % 2 === 0
                            ? 'bg-[#F8F9FA] text-[#2D3142]'
                            : 'bg-[#F26327]/15 text-[#2D3142]'
                        }`}
                      >
                        <Icon name={featureIcon} size={20} />
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Device-Style Mockup & Gallery */}
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border-[3px] border-[#2D3142] bg-[#2D3142] shadow-[4px_4px_0_#F26327] sm:shadow-[6px_6px_0_#F26327]">
                {/* Browser/App Frame Bar */}
                <div className="flex items-center justify-between border-b-2 border-[#2D3142] bg-[#2D3142] px-4 py-2.5">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-[#F26327]" />
                    <span className="h-3 w-3 rounded-full bg-[#1A5FD7]" />
                    <span className="h-3 w-3 rounded-full bg-[#BFC0C0]" />
                  </div>
                  <span className="truncate px-2 font-mono text-xs font-semibold text-[#BFC0C0]">
                    {activeScreen.caption}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activeScreen)}
                    aria-label={`Enlarge ${activeScreen.caption}`}
                    className="inline-flex items-center gap-1 rounded-md border border-[#BFC0C0]/50 px-2 py-1 font-mono text-[11px] font-bold text-white transition-colors hover:border-white hover:bg-[#1A5FD7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </button>
                </div>

                {/* Main Screenshot View */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeScreen)}
                  aria-label={`Preview ${activeScreen.caption} in lightbox`}
                  className="group relative block w-full bg-[#F8F9FA] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F26327]"
                >
                  <img
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                </button>
              </div>

              {/* Gallery Switcher */}
              <div
                className="mt-4 grid grid-cols-3 gap-2 sm:gap-3"
                role="tablist"
                aria-label="BULIGQuest screen previews"
              >
                {featured.screenshots.map((shot, idx) => {
                  const isSelected = idx === activeScreenIndex;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveScreenIndex(idx)}
                      className={`min-w-0 overflow-hidden rounded-xl border-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7] ${
                        isSelected
                          ? 'border-[#2D3142] bg-[#2D3142] text-white shadow-[3px_3px_0_#F26327]'
                          : 'border-[#2D3142] bg-[#F8F9FA] text-[#2D3142] hover:bg-white'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={320}
                        height={200}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <span className="block truncate px-2.5 py-1.5 font-mono text-[11px] font-bold">
                        0{idx + 1}. {shot.caption.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Accomplishments Block (Certificate Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-3xl border-[3px] border-[#2D3142] bg-[#2D3142] p-5 text-white shadow-[5px_5px_0_#F26327] sm:p-8 sm:shadow-[8px_8px_0_#F26327] lg:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border-2 border-white bg-[#F26327] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#2D3142]">
                <Icon name="certificate" size={20} />
                <span>{accomplishment.badge}</span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <Icon name="trophy" size={40} />
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {accomplishment.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#BFC0C0] sm:text-base">
                {accomplishment.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    ...accomplishment.image,
                    caption: accomplishment.caption,
                  })
                }
                className="pop-btn mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-white bg-[#1A5FD7] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#F26327] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327]"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>View Full Certificate</span>
              </button>
            </div>

            <div className="relative min-w-0 lg:col-span-6">
              <div
                aria-hidden="true"
                className="halftone-bg-light pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-2xl opacity-30"
              />
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    ...accomplishment.image,
                    caption: accomplishment.caption,
                  })
                }
                aria-label="Open Capstone Project Recognition certificate in lightbox"
                className="pop-card group relative block w-full overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-[5px_5px_0_#1A5FD7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327]"
              >
                <img
                  src={accomplishment.image.src}
                  alt={accomplishment.image.alt}
                  width={900}
                  height={620}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="flex items-center justify-between border-t-2 border-[#2D3142] bg-white px-4 py-2.5 text-left text-xs font-bold text-[#2D3142] sm:text-sm">
                  <span>{accomplishment.caption}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#1A5FD7]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Enlarge
                  </span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Open to Internships & Entry-Level Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border-[3px] border-[#2D3142] bg-white p-6 shadow-[6px_6px_0_#2D3142] md:flex-row md:items-center sm:p-8"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2D3142] bg-[#F26327]/20 px-3 py-0.5 font-mono text-xs font-bold text-[#2D3142]">
              <span>{openToWorkData.badge}</span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <Icon name="briefcase" size={40} />
              <h3 className="font-display text-xl font-extrabold text-[#2D3142] sm:text-2xl">
                {openToWorkData.heading}
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#2D3142]/80 sm:text-base">
              {openToWorkData.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={cvData.href}
              download={cvData.filename}
              className="pop-btn inline-flex shrink-0 items-center gap-2 rounded-xl border-2 border-[#2D3142] bg-white px-5 py-3.5 text-base font-bold text-[#2D3142] shadow-[4px_4px_0_#1A5FD7] hover:bg-[#F8F9FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7]"
            >
              <Icon name="download" size={22} />
              <span>{cvData.label}</span>
            </a>

            <a
              href={openToWorkData.ctaHref}
              className="pop-btn inline-flex shrink-0 items-center gap-2 rounded-xl border-2 border-[#2D3142] bg-[#F26327] px-6 py-3.5 text-base font-extrabold text-[#2D3142] shadow-[4px_4px_0_#2D3142] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7]"
            >
              <span>{openToWorkData.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
