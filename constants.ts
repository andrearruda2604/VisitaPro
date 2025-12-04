import { Visit, VisitStatus, Client, User } from './types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'João Silva',
    company: 'Silva Construções',
    phone: '(11) 98765-4321',
    email: 'joao@silvaconstrucoes.com.br',
    address: 'Rua das Flores, 123, São Paulo'
  },
  {
    id: 'c2',
    name: 'Maria Oliveira',
    company: 'Oliveira Arquitetura',
    phone: '(11) 91234-5678',
    email: 'maria@oliveiraarq.com',
    address: 'Av. Paulista, 1000, São Paulo'
  },
  {
    id: 'c3',
    name: 'Carlos Santos',
    company: 'Santos Engenharia',
    phone: '(21) 99887-7665',
    email: 'carlos@santoseng.com',
    address: 'Rua do Porto, 50, Rio de Janeiro'
  }
];

// Mock Team Members for Assignment
export const MOCK_TEAM = [
  { id: 'u2', name: 'Ana Pereira', role: 'Vendedor Externo' },
  { id: 'u3', name: 'Lucas Costa', role: 'Vendedor Externo' },
  { id: 'u4', name: 'Mariana Lima', role: 'Técnico de Campo' }
];

export const MOCK_VISITS: Visit[] = [
  {
    id: 'v1',
    clientId: 'c1',
    clientName: 'Cliente A',
    date: 'Hoje',
    time: '14:30',
    status: VisitStatus.COMPLETED,
    purpose: 'Acompanhamento de Obra e Entrega de Materiais',
    notes: 'Tudo correu bem. Próxima visita em duas semanas para nova medição.',
    lat: -23.55052,
    lng: -46.633308,
    photos: [
      'https://picsum.photos/200/200?random=1',
      'https://picsum.photos/200/200?random=2',
      'https://picsum.photos/200/200?random=3',
      'https://picsum.photos/200/200?random=4'
    ],
    assignedUserId: 'u2',
    assignedUserName: 'Ana Pereira'
  },
  {
    id: 'v2',
    clientId: 'c2',
    clientName: 'Cliente B',
    date: 'Ontem',
    time: '11:00',
    status: VisitStatus.PENDING,
    lat: -23.559,
    lng: -46.640,
    assignedUserId: 'u3',
    assignedUserName: 'Lucas Costa'
  },
  {
    id: 'v3',
    clientId: 'c3',
    clientName: 'Cliente C',
    date: 'Segunda-feira',
    time: '09:15',
    status: VisitStatus.COMPLETED,
    lat: -23.560,
    lng: -46.650,
    assignedUserId: 'u2',
    assignedUserName: 'Ana Pereira'
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Roberto Almeida',
  email: 'roberto.almeida@construrelat.com',
  role: 'Gerente Regional', // Changed to Manager role to demonstrate feature
  hierarchy: 'Gerência Regional Sul',
  photoUrl: 'https://i.pravatar.cc/150?u=roberto'
};

export const ROLES_LIST = [
  'Administrador',
  'Diretor',
  'Gerente Regional',
  'Gerente de Projetos',
  'Engenheiro Civil Sênior',
  'Vendedor Externo',
  'Técnico de Campo',
  'Estagiário'
];

export const HIERARCHY_LIST = [
  'Diretoria Executiva',
  'Gerência Geral',
  'Gerência Regional Sul',
  'Gerência Regional Norte',
  'Supervisão de Campo',
  'Equipe Técnica'
];

export const MAP_PLACEHOLDER_IMG = "https://picsum.photos/800/600?grayscale&blur=2"; 
