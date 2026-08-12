'use client';

import React, { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import LoginForm from './LoginForm';
import Sidebar from './Sidebar';

/** Routes that render on their own, outside the authenticated shell. */
const publicRoutes = ['/admin/login'];

export default function AppWrapper({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const pathname = usePathname();

  if (publicRoutes.includes(pathname)) {
    return <>{children}</>;
  }

  if (!ready) return null;

  if (!user) {
    return (
      <LoginForm
        role="broker"
        title="Sign in"
        subtitle="Broker access to your assigned conversations and leads."
        redirectTo="/workspace"
      />
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}
