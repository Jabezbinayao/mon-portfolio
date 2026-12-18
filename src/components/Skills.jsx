import { motion } from 'framer-motion';
import { skillsData } from '../data/content';
import Icon from './Icon';

const skillIconMap = {
  'Software Development': 'code',
  Programming: 'laptop',
  'Problem Solving': 'lightbulb',
  JavaScript: 'code',
  React: 'gear',
  'HTML / CSS': 'laptop',
  'Git / GitHub': 'git',
  'Mobile / Cross-Platform Development': 'cross-platform',
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute right-6 top-12 hidden h-36 w-36 rounded-2xl lg:block"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border-2 border-[#2D3142] bg-[#F26327] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#2D3142] shadow-[3px_3px_0_#2D3142]">
            {skillsData.sectionTag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#2D3142] sm:text-4xl">
            {skillsData.heading}
          </h2>
          <p className="mt-3 text-base text-[#2D3142]/80 sm:text-lg">
            {skillsData.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {skillsData.groups.map((group, groupIdx) => {
            const isCore = group.accent === 'orange';
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: groupIdx * 0.08 }}
                className={`min-w-0 rounded-2xl border-2 border-[#2D3142] bg-white p-6 sm:p-7 ${
                  isCore
                    ? 'shadow-[6px_6px_0_#F26327] lg:col-span-5'
                    : 'shadow-[6px_6px_0_#1A5FD7] lg:col-span-7'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#2D3142] pb-4">
                  <h3 className="font-display text-2xl font-extrabold text-[#2D3142]">
                    {group.title}
                  </h3>
                  <span
                    className={`rounded-md border-2 border-[#2D3142] px-2.5 py-0.5 font-mono text-xs font-bold ${
                      isCore ? 'bg-[#F26327] text-[#2D3142]' : 'bg-[#1A5FD7] text-white'
                    }`}
                  >
                    {group.badge}
                  </span>
                </div>

                <div
                  className={`mt-5 grid gap-3.5 ${
                    isCore ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {group.items.map((skill) => {
                    const iconName = skillIconMap[skill.name] || 'code';
                    return (
                      <div
                        key={skill.name}
                        className="flex items-start gap-3.5 rounded-xl border-2 border-[#2D3142] bg-[#F8F9FA] p-4 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-[3px_3px_0_#2D3142]"
                      >
                        <Icon name={iconName} size={40} />
                        <div>
                          <p className="font-display text-base font-extrabold text-[#2D3142]">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#2D3142]/75 sm:text-sm">
                            {skill.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
