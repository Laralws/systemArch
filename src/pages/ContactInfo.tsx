import React from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  Instagram, 
  Globe,
  MapPin,
  Clock
} from 'lucide-react';

export default function ContactInfo() {
  const contacts = [
    { label: 'WhatsApp', value: '+55 (11) 99999-9999', icon: MessageSquare, color: 'text-green-600', action: 'Chamar Agora' },
    { label: 'E-mail', value: 'contato@archiview.com', icon: Mail, color: 'text-amber-500', action: 'Enviar E-mail' },
    { label: 'Telefone', value: '+55 (11) 3333-3333', icon: Phone, color: 'text-slate-900', action: 'Ligar Agora' },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-1 pb-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Canais de Contato</h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Suporte técnico e comercial especializado</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {contacts.map((contact, idx) => (
            <motion.div 
              key={contact.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-6">
                 <div className={`w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center ${contact.color}`}>
                    <contact.icon size={24} strokeWidth={1.5} />
                 </div>
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-0.5">{contact.label}</h4>
                    <p className="text-sm font-bold text-slate-800">{contact.value}</p>
                 </div>
              </div>
              <button className="bg-slate-900 text-white px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-slate-900 transition-all active:scale-95">
                 {contact.action}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="bg-slate-900 text-white p-10 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-xl shadow-slate-200 group">
           <div className="relative z-10 space-y-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold uppercase tracking-tight">Sede Administrativa</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Central de arquitetura e design</p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                   <MapPin className="text-amber-400 mt-1" size={20} />
                   <div className="text-xs font-bold uppercase tracking-tight text-slate-200">
                      <p>Av. Paulista, 1000 - Cj 121</p>
                      <p>Bela Vista, São Paulo - SP</p>
                   </div>
                </div>

                <div className="flex gap-4 items-start">
                   <Clock className="text-amber-400 mt-1" size={20} />
                   <div className="text-xs font-bold uppercase tracking-tight text-slate-200">
                      <p>Segunda à Sexta</p>
                      <p>09:00 às 18:00</p>
                   </div>
                </div>
              </div>

              <div className="flex gap-6 pt-4">
                 <Instagram size={20} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
                 <Globe size={20} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
              </div>
           </div>

           <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:scale-105 transition-transform duration-1000">
              <MapPin size={200} />
           </div>
        </div>
      </div>
    </div>
  );
}
