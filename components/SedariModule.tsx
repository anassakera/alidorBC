
import React, { useState } from 'react';
import { NumericInput } from './NumericInput';
import { FOAM_DENSITIES, ADD_ONS } from '../constants';
import { CommonSpecs, SedariPiece, SedariGroup, FoamDensity } from '../types';
import { Plus, Trash2, Layers } from 'lucide-react';

interface SedariModuleProps {
  onAdd: (group: SedariGroup) => void;
}

export const SedariModule: React.FC<SedariModuleProps> = ({ onAdd }) => {
  const [commonSpecs, setCommonSpecs] = useState<CommonSpecs>({
    width: 70,
    thickness: 30,
    density: 'D33',
    options: []
  });

  const [currentPiece, setCurrentPiece] = useState({ length: 166, qty: 1 });
  const [pieces, setPieces] = useState<SedariPiece[]>([]);

  const toggleOption = (opt: string) => {
    setCommonSpecs(prev => ({
      ...prev,
      options: prev.options.includes(opt) 
        ? prev.options.filter(o => o !== opt) 
        : [...prev.options, opt]
    }));
  };

  const addPiece = () => {
    if (currentPiece.length > 0) {
      // Fix: Map 'qty' from local state to 'quantity' required by SedariPiece interface
      setPieces([...pieces, { 
        id: Date.now().toString(), 
        length: currentPiece.length, 
        quantity: currentPiece.qty 
      }]);
      // Keep length for rapid entry or reset? Business choice: reset helps avoid errors
    }
  };

  const removePiece = (id: string) => {
    setPieces(pieces.filter(p => p.id !== id));
  };

  const handleFinish = () => {
    if (pieces.length === 0) return;
    onAdd({
      id: Date.now().toString(),
      type: 'sedari_group',
      common_specs: commonSpecs,
      pieces
    });
    setPieces([]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-500" />
          Common Specifications (Parent)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <NumericInput 
            label="Fixed Width" 
            value={commonSpecs.width} 
            onChange={(val) => setCommonSpecs({...commonSpecs, width: val})} 
            suffix="cm"
          />
          <NumericInput 
            label="Fixed Thickness" 
            value={commonSpecs.thickness} 
            onChange={(val) => setCommonSpecs({...commonSpecs, thickness: val})} 
            suffix="cm"
          />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Quality (Density)</label>
            <div className="grid grid-cols-3 gap-2">
              {FOAM_DENSITIES.map(d => (
                <button
                  key={d}
                  onClick={() => setCommonSpecs({...commonSpecs, density: d})}
                  className={`py-2 text-sm font-bold rounded-lg border transition-all ${
                    commonSpecs.density === d 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="text-xs font-semibold text-slate-500 uppercase mb-2 block">Options / Add-ons</label>
          <div className="flex flex-wrap gap-2">
            {ADD_ONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleOption(opt.id)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                  commonSpecs.options.includes(opt.id)
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-100">
        <h3 className="text-lg font-bold mb-4">Add Pieces (Children)</h3>
        <div className="flex flex-wrap items-end gap-4">
          <NumericInput 
            label="Length" 
            value={currentPiece.length} 
            onChange={(val) => setCurrentPiece({...currentPiece, length: val})} 
            suffix="cm"
            className="flex-1 min-w-[150px]"
          />
          <NumericInput 
            label="Quantity" 
            value={currentPiece.qty} 
            onChange={(val) => setCurrentPiece({...currentPiece, qty: val})} 
            className="w-40"
          />
          <button
            onClick={addPiece}
            className="h-12 px-6 bg-blue-600 text-white rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" /> Add
          </button>
        </div>

        {pieces.length > 0 && (
          <div className="mt-6 bg-white rounded-xl border border-blue-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Length</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pieces.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold">{p.length} cm</td>
                    <td className="px-4 py-3 font-medium">x{p.quantity}</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => removePiece(p.id)} className="text-rose-500 p-2">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <button
        disabled={pieces.length === 0}
        onClick={handleFinish}
        className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors shadow-lg"
      >
        Finish Group & Add to Order
      </button>
    </div>
  );
};
