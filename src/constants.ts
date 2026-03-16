import { Shipment, User } from './types';

export const RECENT_SHIPMENTS: Shipment[] = [
  {
    id: 'ML-77821-X',
    vessel: 'Blue Horizon',
    commodity: 'Eletrônicos Premium',
    origin: 'Shanghai, CN',
    destination: 'Santos, BR',
    status: 'MAR ADENTRO',
    eta: '24 Out, 2023',
    performance: 94,
    delay: '-2.0 (Early)'
  },
  {
    id: 'ML-44109-Z',
    vessel: 'Global Voyager',
    commodity: 'Maquinário Agrícola',
    origin: 'Rotterdam, NL',
    destination: 'Itajaí, BR',
    status: 'AGUARDANDO DOCA',
    eta: '18 Out, 2023',
    performance: 62,
    delay: '+12.5'
  },
  {
    id: 'ML-99231-A',
    vessel: 'Nordic Trader',
    commodity: 'Minério de Ferro',
    origin: 'Vitória, BR',
    destination: 'Hamburg, DE',
    status: 'MAR ADENTRO',
    eta: '02 Nov, 2023',
    performance: 88,
    delay: '+1.5'
  }
];

export const USERS: User[] = [
  {
    id: '1',
    name: 'Capt. Horatio Nelson',
    email: 'nelson@marinelogic.com',
    role: 'Admin',
    status: 'Active',
    initials: 'CN'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    email: 'jenkins@marinelogic.com',
    role: 'Operator',
    status: 'Active',
    initials: 'SJ'
  },
  {
    id: '3',
    name: 'Mark Thorne',
    email: 'thorne@marinelogic.com',
    role: 'Viewer',
    status: 'Inactive',
    initials: 'MT'
  }
];
