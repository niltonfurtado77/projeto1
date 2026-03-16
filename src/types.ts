export type Page = 'home' | 'dashboard' | 'tracking' | 'analytics' | 'admin' | 'login';

export interface Shipment {
  id: string;
  vessel: string;
  commodity: string;
  origin: string;
  destination: string;
  status: 'MAR ADENTRO' | 'AGUARDANDO DOCA' | 'CONCLUÍDO' | 'PENDENTE';
  eta: string;
  performance?: number;
  delay?: string;
  created_at?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Operator' | 'Viewer';
  status: 'Active' | 'Inactive';
  initials: string;
  created_at?: string;
}
