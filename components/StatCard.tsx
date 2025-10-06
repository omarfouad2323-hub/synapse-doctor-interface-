import React from 'react';
import { statCardThemes, ActionIcons } from '../constants';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value?: number;
  change?: string;
  theme: string;
  onRemove: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value = 0, change = '0%', theme, onRemove }) => {
  const gradientClass = statCardThemes[theme] || statCardThemes.teal;
  const isPositive = change.startsWith('+');

  // Define solid text colors that correspond to the gradient themes for high contrast
  const iconColorClasses: Record<string, string> = {
    teal: 'text-teal-600',
    rose: 'text-rose-600',
    sky: 'text-sky-600',
    lime: 'text-lime-600',
    violet: 'text-violet-600',
    amber: 'text-amber-600',
  };
  const iconColor = iconColorClasses[theme] || 'text-teal-600';

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent drag-and-drop from starting
    e.preventDefault();
    onRemove();
  }

  return (
    // The main card container, with relative positioning for the icon tab and group for hover effects
    <div className={`group relative pt-10 p-5 bg-gradient-to-br ${gradientClass} text-white shadow-lg rounded-xl overflow-hidden transition-all duration-300 ease-in-out transform hover:-translate-y-1.5`}>
      
      {/* Remove Button */}
       <button 
        onClick={handleRemove}
        className="absolute top-2 right-2 p-1.5 bg-white/20 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white/40 z-10"
        aria-label={`Remove ${title} card`}
      >
        <ActionIcons.Close className="w-4 h-4" />
      </button>

      {/* Icon "tab" is absolutely positioned */}
      <div className={`absolute -top-1 left-4 bg-white p-4 rounded-b-xl shadow-lg ${iconColor}`}>
        {icon}
      </div>
      
      {/* The content of the card, aligned to the right */}
      <div className="flex flex-col items-end">
        <p className="text-sm text-white/90 font-semibold">{title}</p>
        <div className="flex items-baseline gap-2 mt-1">
            <p className="text-4xl font-bold text-white tracking-tighter">{value}</p>
            <p className={`text-xs font-bold px-2 py-0.5 rounded-full ${isPositive ? 'bg-white/30' : 'bg-black/20'}`}>{change}</p>
        </div>
      </div>

       {/* A decorative element for more visual flair */}
      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full opacity-50 pointer-events-none"></div>
    </div>
  );
};

export default StatCard;