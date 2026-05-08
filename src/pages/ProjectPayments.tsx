import React from 'react';
import { motion } from 'motion/react';
import { 
  CreditCard, 
  QrCode, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Receipt,
  FileText
} from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { useProjects } from '../components/ProjectProvider';
import { cn } from '../lib/utils';

export default function ProjectPayments() {
  const { user } = useAuth();
  const { projects } = useProjects();
  const project = projects.find(p => p.clientEmail === user?.email);

  if (!project) return <div>Nenhum projeto encontrado.</div>;

  return (
    <div className="space-y-8">
      <header className="space-y-1 pb-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Finanças do Projeto</h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acompanhe seu cronograma de desembolso</p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-stone-50/50">
              <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Cronograma de Parcelas</h3>
              <Receipt size={18} className="text-slate-300" />
            </div>
            
            <div className="divide-y divide-slate-100">
              {project.payments.map((item) => (
                <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border",
                      item.status === 'paid' ? "bg-green-50 text-green-600 border-green-100" :
                      item.status === 'pending' ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-slate-50 text-slate-300 border-slate-100"
                    )}>
                      {item.status === 'paid' ? <CheckCircle2 size={18} /> : 
                       item.status === 'pending' ? <AlertCircle size={18} /> : <CreditCard size={18} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm tracking-tight">{item.title}</h4>
                      <p className="text-[9px] uppercase font-bold text-slate-400 mt-0.5 tracking-wider">Vencimento: {item.dueDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end gap-1">
                    <div className="text-lg font-bold text-slate-900 tracking-tight">{item.amount}</div>
                    <div className={cn(
                      "text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                      item.status === 'paid' ? "bg-green-100 text-green-700" :
                      item.status === 'pending' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"
                    )}>
                      {item.status === 'paid' ? `PAGO EM ${item.paidAt?.toUpperCase()}` : 
                       item.status === 'pending' ? 'AGUARDANDO PAGAMENTO' : 'AGENDADO'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 text-[10px] uppercase tracking-widest mb-4">Pagamento via PIX</h3>
            <div className="space-y-6">
              <div className="aspect-square bg-slate-50 rounded-xl p-6 flex flex-col items-center justify-center gap-4 border border-dashed border-slate-200">
                 <div className="w-full aspect-square bg-white rounded-lg p-4 shadow-inner flex items-center justify-center">
                    <QrCode size={120} className="text-slate-300" />
                 </div>
                 <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider text-center">Acesse o app do seu banco e escaneie o código</p>
              </div>

              <div className="space-y-2">
                 <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-3 rounded-xl text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-sm">
                   <Copy size={14} className="text-amber-400" />
                   Copiar Chave PIX
                 </button>
                 <button className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-600 font-bold py-3 rounded-xl text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-colors">
                   <Download size={14} />
                   Baixar Boleto
                 </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-2xl flex items-center gap-4 shadow-lg shadow-slate-200 overflow-hidden relative">
             <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                <FileText size={20} className="text-amber-400" />
             </div>
             <div className="relative z-10">
                <h5 className="font-bold text-xs uppercase tracking-tight">Contrato Digital</h5>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Versão 1.4 Assinada</p>
             </div>
             <div className="absolute right-0 bottom-0 p-2 opacity-5 translate-x-4 translate-y-4">
                <FileText size={80} />
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
