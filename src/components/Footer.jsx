import { ArrowUp } from 'lucide-react';
import { heroData, siteConfig } from '../data/content';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#BFC0C0]/30 bg-[#2D3142] py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <Icon name="logo-on-orange" size={44} />
          <div>
            <p className="font-display text-lg font-extrabold text-white">{heroData.name}</p>
            <p className="mt-0.5 font-mono text-xs text-[#BFC0C0]">
              &copy; {siteConfig.year} &bull; Built with React &amp; Tailwind CSS
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-semibold text-[#BFC0C0] transition-colors hover:text-white focus:outline-none focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg border-2 border-white bg-[#1A5FD7] px-3 py-1.5 font-mono text-xs font-bold text-white transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
