import { Suspense } from 'react';
import { ApiStatus } from '@/components/ApiStatus';
import { StatusBoard } from '@/components/board/StatusBoard';
import { Button } from '@/components/ui/button';
import { sampleApplications } from '@/lib/sample-data';

export const metadata = { title: 'Board · SwitchUp' };

export default function DashboardPage () {
    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your applications</h1>
          {/* Suspense shows a placeholder while the server checks the API, then streams the result in. */}
          <Suspense fallback={<span className="text-sm text-muted-foreground">Checking API…</span>}>
            <ApiStatus />
          </Suspense>
        </div>
        <Button disabled title="Coming in Milestone 3">+ Add application</Button>
      </div>
      <StatusBoard applications={sampleApplications} />
    </div>
    )
}