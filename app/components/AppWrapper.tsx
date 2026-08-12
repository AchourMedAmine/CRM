'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import MockLogin from './MockLogin';
import Sidebar from './Sidebar';

export default function AppWrapper({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <MockLogin />;
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}
