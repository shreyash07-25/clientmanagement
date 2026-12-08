'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, CheckSquare, LayoutDashboard, UserPlus, Users } from 'lucide-react';

const items = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: UserPlus },
  { href: '/contacts', label: 'Contacts', icon: Users },
  { href: '/opportunities', label: 'Opportunities', icon: Briefcase },
  { href: '/activities', label: 'Activities', icon: CheckSquare },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col bg-slate-900 text-slate-300 md:w-60">
      <div className="flex h-16 items-center gap-2 px-4 text-lg font-semibold text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm">C</span>
        <span className="hidden md:inline">ClientSphere</span>
      </div>
      <nav className="mt-2 flex flex-col gap-1 px-2">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            title={label}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
              path.startsWith(href) ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Icon size={18} />
            <span className="hidden md:inline">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
