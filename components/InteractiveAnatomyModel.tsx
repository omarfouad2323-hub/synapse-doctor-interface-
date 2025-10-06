import React, { useState } from 'react';
import AnatomyModelSVG from './AnatomyModelSVG';
import type { AnatomyHotspot } from '../types';
import { AnatomyIcons } from '../constants';

interface InteractiveAnatomyModelProps {
  data: AnatomyHotspot[];
}

const severityClasses = {
  critical: {
    bg: 'bg-red-500',
    pulse: 'border-red-400',
    ring: 'ring-red-500/30',
  },
  moderate: {
    bg: 'bg-yellow-500',
    pulse: 'border-yellow-400',
    ring: 'ring-yellow-500/30',
  },
  normal: {
    bg: 'bg-green-500',
    pulse: 'border-green-400',
    ring: 'ring-green-500/30',
  },
};

const InteractiveAnatomyModel: React.FC<InteractiveAnatomyModelProps> = ({ data }) => {
  const [selectedHotspot, setSelectedHotspot] = useState<AnatomyHotspot | null>(null);
  const [tooltip, setTooltip] = useState<{ content: string; x: number; y: number } | null>(null);

  const handleHotspotClick = (hotspot: AnatomyHotspot) => {
    setSelectedHotspot(hotspot);
  };

  const handleMouseEnter = (e: React.MouseEvent, hotspot: AnatomyHotspot) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      content: hotspot.name,
      x: rect.left + window.scrollX + rect.width / 2,
      y: rect.top + window.scrollY,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const DetailCard: React.FC<{ title: string; icon: React.ReactNode; items: string[] }> = ({ title, icon, items }) => {
    if (items.length === 0 || (items.length === 1 && items[0] === 'N/A')) return null;
    return (
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200/60">
            <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-text-primary">
                {icon}
                {title}
            </div>
            <ul className="space-y-1 text-xs text-text-secondary list-disc pl-5">
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
    );
  };


  return (
    <div className="flex flex-col lg:flex-row gap-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 min-h-[40rem]">
      {/* Anatomy Model */}
      <div className="relative w-full lg:w-1/2 mx-auto">
        <div className="aspect-[1/2] relative">
          <AnatomyModelSVG />
          {data.map((hotspot, index) => (
            <div
              key={index}
              className="absolute group"
              style={{
                left: `${hotspot.coordinates.x / 2}%`,
                top: `${hotspot.coordinates.y / 4}%`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => handleHotspotClick(hotspot)}
              onMouseEnter={(e) => handleMouseEnter(e, hotspot)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`w-4 h-4 rounded-full ${severityClasses[hotspot.severity].bg} cursor-pointer transition-all duration-300 group-hover:scale-125 ring-2 ring-white/50 shadow-lg`}
              />
               {selectedHotspot?.name === hotspot.name && (
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 ${severityClasses[hotspot.severity].pulse} animate-pulse-ripple pointer-events-none`} />
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Tooltip */}
      {tooltip && (
        <div 
          className="fixed bg-gray-800 text-white text-xs px-2 py-1 rounded-md pointer-events-none transition-opacity duration-200 animate-fadeIn"
          style={{ top: tooltip.y, left: tooltip.x, transform: 'translate(-50%, -150%)' }}
        >
          {tooltip.content}
        </div>
      )}


      {/* Details Sidebar */}
      <div className="w-full lg:w-1/2 p-4 bg-slate-50/70 rounded-lg">
        {selectedHotspot ? (
          <div className="animate-fadeIn space-y-4">
            <h3 className="font-bold text-xl text-text-primary border-b pb-2 border-slate-200">
              Details for: <span className="text-highlight">{selectedHotspot.name}</span>
            </h3>
            <DetailCard title="Conditions" icon={<AnatomyIcons.Condition className="w-4 h-4" />} items={selectedHotspot.conditions} />
            <DetailCard title="Lab Results" icon={<AnatomyIcons.Lab className="w-4 h-4" />} items={selectedHotspot.labs} />
            <DetailCard title="Imaging Findings" icon={<AnatomyIcons.Imaging className="w-4 h-4" />} items={selectedHotspot.imaging} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary animate-fadeIn">
            <AnatomyIcons.Empty className="w-16 h-16 text-slate-300 mb-4" />
            <p className="font-semibold">Select a hotspot</p>
            <p className="text-sm">Click on a colored point on the model to view detailed medical information for that area.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveAnatomyModel;