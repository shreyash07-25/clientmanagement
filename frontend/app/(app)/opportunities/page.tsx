'use client';
import ResourceTable from '@/components/ResourceTable';
import { api } from '@/lib/api';
import { Badge, money } from '@/lib/ui';

const STAGES = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export default function Opportunities() {
  return (
    <ResourceTable
      title="Opportunities" singular="opportunity" endpoint="/opportunities"
      searchKeys={['name', 'company']} filterKey="stage" filterOptions={STAGES}
      fields={[
        { key: 'name', label: 'Opportunity name', required: true },
        { key: 'company', label: 'Company', required: true },
        { key: 'value', label: 'Deal value (USD)', type: 'number', required: true },
        { key: 'stage', label: 'Stage', options: STAGES },
        { key: 'closeDate', label: 'Expected close date', type: 'date' },
      ]}
      columns={[
        { key: 'name', label: 'Opportunity' }, { key: 'company', label: 'Company' },
        { key: 'value', label: 'Deal value', render: (r) => money(r.value) },
        { key: 'stage', label: 'Stage', render: (r) => <Badge v={r.stage} /> },
        { key: 'closeDate', label: 'Close date' },
      ]}
      above={(rows) => (
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-6">
          {STAGES.map((s) => {
            const items = rows.filter((r) => r.stage === s);
            return (
              <div key={s} className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex justify-between text-sm font-semibold">
                  <span>{s}</span><span className="text-slate-400">{items.length}</span>
                </div>
                <div className="mb-2 text-xs text-blue-600">{money(items.reduce((t, i) => t + i.value, 0))}</div>
                {items.map((i) => (
                  <div key={i.id} className="mb-1.5 rounded border border-slate-200 bg-slate-50 p-2 text-xs">
                    <div className="truncate font-medium">{i.name}</div>
                    <div className="text-slate-500">{money(i.value)}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
      rowExtra={(row, reload) => (
        <select
          aria-label="Change stage" value={row.stage} className="rounded border border-slate-300 p-1 text-xs"
          onChange={async (e) => {
            await api(`/opportunities/${row.id}/stage`, { method: 'POST', body: { stage: e.target.value } }).catch((err) => alert(err.message));
            reload();
          }}
        >
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
      )}
    />
  );
}
