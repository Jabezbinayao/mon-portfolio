import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { heroData, cvData } from '../data/content';
import Icon from './Icon';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Layered Sun-Arc Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 sm:h-[30rem] sm:w-[30rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(242,99,39,0.95) 0%, rgba(242,99,39,0.4) 42%, rgba(26,95,215,0.22) 70%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full opacity-15 lg:block"
        style={{
          background: 'radial-gradient(circle, rgba(26,95,215,0.7) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 hidden opacity-20 lg:block"
      >
        <Icon name="decor-arcs" size={220} lazy={false} />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#2D3142] bg-white px-3.5 py-1.5 shadow-[3px_3px_0_#2D3142]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F26327]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold tracking-wider text-[#2D3142]">
              {heroData.greeting}
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#2D3142] sm:text-5xl lg:text-6xl">
            {heroData.name.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="relative inline-block">
              <span className="relative z-10">{heroData.name.split(' ').slice(-1)[0]}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 z-0 h-3 w-full bg-[#F26327]/40 sm:h-3.5"
              />
            </span>
          </h1>

          <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-lg border-2 border-[#2D3142] bg-[#1A5FD7] px-3.5 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#2D3142] sm:text-base">
            <span>{heroData.title}</span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#2D3142]/85 sm:text-lg">
            {heroData.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={heroData.primaryCta.href}
              className="pop-btn inline-flex items-center gap-2 rounded-xl border-2 border-[#2D3142] bg-[#F26327] px-6 py-3.5 text-lg font-extrabold text-[#2D3142] shadow-[4px_4px_0_#2D3142] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7] focus-visible:ring-offset-2"
            >
              <span>{heroData.primaryCta.label}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href={heroData.secondaryCta.href}
              className="pop-btn inline-flex items-center gap-2 rounded-xl border-2 border-[#2D3142] bg-white px-6 py-3.5 text-lg font-bold text-[#2D3142] shadow-[4px_4px_0_#2D3142] hover:bg-[#1A5FD7] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327] focus-visible:ring-offset-2"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span>{heroData.secondaryCta.label}</span>
            </a>

            <a
              href={cvData.href}
              download={cvData.filename}
              className="pop-btn inline-flex items-center gap-2 rounded-xl border-2 border-[#2D3142] bg-[#F8F9FA] px-5 py-3.5 text-base font-bold text-[#2D3142] shadow-[4px_4px_0_#1A5FD7] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7] focus-visible:ring-offset-2 sm:text-lg"
            >
              <Icon name="download" size={22} lazy={false} />
              <span>{cvData.label}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column — Pop-Art Profile Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mx-auto w-full min-w-0 max-w-sm pb-4 pr-4 lg:col-span-5 lg:max-w-md"
        >
          <div className="relative">
            {/* Halftone Dot Pattern Backing */}
            <div
              aria-hidden="true"
              className="halftone-bg absolute -left-5 -top-5 h-36 w-36 rounded-2xl"
            />
            {/* Solid Blue Offset Shape */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-[#2D3142] bg-[#1A5FD7]"
            />
            {/* Orange Accent Corner */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 z-10 h-10 w-10 rounded-full border-2 border-[#2D3142] bg-[#F26327] shadow-[2px_2px_0_#2D3142]"
            />
            {/* Tilted Pop-Art Sticker */}
            <div
              aria-hidden="true"
              className="absolute -left-3 top-5 z-10 -rotate-3 rounded-lg border-2 border-[#2D3142] bg-[#F26327] px-3 py-1 font-mono text-xs font-extrabold tracking-wider text-[#2D3142] shadow-[3px_3px_0_#2D3142]"
            >
              {heroData.stickerLabel}
            </div>

            {/* Main Photo Frame */}
            <div className="relative overflow-hidden rounded-2xl border-[3px] border-[#2D3142] bg-white shadow-[6px_6px_0_#2D3142]">
              <img
                src={heroData.profileImage.src}
                alt={heroData.profileImage.alt}
                width={600}
                height={600}
                className="aspect-square w-full object-cover object-top"
              />
              <div className="border-t-2 border-[#2D3142] bg-[#2D3142] px-4 py-3 text-white">
                <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F26327]" aria-hidden="true" />
                  <span>{heroData.statusBadge}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
