
import React, { useState } from 'react';
import { NumericInput } from './NumericInput';
import { MATELAS_DENSITIES, MATELAS_COLORS } from '../constants';
import { Matelas, FoamDensity } from '../types';
import { ShoppingBag } from 'lucide-react';

interface MatelasModuleProps {
  onAdd: (matelas: Matelas) => void;
}

export const MatelasModule: React.FC<MatelasModuleProps> = ({ onAdd }) => {
  const [model, setModel] = useState('Super Orthopedic');
  const [dimensions, setDimensions] = useState('140x190');
  const [density, setDensity] = useState<FoamDensity | 'Ressort'>('D33');
  const [color, setColor] = useState('White');
  const [qty, setQty] = useState(1);

  const handleFinish = () => {
    onAdd({
      id: Date.now().toString(),
      type: 'matelas',
      model,
      dimensions,
      density,
      color,
      quantity: qty
    });
  };

  const commonSizes = ['90x190', '140x190', '160x200', '180x200'];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-2xl mx-auto space-y-8">
      <h3 className="text-xl font-bold flex items-center gap-2">
        <ShoppingBag className="w-6 h-6 text-pink-500" />
        Standard Mattress Order
      </h3>

      <div className="space-y-6">
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase block mb-2">Model Name</label>
          <input 
            type="text" 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="w-full p-4 border border-slate-200 rounded-xl font-bold text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="e.g. Memory Foam Plus"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase block mb-2">Dimensions (L x W)</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            {commonSizes.map(s => (
              <button
                key={s}
                onClick={() => setDimensions(s)}
                className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                  dimensions === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <input 
            type="text" 
            value={dimensions} 
            onChange={(e) => setDimensions(e.target.value)}
            className="w-full p-4 border border-slate-200 rounded-xl font-bold text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Custom: 100x200"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase block mb-2">Quality / Type</label>
            <select 
              value={density} 
              onChange={(e) => setDensity(e.target.value as any)}
              className="w-full p-4 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {MATELAS_DENSITIES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase block mb-2">Fabric Color</label>
            <div className="flex gap-2">
              {MATELAS_COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    color === c ? 'border-blue-600 scale-110 shadow-md' : 'border-slate-200'
                  }`}
                  style={{ backgroundColor: c.toLowerCase() }}
                  title={c}
                />
              ))}
            </div>
          </div>
        </div>

        <NumericInput label="Quantity" value={qty} onChange={setQty} />
      </div>

      <button
        onClick={handleFinish}
        className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg mt-4"
      >
        Add Mattress to Order
      </button>
    </div>
  );
};
