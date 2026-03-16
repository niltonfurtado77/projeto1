import React from 'react';
import { ShieldCheck, Eye, Shield, Network } from 'lucide-react';
import { motion } from 'motion/react';

export const BlockchainFeatures: React.FC = () => {
  const features = [
    { icon: ShieldCheck, title: 'Imutabilidade', desc: 'Registros permanentes e impossíveis de alterar ou excluir.', color: 'bg-primary/5 text-primary' },
    { icon: Eye, title: 'Transparência', desc: 'Rastreio visível para todos os stakeholders autorizados.', color: 'bg-sky-50 text-sky-500' },
    { icon: Shield, title: 'Segurança', desc: 'Criptografia de nível militar protegendo cada contentor.', color: 'bg-sky-50 text-sky-500' },
    { icon: Network, title: 'Consenso', desc: 'Validação multi-ponto de todas as transações de carga.', color: 'bg-primary/5 text-primary' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div 
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn("p-8 rounded-2xl border border-slate-100 space-y-4", f.color)}
              >
                <f.icon className="size-10" />
                <h4 className="font-bold text-navy">{f.title}</h4>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl font-bold text-navy leading-tight">Módulo Blockchain: Confiança Digital Sem Limites</h2>
            <p className="text-lg text-slate-600">
              Nosso sistema de Rastreio de Contentores via Blockchain elimina fraudes e discrepâncias na documentação. Cada movimentação é um bloco único e seguro na sua cadeia logística.
            </p>
            <ul className="space-y-4">
              {[
                'Smart Contracts para liberação automática de carga.',
                'Rastreabilidade auditável em tempo real.',
                'Integração direta com portos internacionais.'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold">
                  <div className="bg-primary/10 p-1 rounded-full">
                    <ShieldCheck className="text-primary size-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
