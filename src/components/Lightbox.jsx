import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Lightbox({ item, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D3142]/85 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border-[3px] border-[#2D3142] bg-white shadow-[8px_8px_0_#F26327]"
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#2D3142] bg-[#2D3142] px-4 py-3 text-white sm:px-6">
          <h3 id="lightbox-title" className="font-display text-base font-bold sm:text-lg">
            {item.caption || item.alt}
          </h3>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-white bg-[#F26327] text-[#2D3142] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex max-h-[78vh] items-center justify-center overflow-auto bg-[#F8F9FA] p-3 sm:p-6">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[72vh] w-auto rounded-lg border-2 border-[#2D3142] object-contain shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
