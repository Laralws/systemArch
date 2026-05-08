import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../components/ProjectProvider';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Save, 
  ArrowLeft,
  ChevronRight,
  Plus,
  Trash2,
  FileText,
  DollarSign
} from 'lucide-react';
import { ProjectPhase, ProjectAttachment, ProjectPayment } from '../types';
import { cn } from '../lib/utils';

export default function AdminProjectManager() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProject, updateProject } = useProjects();
  const project = getProject(projectId!);

  const [phases, setPhases] = useState<ProjectPhase[]>(project?.phases || []);
  const [attachments, setAttachments] = useState<ProjectAttachment[]>(project?.attachments || []);
  const [payments, setPayments] = useState<ProjectPayment[]>(project?.payments || []);

  if (!project) return <div>Projeto não encontrado</div>;

  const handleStatusChange = (index: number, status: ProjectPhase['status']) => {
    const newPhases = [...phases];
    newPhases[index].status = status;
    setPhases(newPhases);
  };

  const handleSave = () => {
    const completedPhases = phases.filter(p => p.status === 'completed').length;
    const progress = Math.round((completedPhases / phases.length) * 100) || 0;

    updateProject({
      ...project,
      phases,
      attachments,
      payments,
      progress
    });
    
    alert('Alterações salvas com sucesso!');
  };

  const addFile = (category: string = 'plans') => {
    const names: Record<string, string> = {
      'plans': 'Planta Baixa - Nivel 0.pdf',
      '3d': 'Modelo 3D - Render Final.jpg',
      'contracts': 'Contrato de Prestação de Serviço.pdf',
      'permits': 'Alvará de Construção.pdf'
    };

    const newFile: ProjectAttachment = {
      id: `f${Date.now()}`,
      name: names[category] || 'Novo Arquivo.pdf',
      type: category === '3d' ? 'JPG' : 'PDF',
      size: '2.4 MB',
      date: new Date().toLocaleDateString('pt-BR'),
      category
    };
    setAttachments([...attachments, newFile]);
  };

  return (
    <div className="space-y-8 pb-20">
      <header className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin')}
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">{project.name}</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Cliente: {project.clientName} ({project.clientEmail})</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-slate-900 transition-all shadow-lg"
        >
          <Save size={16} />
          Salvar Alterações
        </button>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Timeline Management */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-stone-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Timeline do Projeto</h3>
              <button 
                onClick={() => setPhases([...phases, { id: `ph${Date.now()}`, title: 'Nova Fase', description: 'Descreva a fase...', status: 'pending', date: 'Agendado' }])}
                className="text-[9px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1"
              >
                <Plus size={12} />
                Adicionar Fase
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              {phases.map((phase, idx) => (
                <div key={phase.id} className="relative pl-10">
                  {idx < phases.length - 1 && (
                    <div className="absolute left-[15px] top-8 bottom-0 w-px bg-slate-100" />
                  )}
                  
                  <div className={cn(
                    "absolute left-0 top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                    phase.status === 'completed' ? "bg-slate-900 border-slate-900 text-white" :
                    phase.status === 'in-progress' ? "border-amber-400 bg-amber-50 text-amber-600" :
                    "border-slate-200 bg-white text-slate-300"
                  )}>
                    <span className="text-[10px] font-bold">{idx + 1}</span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <input 
                          value={phase.title}
                          onChange={(e) => {
                            const newPhases = [...phases];
                            newPhases[idx].title = e.target.value;
                            setPhases(newPhases);
                          }}
                          className="text-sm font-bold text-slate-800 bg-transparent border-none focus:ring-0 w-full p-0 mb-1"
                        />
                        <input 
                          value={phase.description}
                          onChange={(e) => {
                            const newPhases = [...phases];
                            newPhases[idx].description = e.target.value;
                            setPhases(newPhases);
                          }}
                          className="text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-transparent border-none focus:ring-0 w-full p-0"
                        />
                      </div>
                      
                      <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-100">
                        {(['pending', 'in-progress', 'completed'] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => handleStatusChange(idx, s)}
                            className={cn(
                              "text-[8px] font-bold uppercase tracking-tighter px-3 py-1.5 rounded-md transition-all",
                              phase.status === s 
                                ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" 
                                : "text-slate-400 hover:text-slate-600"
                            )}
                          >
                            {s === 'pending' ? 'Pendente' : s === 'in-progress' ? 'Em Obra' : 'Pronto'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* File Management */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-stone-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Arquivos do Projeto (Planta 3D, PDF, etc)</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => addFile('3d')}
                  className="bg-amber-100 text-amber-700 text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-amber-200 hover:bg-amber-200"
                >
                  + Add 3D
                </button>
                <button 
                  onClick={() => addFile('plans')}
                  className="bg-slate-100 text-slate-700 text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-200"
                >
                  + Add Planta
                </button>
              </div>
            </div>
            
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {attachments.map((file, fidx) => (
                <div key={file.id} className="flex flex-col p-3 bg-slate-50 rounded-xl border border-slate-100 group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-slate-400 border border-slate-200 shrink-0">
                      <FileText size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <input 
                        value={file.name}
                        onChange={(e) => {
                          const next = [...attachments];
                          next[fidx].name = e.target.value;
                          setAttachments(next);
                        }}
                        className="text-xs font-bold text-slate-800 bg-transparent border-none p-0 focus:ring-0 w-full"
                      />
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{file.type} • {file.size}</p>
                    </div>
                    <button 
                      onClick={() => setAttachments(attachments.filter(f => f.id !== file.id))}
                      className="p-2 text-slate-300 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <select 
                    value={file.category}
                    onChange={(e) => {
                      const next = [...attachments];
                      next[fidx].category = e.target.value;
                      setAttachments(next);
                    }}
                    className="text-[9px] font-bold p-1 bg-white border border-slate-200 rounded-lg outline-none uppercase tracking-widest"
                  >
                    <option value="plans">Planta Baixa</option>
                    <option value="3d">Modelo 3D</option>
                    <option value="contracts">Contrato</option>
                    <option value="permits">Alvará</option>
                  </select>
                </div>
              ))}
            </div>
          </section>

          {/* Financial Management */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-stone-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Status Financeiro</h3>
              <button 
                onClick={() => setPayments([...payments, { id: `pay${Date.now()}`, title: 'Nova Parcela', amount: 'R$ 0,00', dueDate: 'Agendado', status: 'pending' }])}
                className="text-[9px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1"
              >
                <Plus size={12} />
                Nova Parcela
              </button>
            </div>
            
            <div className="divide-y divide-slate-100">
              {payments.map((payment, idx) => (
                <div key={payment.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      payment.status === 'paid' ? "bg-green-100 text-green-600" : "bg-amber-100 text-amber-600"
                    )}>
                      <DollarSign size={16} />
                    </div>
                    <div>
                      <input 
                        value={payment.title}
                        onChange={(e) => {
                          const next = [...payments];
                          next[idx].title = e.target.value;
                          setPayments(next);
                        }}
                        className="text-xs font-bold text-slate-800 bg-transparent border-none p-0 focus:ring-0"
                      />
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Valor: {payment.amount} • Vencimento: {payment.dueDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select 
                      value={payment.status}
                      onChange={(e) => {
                        const next = [...payments];
                        next[idx].status = e.target.value as any;
                        setPayments(next);
                      }}
                      className="text-[10px] font-bold p-1 pr-8 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-amber-400"
                    >
                      <option value="pending">Pendente</option>
                      <option value="paid">Pago</option>
                      <option value="later">Agendado</option>
                    </select>
                    <button 
                      onClick={() => setPayments(payments.filter(p => p.id !== payment.id))}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800">
            <h3 className="font-bold text-amber-400 text-[10px] uppercase tracking-widest mb-4">Informações do Cliente</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Nome Completo</p>
                <p className="text-xs font-bold">{project.clientName}</p>
              </div>
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">E-mail de Acesso</p>
                <p className="text-xs font-bold">{project.clientEmail}</p>
              </div>
            </div>
            <button className="w-full mt-6 bg-amber-400 text-slate-900 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:opacity-90 transition-all">
              Enviar Comunicado
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 text-[10px] uppercase tracking-widest mb-4">Arquivos Enviados</h3>
            <div className="space-y-3">
               <div className="flex items-center justify-between text-[10px] font-bold">
                 <span className="text-slate-400">Total de Arquivos</span>
                 <span className="text-slate-800">{attachments.length}</span>
               </div>
               <div className="flex items-center justify-between text-[10px] font-bold">
                 <span className="text-slate-400">Total Financeiro</span>
                 <span className="text-slate-800">R$ 12.500,00</span>
               </div>
            </div>
          </div>
          
          <button className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100">
            <Trash2 size={14} />
            Encerrar Projeto
          </button>
        </aside>
      </div>
    </div>
  );
}
