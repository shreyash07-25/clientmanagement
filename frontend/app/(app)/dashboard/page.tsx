'use client';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Briefcase, DollarSign, UserPlus, Users } from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, money } from '@/lib/ui';

export default function Dashboard() {
  const [s, setS] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/dashboard/stats').then(setS).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>;
  if (!s) return <p className="text-slate-500">Loading dashboard...</p>;

  const cards = [
    { label: 'Total leads', value: s.totalLeads, icon: UserPlus },
    { label: 'Total contacts', value: s.totalContacts, icon: Users },
    { label: 'Active opportunities', value: s.activeOpportunities, icon: Briefcase },
    { label: 'Expected revenue', value: money(s.expectedRevenue), icon: DollarSign },
  ];
  const maxLead = Math.max(1, ...s.leadsByStatus.map((l: any) => l.count));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <div className="text-sm text-slate-500">{label}</div>
              <div className="mt-1 text-2xl font-semibold">{value}</div>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600"><Icon size={20} /></div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Sales performance</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={s.salesByMonth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip formatter={(v: number) => money(v)} />
                <Legend />
                <Bar dataKey="won" name="Won" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pipeline" name="Open pipeline" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold">Lead statistics</h2>
          <div className="space-y-4">
            {s.leadsByStatus.map((l: any) => (
              <div key={l.status}>
                <div className="mb-1 flex justify-between text-sm"><span>{l.status}</span><span className="text-slate-500">{l.count}</span></div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-blue-600" style={{ width: `${(l.count / maxLead) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-semibold">Recent activities</h2>
        {s.recentActivities.length === 0 && <p className="text-sm text-slate-500">No activities yet. Add one on the Activities page.</p>}
        <ul className="divide-y divide-slate-100">
          {s.recentActivities.map((a: any) => (
            <li key={a.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <div>
                <div className="font-medium">{a.title}</div>
                <div className="text-slate-500">Due {a.dueDate}</div>
              </div>
              <Badge v={a.status} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
