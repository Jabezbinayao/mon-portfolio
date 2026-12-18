import { motion } from 'framer-motion';
import { aboutData } from '../data/content';
import Icon from './Icon';

const factIconNames = ['user', 'location', 'graduation', 'code'];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y-2 border-[#2D3142] bg-[#2D3142] py-16 text-white sm:py-24"
    >
      <div aria-hidden="true" className="halftone-bg-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-center"
        >
          {/* Bio Column */}
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-block rounded-md border-2 border-white bg-[#F26327] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#2D3142] shadow-[3px_3px_0_#1A5FD7]">
              {aboutData.sectionTag}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {aboutData.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#BFC0C0] sm:text-lg">
              {aboutData.bio}
            </p>
          </div>

          {/* Quick Facts Grid */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-6">
            {aboutData.quickFacts.map((fact, index) => {
              const iconName = factIconNames[index % factIconNames.length];
              const isOrangeShadow = index % 2 === 0;
              return (
                <div
                  key={fact.label}
                  className={`pop-card relative overflow-hidden rounded-xl border-2 border-[#2D3142] bg-white p-5 text-[#2D3142] ${
                    isOrangeShadow ? 'shadow-[5px_5px_0_#F26327]' : 'shadow-[5px_5px_0_#1A5FD7]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      isOrangeShadow ? 'bg-[#F26327]' : 'bg-[#1A5FD7]'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-3">
                      <Icon name={iconName} size={36} />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]/75">
                        {fact.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-extrabold text-[#2D3142]/35">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-lg font-extrabold leading-snug text-[#2D3142]">
                    {fact.value}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
