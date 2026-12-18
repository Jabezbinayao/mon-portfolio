import { motion } from 'framer-motion';
import { educationData } from '../data/content';
import Icon from './Icon';

const accentStyles = {
  orange: {
    badge: 'bg-[#F26327] text-[#2D3142]',
    bar: 'bg-[#F26327]',
    shadow: 'shadow-[5px_5px_0_#F26327]',
  },
  blue: {
    badge: 'bg-[#1A5FD7] text-white',
    bar: 'bg-[#1A5FD7]',
    shadow: 'shadow-[5px_5px_0_#1A5FD7]',
  },
  navy: {
    badge: 'bg-[#2D3142] text-white',
    bar: 'bg-[#2D3142]',
    shadow: 'shadow-[5px_5px_0_#2D3142]',
  },
};

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute right-6 top-12 hidden h-40 w-40 rounded-2xl lg:block"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border-2 border-[#2D3142] bg-[#1A5FD7] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white shadow-[3px_3px_0_#2D3142]">
            {educationData.sectionTag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#2D3142] sm:text-4xl">
            {educationData.heading}
          </h2>
          <p className="mt-2 text-base text-[#2D3142]/80 sm:text-lg">
            {educationData.subheading}
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative ml-4 mt-12 space-y-8 border-l-[3px] border-[#2D3142] pl-8 sm:ml-6 sm:pl-12">
          {educationData.items.map((item, idx) => {
            const style = accentStyles[item.accent] || accentStyles.navy;
            const iconName = item.status === 'Current' ? 'graduation' : 'school';
            return (
              <motion.li
                key={item.institution}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[53px] top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#2D3142] bg-white shadow-[2px_2px_0_#2D3142] sm:-left-[71px] sm:h-11 sm:w-11"
                >
                  <Icon name={iconName} size={26} />
                </span>

                <article
                  className={`pop-card relative overflow-hidden rounded-2xl border-2 border-[#2D3142] bg-white p-6 pl-7 ${style.shadow}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-2 border-r-2 border-[#2D3142] ${style.bar}`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-block rounded-md border-2 border-[#2D3142] px-3 py-1 font-mono text-xs font-bold ${style.badge}`}
                    >
                      {item.period}
                    </span>
                    <span className="rounded-full border border-[#BFC0C0] bg-[#F8F9FA] px-3 py-0.5 font-mono text-xs font-semibold text-[#2D3142]">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-extrabold text-[#2D3142] sm:text-2xl">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#1A5FD7] sm:text-base">
                    {item.program}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#2D3142]/80 sm:text-base">
                    {item.highlight}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
