
import React from 'react';
import { Order, OrderItem } from '../types';
import { Trash2, FileText, Send, AlertCircle, Printer } from 'lucide-react';

interface OrderSummaryProps {
  order: Order;
  onRemoveItem: (id: string) => void;
  onPrint: () => void;
  onSetUrgent: (urgent: boolean) => void;
  onNotesChange: (notes: string) => void;
  onClientChange: (name: string) => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ 
  order, onRemoveItem, onPrint, onSetUrgent, onNotesChange, onClientChange 
}) => {
  return (
    <div className="flex flex-col h-full bg-white border-l border-slate-200">
      <div className="p-6 border-b border-slate-100 no-print">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          Active Order
        </h2>
        
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Client Name"
            value={order.client_name}
            onChange={(e) => onClientChange(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-lg font-bold outline-none focus:border-blue-500"
          />
          
          <div className="flex items-center gap-2 p-3 bg-rose-50 rounded-lg">
            <input 
              type="checkbox" 
              id="urgent"
              checked={order.is_urgent}
              onChange={(e) => onSetUrgent(e.target.checked)}
              className="w-5 h-5 accent-rose-500" 
            />
            <label htmlFor="urgent" className="text-sm font-bold text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" /> URGENT ORDER
            </label>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {order.items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
            <ShoppingBag className="w-12 h-12 opacity-20" />
            <p className="font-medium">No items added yet</p>
          </div>
        ) : (
          order.items.map((item, idx) => (
            <div key={item.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group animate-in fade-in slide-in-from-right-4 duration-300">
              <button 
                onClick={() => onRemoveItem(item.id)}
                className="absolute top-2 right-2 p-2 text-slate-300 hover:text-rose-500 no-print transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-slate-200 text-slate-600 flex items-center justify-center rounded-full text-[10px] font-black">
                  #{idx + 1}
                </span>
                
                <div className="flex-1">
                  {item.type === 'sedari_group' && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900">SEDARI</span>
                        <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 rounded">{item.common_specs.density}</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        {item.common_specs.width}x{item.common_specs.thickness}cm • {item.common_specs.options.join(', ')}
                      </p>
                      <div className="mt-2 space-y-1">
                        {item.pieces.map((p, i) => (
                          <div key={i} className="text-sm font-bold bg-white p-1 px-2 rounded border border-slate-100 flex justify-between">
                            <span>L: {p.length}cm</span>
                            <span className="text-slate-400">x{p.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.type === 'gabarit_corner' && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 uppercase">Gabarit ({item.shape_type})</span>
                      </div>
                      <p className="text-xs text-slate-500 font-bold">
                        A:{item.sides.a} B:{item.sides.b} C:{item.sides.c} D:{item.sides.d} • {item.thickness}cm
                      </p>
                    </div>
                  )}

                  {item.type === 'matelas' && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 uppercase">Matelas</span>
                        <span className="text-xs font-bold bg-pink-100 text-pink-700 px-2 rounded">{item.density}</span>
                      </div>
                      <p className="text-sm font-bold">{item.model}</p>
                      <p className="text-xs text-slate-500 font-medium">
                        {item.dimensions} • {item.color} • x{item.quantity}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-6 border-t border-slate-100 no-print space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase block mb-1">Production Notes</label>
          <textarea 
            className="w-full p-3 border border-slate-200 rounded-lg text-sm font-medium h-20 outline-none focus:border-blue-500"
            placeholder="Add special instructions..."
            value={order.global_notes}
            onChange={(e) => onNotesChange(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={onPrint}
            className="flex-1 py-3 bg-white border border-slate-300 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
          >
            <Printer className="w-5 h-5" /> Print
          </button>
          <button 
            disabled={order.items.length === 0}
            className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 disabled:bg-slate-300 transition-all shadow-lg shadow-blue-200"
          >
            <Send className="w-5 h-5" /> Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// Simple shopping bag icon for empty state
function ShoppingBag(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
  );
}
