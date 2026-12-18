import { heroData } from '../data/content';

export default function PopTicker() {
  const repeated = [...heroData.tickerItems, ...heroData.tickerItems];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-t-2 border-[#2D3142] bg-[#F26327] py-2.5 text-[#2D3142]"
    >
      <div className="animate-marquee flex items-center gap-6">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="font-mono text-xs font-extrabold tracking-widest sm:text-sm">
              {item}
            </span>
            <span className="inline-block h-2 w-2 rotate-45 border border-[#2D3142] bg-white" />
          </div>
        ))}
      </div>
    </div>
  );
}
