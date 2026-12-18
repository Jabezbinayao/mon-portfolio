import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/content';
import Icon from './Icon';

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#2D3142] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7] focus-visible:ring-offset-2"
        >
          <Icon
            name="logo-main"
            size={40}
            lazy={false}
            className="transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-[#2D3142]">
            {siteConfig.brandShort}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7] ${
                  isActive
                    ? 'bg-[#2D3142] text-white shadow-[2px_2px_0_#F26327]'
                    : 'text-[#2D3142] hover:bg-[#F26327]/12 hover:text-[#2D3142]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="pop-btn inline-flex items-center rounded-lg border-2 border-[#2D3142] bg-[#1A5FD7] px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#2D3142] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26327] focus-visible:ring-offset-2"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#2D3142] bg-white text-[#2D3142] shadow-[2px_2px_0_#2D3142] transition-colors hover:bg-[#F26327] hover:text-white md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7]"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t-2 border-[#2D3142] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-lg border-2 px-4 py-2.5 text-base font-bold transition-colors ${
                      isActive
                        ? 'border-[#2D3142] bg-[#2D3142] text-white shadow-[3px_3px_0_#F26327]'
                        : 'border-transparent text-[#2D3142] hover:border-[#2D3142] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="block rounded-lg border-2 border-[#2D3142] bg-[#1A5FD7] px-4 py-2.5 text-center text-base font-bold text-white shadow-[3px_3px_0_#2D3142]"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </nav>
      )}

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[3px] w-full bg-gradient-to-r from-[#F26327] via-[#1A5FD7] to-[#F26327]"
      />
    </header>
  );
}
