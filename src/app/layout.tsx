import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './globals.css';

export const metadata: Metadata = {
  title: 'The Mira · Room selection',
  description: 'Choose and reserve a room for your stay in Lisbon.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
