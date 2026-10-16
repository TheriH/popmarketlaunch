import React, { useState } from 'react';
import { InfluenceLocation, PublicFigure } from '../types';
import { Globe, MapPin, Sparkles } from 'lucide-react';

interface InfluenceMapProps {
  figure: PublicFigure;
}

export const InfluenceMap: React.FC<InfluenceMapProps> = ({ figure }) => {
  const [selectedLocation, setSelectedLocation] = useState<InfluenceLocation>(
    figure.spheresOfInfluence[0]
  );

  const getCoordinates = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  return (
    <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 p-5 text-[#FFFAF1] overflow-hidden space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C1D5C]/30 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#7C1D5C] text-[#F5C451] flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#FFFAF1]">Global Spheres of Influence</h4>
            <div className="text-xs text-[#D4AF37] font-mono">
              {figure.name} (${figure.ticker}) Cultural Territory
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#2DD4BF] font-mono">
          <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
          <span>Active Marquee Network</span>
        </div>
      </div>

      {/* Map Projection Area */}
      <div className="relative w-full h-56 sm:h-72 rounded-xl bg-[#11070D] border border-[#7C1D5C]/50 overflow-hidden flex items-center justify-center">
        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Continents Silhouette */}
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full object-cover opacity-20 pointer-events-none fill-[#7C1D5C]"
        >
          <path d="M150,120 Q200,80 260,100 T320,180 T240,240 T180,200 Z" />
          <path d="M280,280 Q320,300 310,380 T260,450 T240,360 Z" />
          <path d="M480,120 Q540,110 560,160 T500,200 T460,160 Z" />
          <path d="M490,220 Q560,240 550,340 T480,400 T450,300 Z" />
          <path d="M600,100 Q750,90 820,170 T780,280 T640,240 Z" />
          <path d="M780,340 Q860,350 840,420 T760,400 Z" />
        </svg>

        {/* Hotspot Pins */}
        {figure.spheresOfInfluence.map((loc, idx) => {
          const coords = getCoordinates(loc.lat, loc.lng);
          const isSelected = selectedLocation?.name === loc.name;

          return (
            <div
              key={idx}
              style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
              onClick={() => setSelectedLocation(loc)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
            >
              <div
                className={`absolute inset-0 rounded-full animate-ping opacity-40 ${
                  loc.strength === 'Global Marquee'
                    ? 'bg-[#E21D48]'
                    : 'bg-[#D4AF37]'
                }`}
                style={{ width: 24, height: 24, left: -6, top: -6 }}
              />

              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center border-2 transition-transform group-hover:scale-125 shadow-lg ${
                  isSelected
                    ? 'bg-[#F5C451] border-[#11070D] ring-4 ring-[#E21D48]'
                    : loc.strength === 'Global Marquee'
                    ? 'bg-[#E21D48] border-[#FFFAF1]'
                    : 'bg-[#D4AF37] border-[#11070D]'
                }`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#11070D]" />
              </div>

              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-[#1A0D17] border border-[#D4AF37]/60 px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#FFFAF1] shadow-xl whitespace-nowrap pointer-events-none">
                {loc.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Location Details Strip */}
      {selectedLocation && (
        <div className="p-3.5 rounded-xl bg-[#11070D] border border-[#7C1D5C]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#F5C451]" />
              <span className="font-bold text-[#FFFAF1] text-sm">
                {selectedLocation.name}
              </span>
              <span className="text-[#D4AF37]">({selectedLocation.region})</span>
            </div>
            <p className="text-[#FFFAF1]/80 text-[11px] max-w-lg leading-relaxed">
              {selectedLocation.description}
            </p>
          </div>

          <div className="px-2.5 py-1 rounded bg-[#7C1D5C]/60 border border-[#D4AF37]/50 text-[#F5C451] font-mono font-bold text-[11px] whitespace-nowrap">
            {selectedLocation.strength}
          </div>
        </div>
      )}
    </div>
  );
};
