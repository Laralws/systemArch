import React from 'react';
import { motion } from 'motion/react';
import { useProjects } from '../components/ProjectProvider';
import { 
  Plus, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  ChevronRight,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function AdminDashboard() {
  const { projects, addProject } = useProjects();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const activeProjectsCount = projects.filter(p => p.status === 'active').length;
  const pendingPaymentsCount = projects.reduce((acc, p) => 
    acc + p.payments.filter(pay => pay.status === 'pending').length, 0
  );

  const handleCreateProject = () => {
    const id = `p${Date.now()}`;
    const newProject: any = {
      id,
      name: 'Novo Projeto Residencial',
      clientName: 'Novo Cliente',
      clientEmail: `cliente${Date.now()}@exemplo.com`,
      progress: 0,
      status: 'active',
      phases: [
        { id: '1', title: 'Contrato', description: 'Assinatura e início.', status: 'completed', date: 'Hoje' },
        { id: '2', title: 'Estudo Preliminar', description: 'Levantamento de dados.', status: 'pending', date: 'Agendado' },
      ],
      attachments: [],
      payments: [
        { id: 'pay1', title: 'Entrada', amount: 'R$ 0,00', dueDate: 'Hoje', status: 'pending' },
      ]
    };
    addProject(newProject);
    alert('Projeto criado com sucesso!');
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Painel Administrativo</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gestão global de projetos e clientes</p>
        </div>
        <button 
          onClick={handleCreateProject}
          className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-slate-900 transition-all shadow-lg shadow-slate-200"
        >
          <Plus size={16} />
          Novo Projeto
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Projetos Ativos</p>
            <p className="text-2xl font-bold text-slate-900">{activeProjectsCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100">
            <Users size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total de Clientes</p>
            <p className="text-2xl font-bold text-slate-900">{projects.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pendências Financeiras</p>
            <p className="text-2xl font-bold text-amber-600">{pendingPaymentsCount}</p>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-stone-50/50">
          <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Lista de Projetos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Projeto / Cliente</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Progresso</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Status Financeiro</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => {
                const hasPending = project.payments.some(pay => pay.status === 'pending');
                return (
                  <tr key={project.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center font-bold text-slate-400 text-xs border border-slate-200">
                          {project.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{project.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{project.clientName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-600">{project.progress}%</span>
                        <div className="w-24 bg-slate-100 h-1 rounded-full overflow-hidden">
                           <div 
                             className="bg-slate-900 h-full transition-all duration-1000" 
                             style={{ width: `${project.progress}%` }} 
                           />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn(
                        "text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                        hasPending ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                      )}>
                        {hasPending ? 'Pendência' : 'Em dia'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        to={`/admin/projects/${project.id}`}
                        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
                      >
                        Gerenciar
                        <ChevronRight size={14} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
