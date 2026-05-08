import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Map, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  LogOut,
  ChevronRight,
  Users
} from 'lucide-react';
import { useAuth } from './AuthProvider';
import { cn } from '../lib/utils';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const clientNavItems = [
    { label: 'Timeline', path: '/timeline', icon: LayoutDashboard },
    { label: 'Documentos', path: '/files', icon: FileText },
    { label: 'Pagamentos', path: '/payments', icon: CreditCard },
    { label: 'Contato', path: '/contact', icon: MessageSquare },
  ];

  const adminNavItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Projetos', path: '/admin', icon: Users },
    { label: 'Financeiro', path: '/admin/finance', icon: CreditCard },
  ];

  const navItems = user?.role === 'admin' ? adminNavItems : clientNavItems;

  return (
    <div className="min-h-screen bg-brand-paper flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-white flex-col shrink-0 fixed h-full z-20">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold tracking-tight uppercase">ARCHI<span className="text-amber-400">VIEW</span></h1>
          <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-widest">Portal do Cliente</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "group flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all duration-300",
                isActive 
                  ? "bg-amber-400 text-slate-900 shadow-lg shadow-amber-400/10" 
                  : "text-slate-300 hover:bg-slate-800"
              )}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-sm tracking-tight">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4">
          {user?.role !== 'admin' && (
            <div className="bg-slate-800 p-4 rounded-xl">
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-2">Projeto Ativo</p>
              <p className="text-sm font-medium text-white">Residência Arandina</p>
              <div className="mt-3 w-full bg-slate-700 h-1 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full w-2/3"></div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2">65% Concluído</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-800 flex items-center justify-between">
          <button 
            onClick={handleLogout}
            className="text-[10px] text-slate-500 hover:text-white uppercase font-bold tracking-widest transition-colors flex items-center gap-2"
          >
            <LogOut size={12} />
            Sair da Conta
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 pb-24 lg:pb-0 min-h-screen">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="lg:hidden text-lg font-bold tracking-tight uppercase">ARCHI<span className="text-amber-500">VIEW</span></div>
            <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-4">
              <h2 className="text-[10px] lg:text-sm font-bold text-slate-800 uppercase tracking-tight">
                {user?.role === 'admin' ? 'Administrador' : 'Cliente'}: {user?.displayName || 'Convidado'}
              </h2>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[8px] lg:text-[10px] font-bold uppercase rounded w-fit">Acompanhamento Live</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <button className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors">
               <MessageSquare size={14} className="text-green-400 fill-current" />
               Especialista
             </button>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 px-4 py-3 flex justify-around items-center z-50">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 p-2 transition-all",
              isActive ? "text-slate-900 scale-110" : "text-slate-400"
            )}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
