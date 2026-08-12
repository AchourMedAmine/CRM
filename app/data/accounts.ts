import { brokers } from './mockData';
import type { Role } from '../context/AuthContext';

export interface Account {
  email: string;
  password: string;
  role: Role;
  /** Broker id from mockData for broker accounts, 'admin' for the admin account. */
  userId: string;
  name: string;
  avatar: string;
}

const brokerAvatar = (id: string) => brokers.find((b) => b.id === id)?.avatar ?? '';

export const accounts: Account[] = [
  {
    email: 'admin@bfs.ae',
    password: 'Admin@2025',
    role: 'admin',
    userId: 'admin',
    name: 'Malek Ben Amor',
    avatar: 'MA',
  },
  {
    email: 'sophie.laurent@bfs.ae',
    password: 'Broker@2025',
    role: 'broker',
    userId: 'b1',
    name: 'Sophie Laurent',
    avatar: brokerAvatar('b1'),
  },
  {
    email: 'rana.alfarsi@bfs.ae',
    password: 'Broker@2025',
    role: 'broker',
    userId: 'b2',
    name: 'Rana Al-Farsi',
    avatar: brokerAvatar('b2'),
  },
  {
    email: 'nadia.karim@bfs.ae',
    password: 'Broker@2025',
    role: 'broker',
    userId: 'b3',
    name: 'Nadia Karim',
    avatar: brokerAvatar('b3'),
  },
];

export function findAccount(email: string, password: string) {
  const normalized = email.trim().toLowerCase();
  return accounts.find((a) => a.email === normalized && a.password === password);
}
