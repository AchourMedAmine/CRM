'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LoginForm from '../../components/LoginForm';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && user?.role === 'admin') router.replace('/');
  }, [ready, user, router]);

  if (!ready || user?.role === 'admin') return null;

  return (
    <LoginForm
      role="admin"
      title="Administrator sign-in"
      subtitle="Global view across all brokers, conversations and listings."
      redirectTo="/"
      footnote="Restricted access. Broker accounts sign in from the main page."
    />
  );
}
