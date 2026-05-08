import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock, ArrowRight, LayoutDashboard, MessageSquare } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { useProjects } from '../components/ProjectProvider';
import { cn } from '../lib/utils';

export default function ProjectTimeline() {
  const { user } = useAuth();
  const { projects } = useProjects();
  const project = projects.find(p => p.clientEmail === user?.email);

  if (!project) return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-300">
         <LayoutDashboard size={32} />
      </div>
      <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Nenhum projeto vinculado à sua conta.</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center mb-6">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Evolução do Projeto</h3>
          <p className="text-xs font-medium text-slate-400">Projeto: {project.name}</p>
        </div>
        <div className="hidden md:flex gap-4 items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Progresso Técnico</span>
            <div className="w-48 bg-slate-200 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${project.progress}%` }}
                 className="bg-amber-400 h-full" 
               />
            </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 overflow-x-auto no-scrollbar">
            <div className="flex justify-between min-w-[600px] relative">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-100 -z-0"></div>
              
              {project.phases.map((phase, idx) => (
                <div key={phase.id} className={cn(
                  "flex flex-col items-center relative z-10 px-4 transition-opacity duration-500",
                  phase.status === 'pending' ? "opacity-40" : "opacity-100"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 shadow-sm",
                    phase.status === 'completed' ? "bg-slate-900 text-white shadow-lg shadow-slate-200" :
                    phase.status === 'in-progress' ? "bg-amber-400 text-slate-900 ring-4 ring-amber-50" :
                    "bg-white border-2 border-slate-200 text-slate-400"
                  )}>
                    {phase.status === 'completed' ? <CheckCircle2 size={16} /> : `0${idx + 1}`}
                  </div>
                  <span className="text-[11px] font-bold mt-3 uppercase tracking-tighter text-center max-w-[120px]">{phase.title}</span>
                  <span className={cn(
                    "text-[10px] font-medium mt-1 uppercase",
                    phase.status === 'completed' ? "text-green-600" :
                    phase.status === 'in-progress' ? "text-amber-600" : "text-slate-400"
                  )}>
                    {phase.status === 'completed' ? 'CONCLUÍDO' : phase.status === 'in-progress' ? 'EM DESENVOLVIMENTO' : 'PENDENTE'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
             {project.phases.filter(p => p.status !== 'pending').map((phase, idx) => (
               <motion.div 
                 key={phase.id}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 border-l-4 border-l-slate-900"
               >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-tight">{phase.title}</h4>
                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">{phase.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {phase.description}
                  </p>
               </motion.div>
             ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
             <h3 className="font-bold text-amber-400 text-[10px] uppercase tracking-widest mb-4">Suporte ao Cliente</h3>
             <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                    <MessageSquare size={16} className="text-slate-400 text-green-400 fill-current" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">Dúvidas sobre a obra?</p>
                    <p className="text-xs font-semibold text-white tracking-tight">Fale com seu arquiteto responsável agora.</p>
                  </div>
                </div>
             </div>
             <button className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-colors">
               Iniciar Chat
             </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
