'use client';
import { FormEvent, ReactNode, useCallback, useEffect, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';
import Modal from './Modal';

export type Field = { key: string; label: string; type?: string; options?: string[]; required?: boolean };
export type Column = { key: string; label: string; render?: (row: any) => ReactNode };

type Props = {
  title: string;
  singular: string;
  endpoint: string;
  fields: Field[];
  columns: Column[];
  searchKeys: string[];
  filterKey?: string;
  filterOptions?: string[];
  above?: (rows: any[]) => ReactNode;
  rowExtra?: (row: any, reload: () => void) => ReactNode;
};

export default function ResourceTable(p: Props) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setRows(await api(p.endpoint));
      setError('');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [p.endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = () => {
    setForm(Object.fromEntries(p.fields.map((f) => [f.key, f.options ? f.options[0] : ''])));
    setFormError('');
    setOpen(true);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api(p.endpoint, { method: 'POST', body: form });
      setOpen(false);
      await load();
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm(`Delete this ${p.singular}? This cannot be undone.`)) return;
    try {
      await api(`${p.endpoint}/${id}`, { method: 'DELETE' });
      await load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const needle = q.toLowerCase();
  const shown = rows.filter(
    (r) =>
      (!filter || !p.filterKey || r[p.filterKey] === filter) &&
      p.searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(needle))
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">{p.title}</h1>
        <button className="btn" onClick={openModal}>
          <Plus size={16} /> Add {p.singular}
        </button>
      </div>

      {p.above?.(rows)}

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative w-full max-w-xs">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input className="input pl-9" placeholder={`Search ${p.title.toLowerCase()}`} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {p.filterKey && p.filterOptions && (
          <select className="input w-44" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All statuses</option>
            {p.filterOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        )}
      </div>

      {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
            <tr>
              {p.columns.map((c) => (
                <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>
              ))}
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 last:border-0">
                {p.columns.map((c) => (
                  <td key={c.key} className="px-4 py-3">{c.render ? c.render(r) : r[c.key] || '-'}</td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    {p.rowExtra?.(r, load)}
                    <button onClick={() => remove(r.id)} aria-label="Delete" className="text-slate-400 hover:text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && shown.length === 0 && (
              <tr>
                <td colSpan={p.columns.length + 1} className="px-4 py-10 text-center text-slate-500">
                  No {p.title.toLowerCase()} found. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <Modal title={`Add ${p.singular}`} onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="space-y-3">
            {p.fields.map((f) => (
              <label key={f.key} className="block text-sm">
                <span className="mb-1 block font-medium">{f.label}{f.required && ' *'}</span>
                {f.options ? (
                  <select className="input" value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea className="input" rows={3} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                ) : (
                  <input className="input" type={f.type || 'text'} min={f.type === 'number' ? 0 : undefined} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                )}
              </label>
            ))}
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100">Cancel</button>
              <button className="btn" disabled={saving}>{saving ? 'Saving...' : `Save ${p.singular}`}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
