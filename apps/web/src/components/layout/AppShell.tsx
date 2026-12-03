// src/components/layout/AppShell.tsx
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { Logo } from './Logo';


const NAV = [
  { href: '/dashboard', label: 'Board', ready: true },
  { href: '/ask', label: 'Ask SwitchUp', ready: false },
  { href: '/resumes', label: 'Resumes', ready: false },
  { href: '/settings', label: 'Settings', ready: false },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1">
      <aside className="hidden w-60 shrink-0 flex-col gap-6 border-r border-border bg-card p-4 md:flex">
        <Logo />
        <nav aria-label="Main" className="flex flex-col gap-1">
          {NAV.map((item) =>
            item.ready ? (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span key={item.href} className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-muted-foreground">
                {item.label}
                <Badge>Soon</Badge>
              </span>
            ),
          )}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-border bg-card/80 px-4 backdrop-blur sm:px-6">
          <div className="md:hidden">
            <Logo />
          </div>
          <div className="ml-auto">
            <ThemeSwitcher />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
