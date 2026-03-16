import React, { useEffect, useState } from 'react';
import { Warehouse, Ship, MapPin } from 'lucide-react';
import { RECENT_SHIPMENTS } from '../constants';
import { supabaseService } from '../services/supabaseService';
import { Shipment } from '../types';
import { cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>(RECENT_SHIPMENTS);

  useEffect(() => {
    const fetchShipments = async () => {
      const dbShipments = await supabaseService.getShipments();
      if (dbShipments.length > 0) {
        setShipments(dbShipments);
      }
    };
    fetchShipments();
  }, []);

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-navy">Centro de Comando Unificado</h2>
          <p className="mt-4 text-slate-600">Controle total da sua operação em uma única interface moderna.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Warehouses Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-navy flex items-center gap-2">
                <Warehouse className="text-primary size-5" /> Armazéns
              </h3>
              <span className="text-xs font-medium text-slate-500 uppercase">Status Global</span>
            </div>
            <div className="space-y-6">
              {[
                { name: 'Terminal Norte', value: 85, color: 'bg-primary' },
                { name: 'Terminal Sul', value: 42, color: 'bg-sky-500' }
              ].map((terminal) => (
                <div key={terminal.name} className="p-4 rounded-xl bg-slate-50 space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-tighter">{terminal.name}</span>
                      <span className="text-lg font-bold text-navy">{terminal.value}% <span className="text-[10px] font-medium text-slate-500">Ocupação</span></span>
                    </div>
                    <div className="flex gap-1 items-end">
                      {[1, 2, 3, 4].map((i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "w-1.5 rounded-full",
                            terminal.color,
                            i === 1 && "h-4 opacity-20",
                            i === 2 && "h-6 opacity-40",
                            i === 3 && "h-8 opacity-60",
                            i === 4 && "h-10"
                          )} 
                        />
                      ))}
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div className={cn("h-full rounded-full", terminal.color)} style={{ width: `${terminal.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Preview Card */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-navy flex items-center gap-2">
                <Ship className="text-primary size-5" /> Frotas em Trânsito
              </h3>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded">12 EM CURSO</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-bold rounded">2 ATEMPORAL</span>
              </div>
            </div>
            <div className="relative h-[280px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <img 
                src="https://picsum.photos/seed/map/1200/600?grayscale" 
                alt="Map" 
                className="w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/4 left-1/3 text-primary animate-bounce">
                <MapPin className="size-8" />
                <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow text-[10px] font-bold">Ever Laurel</div>
              </div>
              <div className="absolute bottom-1/3 right-1/4 text-sky-500 animate-pulse">
                <MapPin className="size-8" />
                <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow text-[10px] font-bold">Maersk Voyager</div>
              </div>
            </div>
          </div>
        </div>

        {/* Shipments Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-navy">Gerenciamento de Cargas Recentes</h3>
            <button className="text-primary text-sm font-semibold hover:underline">Ver Relatório Completo</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">ID Contentor</th>
                  <th className="px-6 py-4">Mercadoria</th>
                  <th className="px-6 py-4">Origem</th>
                  <th className="px-6 py-4">Destino</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Data Prevista</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shipments.map((shipment) => (
                  <tr key={shipment.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-primary font-bold">{shipment.id}</td>
                    <td className="px-6 py-4 text-sm">{shipment.commodity}</td>
                    <td className="px-6 py-4 text-sm">{shipment.origin}</td>
                    <td className="px-6 py-4 text-sm">{shipment.destination}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold",
                        shipment.status === 'MAR ADENTRO' ? "bg-blue-100 text-blue-700" : 
                        shipment.status === 'CONCLUÍDO' ? "bg-green-100 text-green-700" :
                        "bg-orange-100 text-orange-700"
                      )}>
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{shipment.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
