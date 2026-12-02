import React, { useState } from 'react';
import { CrochetProject } from '../data/crochetCatalog';

interface ProjectMediaProps {
  project: CrochetProject;
  className?: string;
}

export const ProjectMedia: React.FC<ProjectMediaProps> = ({ project, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#F2EFE9] ${className}`}>
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.subtitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F1EA] flex flex-col items-center justify-center p-6 ${className}`}
      aria-label={`Illustrazione tecnica per ${project.title}`}
    >
      <div className="w-full h-full flex flex-col items-center justify-center border border-[#E2DDD3] bg-[#FAF9F6] p-5">
        {project.fallbackMotif === 'jewelry' ? (
          <svg viewBox="0 0 240 160" className="w-44 h-32">
            {/* Pair of crocheted teardrop earrings */}
            <g transform="translate(65, 18)">
              <path d="M 25 8 C 25 0, 35 0, 35 10 C 35 16, 28 18, 25 22" fill="none" stroke="#78350F" strokeWidth="1.6" />
              <circle cx="25" cy="25" r="3" fill="none" stroke="#78350F" strokeWidth="1.4" />
              <path
                d="M 25 30 C 42 56, 52 78, 52 96 C 52 114, 40 124, 25 124 C 10 124, -2 114, -2 96 C -2 78, 8 56, 25 30 Z"
                fill="#F5F2EB"
                stroke="#2C4A3E"
                strokeWidth="1.8"
              />
              <path
                d="M 25 46 C 35 64, 40 78, 40 94 C 40 105, 34 111, 25 111 C 16 111, 10 105, 10 94 C 10 78, 15 64, 25 46 Z"
                fill="#FAF9F6"
                stroke="#57534E"
                strokeWidth="1.3"
              />
            </g>
            <g transform="translate(125, 18)">
              <path d="M 25 8 C 25 0, 35 0, 35 10 C 35 16, 28 18, 25 22" fill="none" stroke="#78350F" strokeWidth="1.6" />
              <circle cx="25" cy="25" r="3" fill="none" stroke="#78350F" strokeWidth="1.4" />
              <path
                d="M 25 30 C 42 56, 52 78, 52 96 C 52 114, 40 124, 25 124 C 10 124, -2 114, -2 96 C -2 78, 8 56, 25 30 Z"
                fill="#F5F2EB"
                stroke="#2C4A3E"
                strokeWidth="1.8"
              />
              <path
                d="M 25 46 C 35 64, 40 78, 40 94 C 40 105, 34 111, 25 111 C 16 111, 10 105, 10 94 C 10 78, 15 64, 25 46 Z"
                fill="#FAF9F6"
                stroke="#57534E"
                strokeWidth="1.3"
              />
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 240 160" className="w-48 h-32">
            {/* Architectural Mini Bag / Clutch with chevron stitch grid and chain */}
            <path d="M 55 48 C 75 16, 165 16, 185 48" fill="none" stroke="#57534E" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="44" y="48" width="152" height="92" rx="10" fill="#EAE6DD" stroke="#1C1917" strokeWidth="1.8" />
            {/* Flap */}
            <path d="M 44 58 Q 120 106 196 58 L 196 48 L 44 48 Z" fill="#DFD9CC" stroke="#1C1917" strokeWidth="1.5" />
            {/* Stitch chevron lines */}
            {Array.from({ length: 6 }).map((_, idx) => (
              <line
                key={idx}
                x1="56"
                y1={96 + idx * 7}
                x2="184"
                y2={96 + idx * 7}
                stroke="#78716C"
                strokeWidth="1"
                strokeDasharray="6 4"
              />
            ))}
            {/* Magnetic clasp */}
            <circle cx="120" cy="84" r="5" fill="#2C4A3E" />
          </svg>
        )}
        <span className="text-[11px] font-mono text-[#57534E] tracking-wide mt-2">
          Tavola tecnica · {project.dimensions}
        </span>
      </div>
    </div>
  );
};
