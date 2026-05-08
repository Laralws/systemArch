import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthProvider';
import { motion } from 'motion/react';
import { LogIn, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError('Credenciais inválidas. Use os usuários de teste.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-brand-paper font-sans">
      <div className="hidden lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern Architecture"
          className="absolute inset-0 object-cover w-full h-full scale-105"
        />
        <div className="absolute bottom-12 left-12 z-20 text-white max-w-md">
          <h1 className="text-6xl font-bold mb-4 leading-tight uppercase tracking-tighter italic">Archiview</h1>
          <p className="text-lg font-bold opacity-90 tracking-widest uppercase">
            Acompanhe cada traço, cada detalhe e cada fase do seu projeto.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-8 lg:p-24 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-10"
        >
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-black italic mb-2 uppercase tracking-tighter">Archiview</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Portal do Cliente</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-bold uppercase tracking-tight text-slate-900">
              Bem-vindo de volta
            </h2>
            <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl space-y-2">
              <p className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">Usuários de Teste:</p>
              <div className="text-[9px] font-mono text-amber-900 space-y-1">
                <p>Admin: admin@archiview.com / admin123</p>
                <p>Cliente: cliente@gmail.com / cliente123</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">E-mail Corporativo</label>
              <input 
                type="email" 
                required
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 transition-all focus:border-amber-400 outline-none text-sm font-bold placeholder:text-slate-300 shadow-sm"
                placeholder="exemplo@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Senha de Acesso</label>
              <input 
                type="password" 
                required
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 transition-all focus:border-amber-400 outline-none text-sm font-bold placeholder:text-slate-300 shadow-sm"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{error}</p>}

            <button 
              type="submit"
              disabled={loading}
              className="w-full group flex items-center justify-between bg-slate-900 text-white px-8 py-4 rounded-xl overflow-hidden relative transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              <span className="relative z-10 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                {loading ? 'Acessando...' : 'Entrar na Plataforma'}
              </span>
              <div className="bg-amber-400 absolute inset-y-0 right-0 w-0 group-hover:w-full transition-all duration-500 ease-out" />
              <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform text-amber-400 group-hover:text-slate-900" size={18} />
            </button>
          </form>

          <div className="pt-12 border-t border-brand-black/10 flex flex-col gap-4 text-sm opacity-60">
            <p>Esqueceu sua senha? Entre em contato com seu arquiteto.</p>
            <p>© 2026 Archiview. Todos os direitos reservados.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
