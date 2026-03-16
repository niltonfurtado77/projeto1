import React, { useState } from 'react';
import { Ship, Mail, Lock, ArrowRight, Github, User as UserIcon, CheckCircle2 } from 'lucide-react';
import { getInitials } from '../lib/utils';
import { User } from '../types';

interface LoginFormProps {
  initialMode?: 'login' | 'register';
  onRegister?: (user: User) => Promise<boolean>;
  onLogin?: (email: string) => boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({ initialMode = 'login', onRegister, onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(initialMode === 'register');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Por favor preencha todos os campos.');
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        role: 'Viewer',
        status: 'Active',
        initials: getInitials(formData.name)
      };

      if (onRegister) {
        const success = await onRegister(newUser);
        if (success) {
          setIsSuccess(true);
        } else {
          setError('Erro ao criar conta. Verifique os dados ou tente novamente mais tarde.');
        }
      }
    } else {
      if (!formData.email || !formData.password) {
        setError('Por favor preencha todos os campos.');
        return;
      }

      if (onLogin) {
        const success = onLogin(formData.email);
        if (!success) {
          setError('Credenciais inválidas ou utilizador não encontrado.');
        }
      }
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-12 text-center space-y-6">
          <div className="mx-auto bg-green-100 w-20 h-20 rounded-full flex items-center justify-center">
            <CheckCircle2 className="size-10 text-green-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-navy">Conta Criada!</h2>
            <p className="text-slate-500 font-medium">
              Sua conta foi criada com sucesso com o perfil de <strong>Visualizador</strong>.
            </p>
          </div>
          <p className="text-sm text-slate-400">Redirecionando para o login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-slate-50">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
        <div className="p-8 lg:p-16 space-y-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Ship className="text-white size-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-navy">MarineLogic</span>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-navy">
              {isRegistering ? 'Criar sua conta' : 'Bem-vindo de volta'}
            </h1>
            <p className="text-slate-500 font-medium">
              {isRegistering 
                ? 'Junte-se à maior rede de logística marítima.' 
                : 'Acesse o seu painel de controle logístico.'}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-shake">
                {error}
              </div>
            )}
            {isRegistering && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Nome Completo</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">E-mail Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  placeholder="nome@empresa.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-navy">Senha</label>
                {!isRegistering && (
                  <a href="#" className="text-xs font-bold text-primary hover:underline">Esqueceu a senha?</a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
              {isRegistering ? 'Criar Conta' : 'Entrar na Plataforma'} <ArrowRight className="size-5" />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold">Ou continue com</span></div>
          </div>

          <button className="w-full bg-white border border-slate-200 text-navy font-bold py-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
            <Github className="size-5" /> GitHub Enterprise
          </button>

          <p className="text-center text-sm text-slate-500">
            {isRegistering ? (
              <>
                Já tem uma conta?{' '}
                <button 
                  onClick={() => setIsRegistering(false)} 
                  className="text-primary font-bold hover:underline"
                >
                  Fazer Login
                </button>
              </>
            ) : (
              <>
                Não tem uma conta?{' '}
                <button 
                  onClick={() => setIsRegistering(true)} 
                  className="text-primary font-bold hover:underline"
                >
                  Criar Conta
                </button>
              </>
            )}
          </p>
        </div>

        <div className="hidden lg:block relative bg-primary">
          <img 
            src="https://picsum.photos/seed/port/800/1000" 
            alt="Port View" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-12 text-white">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                Blockchain Secured
              </div>
              <h2 className="text-4xl font-black leading-tight">A infraestrutura digital para o comércio global.</h2>
              <p className="text-white/80 font-medium">Mais de 500 portos conectados em uma rede única e segura.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
