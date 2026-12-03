// src/app/(app)/layout.tsx
import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout/AppShell';

// Route group "(app)": every page inside shares the AppShell. The folder name
// in brackets does not appear in the URL.
export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}