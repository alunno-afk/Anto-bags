import React from 'react';
import { CrochetProject } from '../data/crochetCatalog';

interface StitchSchemaDiagramProps {
  project: CrochetProject;
}

export const StitchSchemaDiagram: React.FC<StitchSchemaDiagramProps> = ({ project }) => {
  const { diagramType } = project.schema;

  return (
    <div className="bg-[#FAF9F6] border border-[#E7E5E0] rounded-xl p-6 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-4 border-b border-[#E7E5E0] pb-3">
        <span className="text-xs font-medium text-[#57534E] tracking-wide">
          Diagramma tecnico · {project.dimensions}
        </span>
        <span className="text-xs font-mono tabular-nums text-[#2C4A3E] font-medium">
          Uncinetto {project.hook.primaryMm}
        </span>
      </div>

      <div className="w-full max-w-[380px] aspect-[4/3] flex items-center justify-center">
        {diagramType === 'radial-bag' && (
          <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label={`Schema radiale per ${project.title}`}>
            {/* Concentric base rings */}
            <circle cx="160" cy="120" r="96" fill="none" stroke="#D6D3CD" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="160" cy="120" r="72" fill="none" stroke="#A8A29E" strokeWidth="1.2" />
            <circle cx="160" cy="120" r="48" fill="none" stroke="#57534E" strokeWidth="1.2" />
            <circle cx="160" cy="120" r="24" fill="none" stroke="#2C4A3E" strokeWidth="1.4" />
            <circle cx="160" cy="120" r="7" fill="none" stroke="#1C1917" strokeWidth="1.8" />

            {/* Stitch symbols placed radially */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 160 + Math.cos(angle) * 24;
              const y1 = 120 + Math.sin(angle) * 24;
              const x2 = 160 + Math.cos(angle) * 48;
              const y2 = 120 + Math.sin(angle) * 48;
              const x3 = 160 + Math.cos(angle) * 72;
              const y3 = 120 + Math.sin(angle) * 72;
              const x4 = 160 + Math.cos(angle) * 96;
              const y4 = 120 + Math.sin(angle) * 96;
              return (
                <g key={i}>
                  {/* Cross for MB */}
                  <line x1={x1 - 3} y1={y1 - 3} x2={x1 + 3} y2={y1 + 3} stroke="#2C4A3E" strokeWidth="1.4" />
                  <line x1={x1 + 3} y1={y1 - 3} x2={x1 - 3} y2={y1 + 3} stroke="#2C4A3E" strokeWidth="1.4" />
                  {/* V for AUM */}
                  <polyline
                    points={`${x2 - 4},${y2 - 3} ${x2},${y2 + 4} ${x2 + 4},${y2 - 3}`}
                    fill="none"
                    stroke="#1C1917"
                    strokeWidth="1.3"
                  />
                  {/* Outer MB markers */}
                  <circle cx={x3} cy={y3} r="2.2" fill="#57534E" />
                  <circle cx={x4} cy={y4} r="2.5" fill="none" stroke="#2C4A3E" strokeWidth="1.3" />
                </g>
              );
            })}
            <text x="160" y="232" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
              AM · 6 MB · Aumenti ×6 per giro · Giro salita costa retro
            </text>
          </svg>
        )}

        {diagramType === 'oval-base' && (
          <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label={`Schema ovale e rete per ${project.title}`}>
            {/* Oval base curves */}
            <rect x="75" y="92" width="170" height="56" rx="28" fill="none" stroke="#2C4A3E" strokeWidth="1.5" />
            <rect x="55" y="74" width="210" height="92" rx="46" fill="none" stroke="#57534E" strokeWidth="1.2" />
            <rect x="35" y="56" width="250" height="128" rx="64" fill="none" stroke="#A8A29E" strokeWidth="1.1" strokeDasharray="4 3" />
            {/* Center chain line */}
            <line x1="95" y1="120" x2="225" y2="120" stroke="#1C1917" strokeWidth="1.5" />
            {Array.from({ length: 11 }).map((_, idx) => (
              <ellipse
                key={idx}
                cx={100 + idx * 12}
                cy="120"
                rx="4.5"
                ry="2.5"
                fill="#FAF9F6"
                stroke="#1C1917"
                strokeWidth="1.2"
              />
            ))}
            {/* End curve increase fan */}
            {[-40, -20, 0, 20, 40].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <g key={idx}>
                  <line
                    x1="228"
                    y1="120"
                    x2={228 + Math.cos(rad) * 32}
                    y2={120 + Math.sin(rad) * 32}
                    stroke="#2C4A3E"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="92"
                    y1="120"
                    x2={92 - Math.cos(rad) * 32}
                    y2={120 + Math.sin(rad) * 32}
                    stroke="#2C4A3E"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
            <text x="160" y="216" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
              26 CAT centrali · 3 AUM ai poli · Motivo 2 MA + 1 CAT
            </text>
          </svg>
        )}

        {diagramType === 'linear-grid' && (
          <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label={`Schema lineare a righe per ${project.title}`}>
            {/* Grid of rows representing linear panel */}
            {Array.from({ length: 6 }).map((_, rowIdx) => {
              const y = 46 + rowIdx * 26;
              return (
                <g key={rowIdx}>
                  <text x="26" y={y + 4} className="fill-[#57534E] text-[9px] font-mono">
                    R{rowIdx + 1}
                  </text>
                  {Array.from({ length: 12 }).map((__, colIdx) => {
                    const x = 58 + colIdx * 19;
                    return (
                      <g key={colIdx}>
                        {rowIdx === 0 ? (
                          <ellipse cx={x} cy={y} rx="6" ry="3.2" fill="none" stroke="#1C1917" strokeWidth="1.4" />
                        ) : (
                          <g>
                            <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} stroke="#2C4A3E" strokeWidth="1.5" />
                            <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} stroke="#2C4A3E" strokeWidth="1.5" />
                          </g>
                        )}
                      </g>
                    );
                  })}
                  {/* Turning chain */}
                  {rowIdx > 0 && rowIdx % 2 === 1 && (
                    <path d={`M 274 ${y + 12} Q 288 ${y} 274 ${y - 12}`} fill="none" stroke="#78716C" strokeWidth="1.2" strokeDasharray="2 2" />
                  )}
                  {rowIdx > 0 && rowIdx % 2 === 0 && (
                    <path d={`M 50 ${y + 12} Q 36 ${y} 50 ${y - 12}`} fill="none" stroke="#78716C" strokeWidth="1.2" strokeDasharray="2 2" />
                  )}
                </g>
              );
            })}
            <text x="160" y="216" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
              Andata e ritorno · R1 Catenelle avvio · R2+ Maglia Bassa compatta
            </text>
          </svg>
        )}

        {diagramType === 'star-mandala' && (
          <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label={`Schema stella a 8 punte per ${project.title}`}>
            <circle cx="160" cy="116" r="18" fill="none" stroke="#1C1917" strokeWidth="1.4" />
            <circle cx="160" cy="116" r="40" fill="none" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const prevAngle = ((i * 45 - 22.5) * Math.PI) / 180;
              const nextAngle = ((i * 45 + 22.5) * Math.PI) / 180;
              const tipX = 160 + Math.cos(angle) * 84;
              const tipY = 116 + Math.sin(angle) * 84;
              const p1x = 160 + Math.cos(prevAngle) * 40;
              const p1y = 116 + Math.sin(prevAngle) * 40;
              const p2x = 160 + Math.cos(nextAngle) * 40;
              const p2y = 116 + Math.sin(nextAngle) * 40;
              return (
                <g key={i}>
                  <polyline
                    points={`${p1x},${p1y} ${tipX},${tipY} ${p2x},${p2y}`}
                    fill="none"
                    stroke="#2C4A3E"
                    strokeWidth="1.5"
                  />
                  {/* Picot ring at tip */}
                  <circle cx={tipX + Math.cos(angle) * 5} cy={tipY + Math.sin(angle) * 5} r="3" fill="#FAF9F6" stroke="#1C1917" strokeWidth="1.2" />
                  {/* Inner DC spoke */}
                  <line
                    x1={160 + Math.cos(angle) * 18}
                    y1={116 + Math.sin(angle) * 18}
                    x2={160 + Math.cos(angle) * 54}
                    y2={116 + Math.sin(angle) * 54}
                    stroke="#57534E"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
            <text x="160" y="226" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
              16 MA centrali · 8 Archetti · 8 Punte simmetriche con picot
            </text>
          </svg>
        )}

        {diagramType === 'teardrop-jewelry' && (
          <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label={`Schema goccia per ${project.title}`}>
            {/* Earring hook */}
            <path d="M 160 22 C 160 12, 174 12, 174 24 C 174 32, 165 36, 160 40" fill="none" stroke="#78350F" strokeWidth="1.8" />
            <circle cx="160" cy="45" r="4.5" fill="none" stroke="#78350F" strokeWidth="1.6" />
            {/* Teardrop outer */}
            <path
              d="M 160 52 C 192 98, 212 132, 212 160 C 212 190, 189 208, 160 208 C 131 208, 108 190, 108 160 C 108 132, 128 98, 160 52 Z"
              fill="none"
              stroke="#2C4A3E"
              strokeWidth="1.8"
            />
            {/* Teardrop mid ring */}
            <path
              d="M 160 66 C 182 104, 197 132, 197 158 C 197 180, 181 194, 160 194 C 139 194, 123 180, 123 158 C 123 132, 138 104, 160 66 Z"
              fill="none"
              stroke="#57534E"
              strokeWidth="1.3"
              strokeDasharray="3 2"
            />
            {/* Teardrop inner ring */}
            <path
              d="M 160 84 C 173 114, 180 135, 180 154 C 180 169, 171 178, 160 178 C 149 178, 140 169, 140 154 C 140 135, 147 114, 160 84 Z"
              fill="none"
              stroke="#1C1917"
              strokeWidth="1.5"
            />
            {/* Stitch ticks on lower arc */}
            {[-50, -25, 0, 25, 50].map((deg, idx) => {
              const rad = ((90 + deg) * Math.PI) / 180;
              const x1 = 160 + Math.cos(rad) * 20;
              const y1 = 154 + Math.sin(rad) * 24;
              const x2 = 160 + Math.cos(rad) * 50;
              const y2 = 154 + Math.sin(rad) * 54;
              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2C4A3E" strokeWidth="1.3" />;
            })}
            <text x="160" y="230" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
              28 CAT · Gradazione MBSS → MB → MMA → MA in basso
            </text>
          </svg>
        )}
      </div>

      <p className="text-xs text-[#57534E] text-center mt-3 leading-relaxed">
        {project.schema.caption}
      </p>
    </div>
  );
};
