import React from 'react';
import { LayoutDashboard, Route, BarChart3, ShieldCheck, LogIn, Menu, X, Bell, Search, Ship } from 'lucide-react';
import { Page, User } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page, mode?: 'login' | 'register') => void;
  currentUser: User | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Início', icon: Ship },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tracking', label: 'Rastreio', icon: Route },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'admin', label: 'Admin', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onPageChange('home')}
          >
            <div className="bg-primary p-1.5 rounded-lg">
              <Ship className="text-white size-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-navy">MarineLogic</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as Page)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-5",
                  currentPage === item.id ? "text-primary" : "text-slate-600"
                )}
              >
                {item.label}
                {currentPage === item.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 border border-slate-200">
              <Search className="text-slate-400 size-4" />
              <input 
                type="text" 
                placeholder="ID do Container..." 
                className="bg-transparent border-none focus:ring-0 text-sm w-32 lg:w-48"
              />
            </div>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative">
              <Bell className="size-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white" />
            </button>

            {currentUser ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="hidden lg:block text-right">
                  <p className="text-xs font-bold text-navy">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-500">{currentUser.role}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs hover:bg-primary/20 transition-all"
                  title="Sair"
                >
                  {currentUser.initials}
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => onPageChange('login')}
                  className="hidden sm:flex px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-100 rounded-lg transition-all"
                >
                  Login
                </button>
                <button 
                  onClick={() => onPageChange('login', 'register')}
                  className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-primary/20 transition-all"
                >
                  Criar Conta
                </button>
              </>
            )}
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id as Page);
                setIsMenuOpen(false);
              }}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                currentPage === item.id ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
