import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Page } from '../types';

interface HeroProps {
  onPageChange: (page: Page, mode?: 'login' | 'register') => void;
}

export const Hero: React.FC<HeroProps> = ({ onPageChange }) => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Logística 4.0 em Tempo Real
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-navy leading-[1.1] tracking-tight">
              Gestão Portuária <span className="text-primary">Inteligente</span> e Conectada
            </h1>
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Otimize sua cadeia de suprimentos marítima com tecnologia de ponta, visibilidade em tempo real e segurança blockchain de ponta a ponta.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onPageChange('login', 'register')}
                className="px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform flex items-center gap-2"
              >
                Começar Agora <ArrowRight className="size-4" />
              </button>
              <button 
                onClick={() => onPageChange('dashboard')}
                className="px-8 py-4 bg-white text-navy font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Play className="size-4 fill-current" /> Ver Demonstração
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-sky-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/maritime/800/600" 
                alt="Data Visualization" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
