export interface User {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'client';
}

export interface ProjectPhase {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  date: string;
}

export interface ProjectAttachment {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  category: string;
}

export interface ProjectPayment {
  id: string;
  title: string;
  amount: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'later';
  paidAt?: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'inflow' | 'outflow';
  category: string;
  date: string;
  paymentMethod: string;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  clientEmail: string;
  progress: number;
  status: 'active' | 'suspended' | 'completed';
  phases: ProjectPhase[];
  attachments: ProjectAttachment[];
  payments: ProjectPayment[];
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}
