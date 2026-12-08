import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'ClientSphere CRM', description: 'Enterprise CRM, sales pipeline and workflow platform' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
