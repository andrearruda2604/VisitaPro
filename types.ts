export enum VisitStatus {
  PENDING = 'Pendente',
  COMPLETED = 'Concluído',
  CANCELED = 'Cancelada',
  OPEN = 'Em Aberto'
}

export interface Client {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
}

export interface CustomField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'list';
  required: boolean;
}

export interface Visit {
  id: string;
  clientId: string;
  clientName: string; // Denormalized for easier display
  date: string;
  time: string;
  status: VisitStatus;
  purpose?: string;
  notes?: string;
  lat?: number;
  lng?: number;
  photos?: string[];
  assignedUserId?: string; // New field for delegation
  assignedUserName?: string; // New field for display
}

export type Screen = 'LOGIN' | 'DASHBOARD' | 'NEW_VISIT' | 'VISIT_DETAILS' | 'SETTINGS' | 'APPROVAL';

export interface User {
  id?: string;
  email: string;
  name: string;
  role: string;
  hierarchy: string; // E.g., 'Gerência Regional', 'Supervisão'
  photoUrl?: string;
  status?: 'pendente' | 'aprovado' | 'rejeitado';
}