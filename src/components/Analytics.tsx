import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Package2, Clock, ShieldCheck, Leaf, TrendingUp, TrendingDown, Calendar, Filter, Download, MoreVertical, Ship } from 'lucide-react';
import { RECENT_SHIPMENTS } from '../constants';
import { cn } from '../lib/utils';

const routeData = [
  { name: 'Week 1', planned: 32, actual: 28 },
  { name: 'Week 2', planned: 24, actual: 26 },
  { name: 'Week 3', planned: 40, actual: 38 },
  { name: 'Week 4', planned: 28, actual: 30 },
  { name: 'Week 5', planned: 36, actual: 34 },
];

const costData = [
  { name: 'Fuel & Energy', value: 45, color: '#1754cf' },
  { name: 'Port Fees', value: 25, color: '#38bdf8' },
  { name: 'Documentation', value: 20, color: '#818cf8' },
  { name: 'Insurance', value: 10, color: '#cbd5e1' },
];

export const Analytics: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-navy tracking-tight">Analytics & Performance</h1>
          <p className="text-slate-500 font-medium">Real-time maritime logistics insights and predictive modeling</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1">
            <button className="px-4 py-1.5 text-xs font-bold rounded-md bg-primary/10 text-primary">Last 30 Days</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-navy">Quarterly</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-navy">Yearly</button>
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-xs font-bold shadow-sm">
            <Calendar className="size-4" /> Oct 1 - Oct 31, 2023
          </button>
          <button className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm">
            <Filter className="size-4 text-slate-600" />
          </button>
          <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm">
            <Download className="size-4" /> Export Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Volume (TEU)', value: '124,500', trend: '+5.2%', up: true, icon: Package2, color: 'bg-blue-50 text-primary' },
          { label: 'Avg. Transit Time', value: '14.2 Days', trend: '-1.1%', up: false, icon: Clock, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Blockchain Verification', value: '100.0%', trend: 'Stable', icon: ShieldCheck, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Carbon Reduction', value: '12.5%', trend: '+2.4%', up: true, icon: Leaf, color: 'bg-sky-50 text-sky-600' }
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${kpi.color}`}>
                <kpi.icon className="size-5" />
              </div>
              {kpi.trend && (
                <span className={cn(
                  "text-xs font-bold flex items-center gap-1",
                  kpi.trend === 'Stable' ? "text-slate-400" : (kpi.up ? "text-emerald-500" : "text-rose-500")
                )}>
                  {kpi.trend !== 'Stable' && (kpi.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />)}
                  {kpi.trend}
                </span>
              )}
            </div>
            <p className="text-slate-500 text-sm font-medium mb-1">{kpi.label}</p>
            <h3 className="text-2xl font-black text-navy leading-none">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-navy font-bold">Route Efficiency</h4>
              <p className="text-xs text-slate-500">Planned vs. Actual Transit Times (Days)</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary" /> Planned</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-sky-300" /> Actual</div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="planned" fill="#1754cf" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <h4 className="text-navy font-bold mb-1">Cost Analysis</h4>
          <p className="text-xs text-slate-500 mb-6">Logistics cost breakdown</p>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-2">
            {costData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-navy font-bold">Recent Shipment Performance</h4>
          <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            View All Shipments <ArrowRight className="size-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[11px] font-black uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Vessel / ID</th>
                <th className="px-6 py-4">Route</th>
                <th className="px-6 py-4">Performance Score</th>
                <th className="px-6 py-4">Delay (Hrs)</th>
                <th className="px-6 py-4">Blockchain Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RECENT_SHIPMENTS.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded bg-slate-100 flex items-center justify-center">
                        <Ship className="text-slate-500 size-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-navy">{shipment.vessel}</p>
                        <p className="text-[10px] text-slate-500">{shipment.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-medium text-slate-600">{shipment.origin} → {shipment.destination.split(',')[0]}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full",
                            (shipment.performance || 0) > 80 ? "bg-emerald-500" : "bg-orange-400"
                          )} 
                          style={{ width: `${shipment.performance}%` }} 
                        />
                      </div>
                      <span className="text-xs font-bold">{shipment.performance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-xs font-medium",
                      shipment.delay?.includes('+') ? "text-rose-500 font-bold" : "text-slate-500"
                    )}>
                      {shipment.delay}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold border border-emerald-200">Verified</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                      <MoreVertical className="size-4 text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
);
