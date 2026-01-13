
import React from 'react';

interface NumericInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  suffix?: string;
  className?: string;
}

export const NumericInput: React.FC<NumericInputProps> = ({ label, value, onChange, suffix, className }) => {
  const handleIncrement = () => onChange(value + 1);
  const handleDecrement = () => onChange(Math.max(0, value - 1));

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="flex items-center">
        <button 
          type="button"
          onClick={handleDecrement}
          className="w-12 h-12 bg-white border border-slate-300 rounded-l-lg flex items-center justify-center text-xl font-bold active:bg-slate-100 transition-colors"
        >
          -
        </button>
        <div className="relative flex-1">
          <input
            type="number"
            value={value || ''}
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            className="w-full h-12 border-y border-slate-300 text-center text-lg font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 z-10"
          />
          {suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
              {suffix}
            </span>
          )}
        </div>
        <button 
          type="button"
          onClick={handleIncrement}
          className="w-12 h-12 bg-white border border-slate-300 rounded-r-lg flex items-center justify-center text-xl font-bold active:bg-slate-100 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
};
