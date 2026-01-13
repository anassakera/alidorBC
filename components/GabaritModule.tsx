
import React, { useState } from 'react';
import { NumericInput } from './NumericInput';
import { GeometricPreview } from './GeometricPreview';
import { GabaritSides, GabaritCorner } from '../types';
import { SHAPE_TYPES } from '../constants';
import { Square, Box } from 'lucide-react';

interface GabaritModuleProps {
  onAdd: (gabarit: GabaritCorner) => void;
}

export const GabaritModule: React.FC<GabaritModuleProps> = ({ onAdd }) => {
  const [shape, setShape] = useState<'l_shape' | 'cut_corner' | 'pentagon'>('l_shape');
  const [sides, setSides] = useState<GabaritSides>({ a: 35, b: 100, c: 45, d: 70, e: 35 });
  const [thickness, setThickness] = useState(30);

  const handleFinish = () => {
    onAdd({
      id: Date.now().toString(),
      type: 'gabarit_corner',
      shape_type: shape,
      sides,
      thickness
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Square className="w-5 h-5 text-indigo-500" />
            Shape Type
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {SHAPE_TYPES.map(s => (
              <button
                key={s.id}
                onClick={() => setShape(s.id as any)}
                className={`p-4 text-left font-bold rounded-xl border flex items-center justify-between transition-all ${
                  shape === s.id 
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm' 
                  : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                }`}
              >
                {s.label}
                <div className={`w-4 h-4 rounded-full border-2 ${shape === s.id ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Box className="w-5 h-5 text-orange-500" />
            Dimensions (Clockwise)
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <NumericInput label="Side A" value={sides.a} onChange={(v) => setSides({...sides, a: v})} suffix="cm" />
            <NumericInput label="Side B" value={sides.b} onChange={(v) => setSides({...sides, b: v})} suffix="cm" />
            <NumericInput label="Side C" value={sides.c} onChange={(v) => setSides({...sides, c: v})} suffix="cm" />
            <NumericInput label="Side D" value={sides.d} onChange={(v) => setSides({...sides, d: v})} suffix="cm" />
            {shape === 'pentagon' && (
              <NumericInput label="Side E" value={sides.e || 0} onChange={(v) => setSides({...sides, e: v})} suffix="cm" />
            )}
            <div className="col-span-2 pt-2 border-t border-slate-100 mt-2">
              <NumericInput label="Thickness" value={thickness} onChange={setThickness} suffix="cm" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 flex flex-col justify-between">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex-1">
          <h3 className="text-lg font-bold mb-6 text-slate-400">Sketch Preview</h3>
          <GeometricPreview type={shape} sides={sides} />
          
          <div className="mt-8 space-y-3">
            <p className="text-sm text-slate-500 font-medium">Selected dimensions for the operator:</p>
            <div className="grid grid-cols-2 gap-2 text-sm font-bold">
              <div className="bg-slate-50 p-2 rounded">A: {sides.a}cm</div>
              <div className="bg-slate-50 p-2 rounded">B: {sides.b}cm</div>
              <div className="bg-slate-50 p-2 rounded">C: {sides.c}cm</div>
              <div className="bg-slate-50 p-2 rounded">D: {sides.d}cm</div>
            </div>
          </div>
        </div>

        <button
          onClick={handleFinish}
          className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg"
        >
          Add Gabarit to Order
        </button>
      </div>
    </div>
  );
};
