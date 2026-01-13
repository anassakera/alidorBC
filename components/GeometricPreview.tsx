
import React from 'react';
import { GabaritSides } from '../types';

interface GeometricPreviewProps {
  type: 'l_shape' | 'cut_corner' | 'pentagon';
  sides: GabaritSides;
}

export const GeometricPreview: React.FC<GeometricPreviewProps> = ({ type, sides }) => {
  // Simple proportional scaling
  const scale = 1.5;
  const a = sides.a * scale;
  const b = sides.b * scale;
  const c = sides.c * scale;
  const d = sides.d * scale;
  const e = (sides.e || 0) * scale;

  let points = "";
  if (type === 'l_shape') {
    // Basic L-shape logic
    points = `0,0 ${b},0 ${b},${a} ${a},${a} ${a},${b} 0,${b}`;
  } else if (type === 'cut_corner') {
    // Cut corner rectangle
    points = `0,0 ${b},0 ${b},${a} ${b-c},${a+d} 0,${a+d}`;
  } else {
    // Pentagon
    points = `20,0 ${b},20 ${b},${c} ${d},${c+20} 0,${c}`;
  }

  return (
    <div className="bg-slate-100 rounded-xl p-4 flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-slate-200">
      <svg width="250" height="200" viewBox="0 0 250 200" className="drop-shadow-md">
        <polygon 
          points={points} 
          fill="#3b82f633" 
          stroke="#3b82f6" 
          strokeWidth="3" 
          strokeLinejoin="round"
        />
        <text x="10" y="20" fontSize="12" fill="#64748b" fontWeight="bold">PREVIEW</text>
      </svg>
      <div className="mt-2 text-xs text-slate-400 font-medium italic">Dimensions are indicative only</div>
    </div>
  );
};
