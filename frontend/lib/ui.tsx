const colors: Record<string, string> = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-amber-100 text-amber-700',
  Qualified: 'bg-green-100 text-green-700',
  Lost: 'bg-red-100 text-red-700',
  Prospecting: 'bg-slate-100 text-slate-700',
  Qualification: 'bg-blue-100 text-blue-700',
  Proposal: 'bg-indigo-100 text-indigo-700',
  Negotiation: 'bg-amber-100 text-amber-700',
  Won: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Completed: 'bg-green-100 text-green-700',
};

export const Badge = ({ v }: { v: string }) => (
  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors[v] || 'bg-slate-100 text-slate-700'}`}>{v}</span>
);

export const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);
