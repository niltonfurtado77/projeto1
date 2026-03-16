import React from 'react';
import { MapPin, Ship, Navigation, Info, Maximize2, Layers } from 'lucide-react';

export const LiveMap: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-navy tracking-tight">Monitoramento Global</h1>
          <p className="text-slate-500 font-medium">Visualização em tempo real de frotas e ativos portuários.</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50">
            <Layers className="size-5 text-slate-600" />
          </button>
          <button className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50">
            <Maximize2 className="size-5 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 relative h-[600px] bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden shadow-inner">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-50 bg-[url('https://picsum.photos/seed/map-dark/1600/900?grayscale')] bg-cover bg-center" />
          
          {/* Map Grid Overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1754cf 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          {/* Vessel Markers */}
          <div className="absolute top-1/3 left-1/4 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-full animate-ping" />
              <div className="relative bg-primary p-2 rounded-full text-white shadow-xl">
                <Ship className="size-5" />
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <p className="text-xs font-bold text-navy">Ever Laurel</p>
                <p className="text-[10px] text-primary font-bold">18.5 knots • 240° SW</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-1/4 right-1/3 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-4 bg-sky-400/20 rounded-full animate-ping" />
              <div className="relative bg-sky-500 p-2 rounded-full text-white shadow-xl">
                <Ship className="size-5" />
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <p className="text-xs font-bold text-navy">Maersk Voyager</p>
                <p className="text-[10px] text-sky-500 font-bold">21.2 knots • 045° NE</p>
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-6 left-6 flex flex-col gap-2">
            <div className="bg-white/90 backdrop-blur p-1 rounded-lg shadow-xl border border-white/20 flex flex-col">
              <button className="p-2 hover:bg-slate-100 rounded-md font-bold text-lg">+</button>
              <div className="h-px bg-slate-200 mx-2" />
              <button className="p-2 hover:bg-slate-100 rounded-md font-bold text-lg">-</button>
            </div>
            <button className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-xl border border-white/20">
              <Navigation className="size-5 text-primary" />
            </button>
          </div>

          {/* Legend */}
          <div className="absolute top-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-xl border border-white/20 space-y-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Legenda</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-primary" />
                <span className="text-xs font-bold text-navy">Carga Geral</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-sky-500" />
                <span className="text-xs font-bold text-navy">Petroleiros</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-orange-500" />
                <span className="text-xs font-bold text-navy">Apoio Portuário</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
              <Info className="size-4 text-primary" /> Detalhes do Ativo
            </h3>
            <div className="space-y-4">
              <div className="aspect-video rounded-xl bg-slate-100 overflow-hidden border border-slate-200">
                <img src="https://picsum.photos/seed/ship/400/225" alt="Ship" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Nome do Navio</p>
                  <p className="text-sm font-bold text-navy">Ever Laurel</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">MMSI</p>
                    <p className="text-xs font-bold text-navy">235102649</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Bandeira</p>
                    <p className="text-xs font-bold text-navy">Panama (PA)</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <button className="w-full py-2.5 bg-slate-50 text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-white transition-all">
                    Ver Histórico de Rota
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-navy p-6 rounded-2xl text-white shadow-xl shadow-navy/20">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <MapPin className="size-4 text-sky-400" /> Próximas Atracações
            </h3>
            <div className="space-y-4">
              {[
                { port: 'Santos (BR)', time: 'Em 4h 20m', vessel: 'Blue Horizon' },
                { port: 'Itajaí (BR)', time: 'Em 1d 08h', vessel: 'Nordic Trader' }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-3 rounded-xl border border-white/10">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-bold">{item.port}</p>
                    <span className="text-[10px] font-bold text-sky-400">{item.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">{item.vessel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
