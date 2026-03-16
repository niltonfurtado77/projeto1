import React from 'react';
import { Warehouse, Ship, Router, Anchor, Truck, Download, Verified, Calendar, RefreshCw, Hourglass, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const TrackingTimeline: React.FC = () => {
  const steps = [
    {
      title: 'Origem: Shanghai, CN - Verificado',
      desc: 'Container lacrado e inventário registrado na rede distribuída.',
      status: 'Concluído',
      time: '2023-10-01 08:00',
      hash: '0x12a9B...8c2f',
      icon: Warehouse,
      color: 'bg-primary',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      title: 'Partida do Porto - Blockchain Validado',
      desc: "Vessel: 'Ever Dawn'. Manifesto de carga assinado digitalmente pelas autoridades portuárias.",
      status: 'Concluído',
      time: '2023-10-03 14:20',
      hash: '0x45b2C...3e9d',
      icon: Ship,
      color: 'bg-primary',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      title: 'Trânsito em Alto Mar - Atualização IoT',
      desc: 'Sensores IoT reportando temperatura e integridade via satélite para o oráculo blockchain.',
      status: 'Em Trânsito',
      time: '2023-10-15 10:00',
      hash: '0x89c7F...1a0b',
      icon: Router,
      color: 'bg-sky-500',
      statusColor: 'bg-sky-100 text-sky-700',
      active: true
    },
    {
      title: 'Chegada: Santos, BR - Aguardando Alfândega',
      desc: 'Atracação confirmada. Liberação alfandegária automática via Smart Contract em processamento.',
      status: 'Pendente',
      time: '2023-10-22 09:15',
      hash: '0x32d4E...5f21',
      icon: Anchor,
      color: 'bg-slate-200 text-slate-600',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
    {
      title: 'Entrega Final - Smart Contract Concluído',
      desc: 'Transferência de custódia e pagamento automático para o transportador terrestre.',
      status: 'Previsto',
      time: 'Estimado: 2023-10-25',
      hash: 'Aguardando Execução...',
      icon: Truck,
      color: 'bg-slate-100 text-slate-400',
      statusColor: 'bg-slate-100 text-slate-500',
      disabled: true
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 lg:py-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">Ativo</span>
            <span className="text-slate-400 text-sm">Ref: ML-77821-X</span>
          </div>
          <h1 className="text-navy text-4xl font-black leading-tight tracking-tight">
            Rastreio em Tempo Real via Blockchain
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl">
            Visibilidade ponta a ponta e integridade de dados garantida por tecnologia de registro distribuído para o transporte marítimo global.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
          <Download className="size-5" /> Exportar Ledger
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {[
          { label: 'Status Atual', value: 'Aguardando Alfândega', sub: 'Processamento', subColor: 'text-yellow-600', pulse: true },
          { label: 'Localização', value: 'Santos, BR', sub: 'Atualizado via Satélite', subColor: 'text-primary' },
          { label: 'ETA Estimado', value: '25 Out 2023', sub: 'Dentro do Cronograma', subColor: 'text-slate-400' },
          { label: 'Integridade Blockchain', value: '100% Validado', sub: 'Hash: 0x7f82...3a1', subColor: 'text-slate-400', icon: Verified }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-xs font-semibold uppercase mb-1">{stat.label}</p>
            <div className="flex items-center gap-2">
              {stat.icon && <stat.icon className="size-5 text-green-600" />}
              <p className="text-navy text-xl font-bold">{stat.value}</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              {stat.pulse && <span className="size-2 rounded-full bg-yellow-500 animate-pulse" />}
              <span className={`text-xs font-medium ${stat.subColor}`}>{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-100">
          <div className="bg-primary/10 p-2 rounded-lg">
            <RefreshCw className="text-primary size-5" />
          </div>
          <h3 className="text-xl font-bold text-navy">Jornada do Container</h3>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-100" />
          
          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex gap-8 ${step.disabled ? 'opacity-60' : ''}`}
              >
                <div className={`z-10 flex size-12 items-center justify-center rounded-full ${step.color} text-white ring-8 ring-white`}>
                  <step.icon className="size-6" />
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                    <h4 className={`text-lg font-bold ${step.disabled ? 'text-slate-500' : 'text-navy'}`}>{step.title}</h4>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${step.statusColor}`}>
                      {step.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">{step.desc}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Calendar className="size-4" /> {step.time}
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Hash:</span>
                      <code className={`text-xs font-mono ${step.disabled ? 'text-slate-400' : 'text-primary'}`}>{step.hash}</code>
                      {step.status === 'Concluído' && <CheckCircle2 className="size-3 text-green-500" />}
                      {step.active && <RefreshCw className="size-3 text-primary animate-spin" />}
                      {step.status === 'Pendente' && <Hourglass className="size-3 text-slate-400" />}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
