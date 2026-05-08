import { Project } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Residência Arandina',
    clientName: 'Ricardo Almeida',
    clientEmail: 'cliente@gmail.com',
    progress: 42,
    status: 'active',
    phases: [
      { id: '1', title: 'Estudo Preliminar', description: 'Levantamento de necessidades e primeiros esboços.', status: 'completed', date: '10 Jan, 2026' },
      { id: '2', title: 'Anteprojeto', description: 'Definição da planta baixa e volumetria 3D.', status: 'in-progress', date: 'Atualmente' },
      { id: '3', title: 'Projeto Executivo', description: 'Detalhamento técnico para obra.', status: 'pending', date: 'Previsto: Mar 2026' },
    ],
    attachments: [
      { id: 'f1', name: 'Planta Baixa - Térreo.pdf', type: 'PDF', size: '4.2 MB', date: '12 Jan, 2026', category: 'plans' }
    ],
    payments: [
      { id: 'pay1', title: 'Assinatura do Contrato', amount: 'R$ 5.000,00', dueDate: '10 Jan, 2026', status: 'paid', paidAt: '08 Jan, 2026' },
      { id: 'pay2', title: 'Entrega Anteprojeto', amount: 'R$ 7.500,00', dueDate: '15 Fev, 2026', status: 'pending' },
    ]
  },
  {
    id: 'p2',
    name: 'Loja Conceito - Jardins',
    clientName: 'Mariana Silva',
    clientEmail: 'mariana@exemplo.com',
    progress: 15,
    status: 'active',
    phases: [
      { id: '1', title: 'Briefing', description: 'Alinhamento de marca e conceito visual.', status: 'completed', date: '05 Fev, 2026' },
      { id: '2', title: 'Estudo Preliminar', description: 'Esboços da fachada e layout.', status: 'in-progress', date: 'Iniciado' },
    ],
    attachments: [],
    payments: [
      { id: 'p2-1', title: 'Entrada Projeto', amount: 'R$ 12.000,00', dueDate: '01 Fev, 2026', status: 'pending' },
    ]
  }
];
