import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  DollarSign, 
  Plus, 
  CreditCard,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Transaction } from '../types';

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', description: 'Parcela - Residência Arandina', amount: 7500, type: 'inflow', category: 'Projeto', date: '01 Mai, 2026', paymentMethod: 'PIX' },
  { id: 't2', description: 'Assinatura Software 3D', amount: 450, type: 'outflow', category: 'Software', date: '02 Mai, 2026', paymentMethod: 'Cartão de Crédito' },
  { id: 't3', description: 'Pagamento Maquetista Externo', amount: 1200, type: 'outflow', category: 'Serviços Terceiros', date: '05 Mai, 2026', paymentMethod: 'Transferência' },
  { id: 't4', description: 'Entrada - Loja Conceito', amount: 12000, type: 'inflow', category: 'Projeto', date: '08 Mai, 2026', paymentMethod: 'PIX' },
];

export default function AdminFinance() {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  const totalInflow = transactions.filter(t => t.type === 'inflow').reduce((acc, t) => acc + t.amount, 0);
  const totalOutflow = transactions.filter(t => t.type === 'outflow').reduce((acc, t) => acc + t.amount, 0);
  const balance = totalInflow - totalOutflow;

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Gestão Financeira</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fluxo de caixa, entradas e saídas</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-slate-300 transition-all">
            <Download size={16} />
            Exportar
          </button>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-slate-900 transition-all shadow-lg shadow-slate-200">
            <Plus size={16} />
            Nova Transação
          </button>
        </div>
      </header>

      {/* Financial Summary */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <ArrowUpCircle size={24} />
            </div>
            <span className="text-[9px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase tracking-widest">Entradas</span>
          </div>
          <p className="text-xl font-bold text-slate-900">R$ {totalInflow.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Este mês</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <ArrowDownCircle size={24} />
            </div>
            <span className="text-[9px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded uppercase tracking-widest">Saídas</span>
          </div>
          <p className="text-xl font-bold text-slate-900">R$ {totalOutflow.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Este mês</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Plus size={20} />
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Métodos</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[9px] font-bold">
              <span className="text-slate-400 uppercase">PIX</span>
              <span className="text-slate-800">80%</span>
            </div>
            <div className="flex justify-between text-[9px] font-bold">
              <span className="text-slate-400 uppercase">Cartão</span>
              <span className="text-slate-800">15%</span>
            </div>
            <div className="flex justify-between text-[9px] font-bold">
              <span className="text-slate-400 uppercase">Boleto</span>
              <span className="text-slate-800">5%</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl shadow-lg border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <span className="text-[9px] font-bold text-amber-400 bg-slate-800 px-2 py-0.5 rounded uppercase tracking-widest">Saldo</span>
          </div>
          <p className="text-xl font-bold text-white">R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Líquido estimado</p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-stone-50/50">
          <h3 className="font-bold text-slate-700 text-xs uppercase tracking-tight">Histórico de Transações</h3>
          <div className="flex gap-2">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Buscar..." 
                  className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] uppercase font-bold tracking-widest outline-none focus:ring-1 focus:ring-amber-400 w-48"
                />
             </div>
             <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                <Filter size={16} />
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Data</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Descrição / Categoria</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Forma de Pagamento</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{t.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-xs font-bold text-slate-800">{t.description}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{t.category}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <CreditCard size={12} className="text-slate-400" />
                       <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{t.paymentMethod}</span>
                    </div>
                  </td>
                  <td className={cn(
                    "px-6 py-4 text-right font-bold text-xs",
                    t.type === 'inflow' ? "text-green-600" : "text-red-500"
                  )}>
                    {t.type === 'inflow' ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
