
import React, { useState, useEffect } from 'react';
import { SedariModule } from './components/SedariModule';
import { GabaritModule } from './components/GabaritModule';
import { MatelasModule } from './components/MatelasModule';
import { OrderSummary } from './components/OrderSummary';
import { Order, OrderItem } from './types';
import { Layers, Square, ShoppingBag, LayoutDashboard, History } from 'lucide-react';

type ModuleType = 'sedari' | 'gabarit' | 'matelas' | 'dashboard';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('sedari');
  const [order, setOrder] = useState<Order>({
    id: `CMD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
    client_name: '',
    date: new Date().toISOString().split('T')[0],
    is_urgent: false,
    global_notes: '',
    items: []
  });

  // Persist order to local storage for "offline-first" feel
  useEffect(() => {
    const saved = localStorage.getItem('active_order');
    if (saved) {
      try {
        setOrder(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved order");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('active_order', JSON.stringify(order));
  }, [order]);

  const addItem = (item: OrderItem) => {
    setOrder(prev => ({
      ...prev,
      items: [...prev.items, item]
    }));
    setActiveModule('sedari'); // Return to default or keep active? User preference
  };

  const removeItem = (id: string) => {
    setOrder(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-20 md:w-64 bg-slate-900 text-white flex flex-col no-print transition-all duration-300 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl">F</div>
            <span className="hidden md:block font-black text-lg tracking-tight">FOAMFACTORY</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavButton 
            active={activeModule === 'sedari'} 
            onClick={() => setActiveModule('sedari')}
            icon={<Layers className="w-6 h-6" />}
            label="Sedari (Grouped)"
          />
          <NavButton 
            active={activeModule === 'gabarit'} 
            onClick={() => setActiveModule('gabarit')}
            icon={<Square className="w-6 h-6" />}
            label="Gabarit (Coins)"
          />
          <NavButton 
            active={activeModule === 'matelas'} 
            onClick={() => setActiveModule('matelas')}
            icon={<ShoppingBag className="w-6 h-6" />}
            label="Matelas (Standard)"
          />
          <div className="pt-8 opacity-40">
            <NavButton 
              active={activeModule === 'dashboard'} 
              onClick={() => setActiveModule('dashboard')}
              icon={<History className="w-6 h-6" />}
              label="Order History"
            />
          </div>
        </nav>

        <div className="p-6 border-t border-slate-800 hidden md:block">
          <p className="text-xs text-slate-500 font-bold uppercase mb-2">Operator</p>
          <div className="flex items-center gap-3">
            <img src="https://picsum.photos/40/40" className="w-8 h-8 rounded-full" alt="avatar" />
            <div className="text-sm">
              <p className="font-bold">Ahmed M.</p>
              <p className="text-slate-500 text-xs">Factory Floor #1</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        <section className="flex-1 overflow-y-auto p-4 md:p-8 no-print">
          <header className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                {activeModule === 'sedari' && 'Add Sedari Foam'}
                {activeModule === 'gabarit' && 'Gabarit Corner Sketch'}
                {activeModule === 'matelas' && 'Standard Matelas'}
                {activeModule === 'dashboard' && 'Factory Dashboard'}
              </h1>
              <p className="text-slate-500 font-medium">Input specifications accurately for production.</p>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-slate-400">ORDER ID</p>
              <p className="text-lg font-black text-blue-600">{order.id}</p>
            </div>
          </header>

          <div className="max-w-5xl mx-auto">
            {activeModule === 'sedari' && <SedariModule onAdd={addItem} />}
            {activeModule === 'gabarit' && <GabaritModule onAdd={addItem} />}
            {activeModule === 'matelas' && <MatelasModule onAdd={addItem} />}
            {activeModule === 'dashboard' && (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
                <History className="w-16 h-16 text-slate-200 mx-auto" />
                <h2 className="text-xl font-bold text-slate-400">Order History Module</h2>
                <p className="text-slate-400">Searching and viewing past orders will be available in the next update.</p>
              </div>
            )}
          </div>
        </section>

        {/* Order Summary Sidebar */}
        <section className="w-full md:w-[400px] no-print">
          <OrderSummary 
            order={order} 
            onRemoveItem={removeItem}
            onPrint={handlePrint}
            onSetUrgent={(u) => setOrder({...order, is_urgent: u})}
            onNotesChange={(n) => setOrder({...order, global_notes: n})}
            onClientChange={(c) => setOrder({...order, client_name: c})}
          />
        </section>

        {/* Print Template (Hidden in Browser) */}
        <div className="hidden print:block fixed inset-0 bg-white p-10 font-mono text-sm uppercase">
          <div className="border-4 border-black p-6 space-y-6">
            <div className="flex justify-between items-start border-b-2 border-black pb-4">
              <div>
                <h1 className="text-4xl font-black tracking-tighter">BON DE COMMANDE</h1>
                <p className="text-lg font-bold">FOAMFACTORY PRO - MOROCCO</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-black">ID: {order.id}</p>
                <p className="font-bold">DATE: {order.date}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-lg">
              <div className="border-2 border-black p-2">
                <span className="font-bold block text-xs">CLIENT:</span>
                {order.client_name || 'N/A'}
              </div>
              <div className={`border-2 border-black p-2 ${order.is_urgent ? 'bg-black text-white' : ''}`}>
                <span className="font-bold block text-xs">PRIORITY:</span>
                {order.is_urgent ? 'URGENT !!!' : 'NORMAL'}
              </div>
            </div>

            <div className="space-y-4">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-black text-left">
                    <th className="py-2 px-1">#</th>
                    <th className="py-2 px-1">DESCRIPTION / QUALITY</th>
                    <th className="py-2 px-1">DIMENSIONS</th>
                    <th className="py-2 px-1 text-right">QTY</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, idx) => (
                    <tr key={item.id} className="border-b border-slate-300">
                      <td className="py-2 px-1 align-top">{idx + 1}</td>
                      <td className="py-2 px-1 align-top">
                        <div className="font-black">{item.type}</div>
                        {item.type === 'sedari_group' && (
                          <div className="text-[10px] leading-tight mt-1">
                            QUALITY: {item.common_specs.density} | OPTIONS: {item.common_specs.options.join(',')}
                          </div>
                        )}
                      </td>
                      <td className="py-2 px-1 align-top">
                        {item.type === 'sedari_group' && (
                          <div className="space-y-1">
                            <div className="text-[10px]">FIXED: {item.common_specs.width}x{item.common_specs.thickness}</div>
                            {item.pieces.map((p, i) => (
                              <div key={i} className="font-black">L: {p.length} CM</div>
                            ))}
                          </div>
                        )}
                        {item.type === 'gabarit_corner' && (
                          <div className="font-black text-xs">
                            A:{item.sides.a} B:{item.sides.b} C:{item.sides.c} D:{item.sides.d} | T:{item.thickness}
                          </div>
                        )}
                        {item.type === 'matelas' && (
                          <div className="font-black">{item.dimensions} | {item.density} | {item.color}</div>
                        )}
                      </td>
                      <td className="py-2 px-1 align-top text-right">
                        {item.type === 'sedari_group' && (
                          <div className="mt-4">
                            {item.pieces.map((p, i) => <div key={i} className="font-black">x{p.quantity}</div>)}
                          </div>
                        )}
                        {item.type === 'matelas' && <div className="font-black">x{item.quantity}</div>}
                        {item.type === 'gabarit_corner' && <div className="font-black">x1</div>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-2 border-black p-4 mt-8">
              <span className="font-bold block text-xs mb-2">NOTES PRODUCTION:</span>
              <p className="text-lg italic font-bold leading-tight">{order.global_notes || 'AUCUNE NOTE'}</p>
            </div>

            <div className="pt-12 flex justify-between">
              <div className="text-center w-48 border-t border-black pt-2">
                <p className="font-black text-xs">SIGNATURE CLIENT</p>
              </div>
              <div className="text-center w-48 border-t border-black pt-2">
                <p className="font-black text-xs">SIGNATURE USINE</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-3 rounded-xl font-bold transition-all ${
      active 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="hidden md:block whitespace-nowrap overflow-hidden text-ellipsis">{label}</span>
  </button>
);

export default App;
