import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Image as ImageIcon, 
  Layers, 
  Box, 
  Download,
  Search,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { useProjects } from '../components/ProjectProvider';
import { cn } from '../lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'plans', label: 'Plantas' },
  { id: '3d', label: 'Imagens 3D' },
  { id: 'tech', label: 'Técnicos' },
  { id: 'materials', label: 'Materiais' },
  { id: 'editable', label: 'Editáveis' },
];

const FILES = [
  {
    id: '1',
    name: 'Planta Baixa - Térreo.pdf',
    category: 'plans',
    type: 'PDF',
    size: '4.2 MB',
    date: '12 Jan, 2026',
    icon: Layers
  },
  {
    id: '2',
    name: 'Perspectiva Fachada Norte.jpg',
    category: '3d',
    type: 'JPG',
    size: '12.8 MB',
    date: '05 Jan, 2026',
    icon: ImageIcon
  },
  {
    id: '3',
    name: 'Detalhamento Luminotécnico.pdf',
    category: 'tech',
    type: 'PDF',
    size: '2.1 MB',
    date: '15 Jan, 2026',
    icon: FileText
  },
  {
    id: '4',
    name: 'Lista de Fornecedores e Materiais.xlsx',
    category: 'materials',
    type: 'XLSX',
    size: '0.8 MB',
    date: '18 Jan, 2026',
    icon: FileText
  },
  {
    id: '5',
    name: 'Modelo 3D - Arquivo Base.skp',
    category: 'editable',
    type: 'SKP',
    size: '85.4 MB',
    date: '10 Jan, 2026',
    icon: Box
  }
];

export default function ProjectFiles() {
  const { user } = useAuth();
  const { projects } = useProjects();
  const project = projects.find(p => p.clientEmail === user?.email);
  const [activeCategory, setActiveCategory] = React.useState('all');

  if (!project) return <div>Nenhum projeto encontrado.</div>;

  const filteredFiles = activeCategory === 'all' 
    ? project.attachments 
    : project.attachments.filter(f => f.category === activeCategory);

  const getIcon = (type: string) => {
    if (type === 'PDF') return FileText;
    if (type === 'JPG' || type === 'PNG') return ImageIcon;
    return Box;
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Repositório de Arquivos</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Documentação centralizada do projeto</p>
        </div>
        
        <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 overflow-x-auto no-scrollbar max-w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                activeCategory === cat.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {filteredFiles.map((file, idx) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group border border-slate-100 rounded-xl p-4 hover:border-amber-400 transition-all cursor-pointer bg-white flex gap-4 items-center shadow-sm"
          >
            <div className="w-14 h-14 bg-stone-50 border border-slate-100 rounded-lg flex items-center justify-center shrink-0 shadow-inner">
               {React.createElement(getIcon(file.type), { size: 22, strokeWidth: 1.5, className: "text-slate-400 group-hover:text-amber-500 transition-colors" })}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold text-slate-800 truncate pr-4">{file.name}</h3>
                <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 rounded uppercase text-slate-500 border border-slate-200">{file.type}</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span>{file.size}</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full" />
                <span>{file.date}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                title="Download"
                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition-all active:scale-95 shadow-sm"
              >
                <Download size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
