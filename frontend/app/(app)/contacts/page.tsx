'use client';
import ResourceTable from '@/components/ResourceTable';

export default function Contacts() {
  return (
    <ResourceTable
      title="Contacts" singular="contact" endpoint="/contacts"
      searchKeys={['name', 'email', 'company', 'phone']}
      fields={[
        { key: 'name', label: 'Name', required: true },
        { key: 'email', label: 'Email', type: 'email', required: true },
        { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company' },
      ]}
      columns={[
        { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' }, { key: 'company', label: 'Company' },
      ]}
    />
  );
}
