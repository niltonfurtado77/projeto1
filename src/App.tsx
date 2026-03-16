import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Dashboard } from './components/Dashboard';
import { BlockchainFeatures } from './components/BlockchainFeatures';
import { TrackingTimeline } from './components/TrackingTimeline';
import { Analytics } from './components/Analytics';
import { AdminPanel } from './components/AdminPanel';
import { LoginForm } from './components/LoginForm';
import { Footer } from './components/Footer';
import { LiveMap } from './components/LiveMap';
import { Page, User } from './types';
import { USERS } from './constants';
import { supabaseService } from './services/supabaseService';
import { getInitials } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [loginMode, setLoginMode] = useState<'login' | 'register'>('login');
  const [users, setUsers] = useState<User[]>(USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const dbUsers = await supabaseService.getUsers();
      if (dbUsers !== null) {
        // If we have data (even empty), use it. If null (error), keep mock data.
        setUsers(dbUsers.length > 0 ? dbUsers : USERS);
      }
    };
    fetchUsers();
  }, []);

  const handlePageChange = (page: Page, mode: 'login' | 'register' = 'login') => {
    setCurrentPage(page);
    if (page === 'login') {
      setLoginMode(mode);
    }
  };

  const handleRegister = async (newUser: User) => {
    const initials = getInitials(newUser.name);
    const { id, created_at, ...userData } = newUser;
    
    const { data: createdUser, error } = await supabaseService.createUser({
      ...userData,
      initials
    });
    
    if (createdUser) {
      setUsers(prev => [createdUser, ...prev]);
      setCurrentUser(createdUser);
      setCurrentPage('dashboard');
      return true;
    } else {
      // If Supabase fails, we can still allow local login for demo purposes
      // But let's return false to indicate it didn't persist if they want to know
      const userWithInitials = { ...newUser, initials };
      setUsers(prev => [userWithInitials, ...prev]);
      setCurrentUser(userWithInitials);
      setCurrentPage('dashboard');
      console.warn('User registered locally only. Database sync failed:', error);
      return true; // Still return true for demo
    }
  };

  const handleLogin = (email: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      setCurrentPage('dashboard');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero onPageChange={handlePageChange} />
            <BlockchainFeatures />
            <div className="bg-slate-50 py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-black text-navy mb-4">Pronto para o Futuro?</h2>
                  <p className="text-slate-500 max-w-2xl mx-auto font-medium">
                    Junte-se a centenas de empresas que já estão otimizando suas operações com a MarineLogic.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { title: 'Visibilidade Total', desc: 'Saiba onde está cada grama de carga em tempo real.' },
                    { title: 'Custos Reduzidos', desc: 'Otimização de rotas via IA que economiza até 15% em combustível.' },
                    { title: 'Segurança Máxima', desc: 'Documentação inviolável protegida por blockchain.' }
                  ].map((card, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all">
                      <h4 className="text-xl font-bold text-navy mb-3">{card.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'dashboard':
        return (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Dashboard />
            <LiveMap />
          </motion.div>
        );
      case 'tracking':
        return (
          <motion.div
            key="tracking"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <TrackingTimeline />
          </motion.div>
        );
      case 'analytics':
        return (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Analytics />
          </motion.div>
        );
      case 'admin':
        return (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[calc(100vh-64px)] flex flex-col"
          >
            <AdminPanel users={users} onUpdateUsers={setUsers} />
          </motion.div>
        );
      case 'login':
        return (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginForm 
              initialMode={loginMode} 
              onRegister={handleRegister}
              onLogin={handleLogin}
            />
          </motion.div>
        );
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Navbar 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      {currentPage !== 'login' && <Footer />}
    </div>
  );
}
