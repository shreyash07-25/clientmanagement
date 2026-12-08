'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const [name, setName] = useState('');

  useEffect(() => {
    try {
      setName(JSON.parse(localStorage.getItem('user') || '{}').name || '');
    } catch {}
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.replace('/login');
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
      <span className="text-sm text-slate-500">Enterprise CRM</span>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">{name}</span>
        <button onClick={logout} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900">
          <LogOut size={16} /> Log out
        </button>
      </div>
    </header>
  );
}
