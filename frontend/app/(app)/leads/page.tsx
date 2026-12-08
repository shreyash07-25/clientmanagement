'use client';
import ResourceTable from '@/components/ResourceTable';
import { Badge } from '@/lib/ui';

const STATUS = ['New', 'Contacted', 'Qualified', 'Lost'];

export default function Leads() {
  return (
    <ResourceTable
      title="Leads" singular="lead" endpoint="/leads"
      searchKeys={['name', 'email', 'company', 'phone']} filterKey="status" filterOptions={STATUS}
      fields={[
        { key: 'name', label: 'Name', required: true },
        { key: 'email', label: 'Email', type: 'email', required: true },
        { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company' },
        { key: 'status', label: 'Status', options: STATUS },
        { key: 'source', label: 'Source', options: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Event'] },
      ]}
      columns={[
        { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company' }, { key: 'status', label: 'Status', render: (r) => <Badge v={r.status} /> },
        { key: 'source', label: 'Source' },
      ]}
    />
  );
}
