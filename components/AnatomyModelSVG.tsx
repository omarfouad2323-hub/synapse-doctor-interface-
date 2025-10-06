import React from 'react';

const AnatomyModelSVG: React.FC = () => (
    <svg viewBox="0 0 200 400" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#E0E7FF', stopOpacity: 0.8 }} />
                <stop offset="100%" style={{ stopColor: '#C7D2FE', stopOpacity: 0.9 }} />
            </linearGradient>
        </defs>
        <g fill="url(#bodyGradient)" stroke="#A5B4FC" strokeWidth="1">
            {/* Head */}
            <circle cx="100" cy="60" r="32" />
            {/* Body */}
            <path d="M100 92 C 125 92, 135 120, 135 150 L 135 190 C 135 200, 125 210, 100 210 C 75 210, 65 200, 65 190 L 65 150 C 65 120, 75 92, 100 92 Z" />
            {/* Left Arm */}
            <path d="M65 140 C 55 140, 45 150, 40 160 L 30 240 C 28 250, 35 260, 45 255 L 55 250 C 65 245, 65 230, 65 220 Z" />
            {/* Right Arm */}
            <path d="M135 140 C 145 140, 155 150, 160 160 L 170 240 C 172 250, 165 260, 155 255 L 145 250 C 135 245, 135 230, 135 220 Z" />
            {/* Left Leg */}
            <path d="M82 210 L 70 340 C 70 355, 78 360, 85 350 L 95 340 C 100 335, 92 210, 82 210 Z" />
            {/* Right Leg */}
            <path d="M118 210 L 130 340 C 130 355, 122 360, 115 350 L 105 340 C 100 335, 108 210, 118 210 Z" />
        </g>
    </svg>
);

export default AnatomyModelSVG;