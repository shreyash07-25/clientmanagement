'use client';
import ResourceTable from '@/components/ResourceTable';
import { api } from '@/lib/api';
import { Badge } from '@/lib/ui';

export default function Activities() {
  return (
    <ResourceTable
      title="Activities" singular="activity" endpoint="/activities"
      searchKeys={['title', 'description']} filterKey="status" filterOptions={['Pending', 'Completed']}
      fields={[
        { key: 'title', label: 'Title', required: true },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'dueDate', label: 'Due date', type: 'date', required: true },
        { key: 'status', label: 'Status', options: ['Pending', 'Completed'] },
      ]}
      columns={[
        { key: 'title', label: 'Title' }, { key: 'description', label: 'Description' },
        { key: 'dueDate', label: 'Due date' }, { key: 'status', label: 'Status', render: (r) => <Badge v={r.status} /> },
      ]}
      above={(rows) => (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:max-w-md">
          {['Pending', 'Completed'].map((s) => (
            <div key={s} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-sm text-slate-500">{s}</div>
              <div className="text-2xl font-semibold">{rows.filter((r) => r.status === s).length}</div>
            </div>
          ))}
        </div>
      )}
      rowExtra={(row, reload) => (
        <button
          className="text-xs font-medium text-blue-600 hover:underline"
          onClick={async () => {
            const status = row.status === 'Pending' ? 'Completed' : 'Pending';
            await api(`/activities/${row.id}/status`, { method: 'POST', body: { status } }).catch((err) => alert(err.message));
            reload();
          }}
        >
          {row.status === 'Pending' ? 'Mark completed' : 'Reopen'}
        </button>
      )}
    />
  );
}
