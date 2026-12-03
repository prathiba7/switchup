import { Badge } from '@/components/ui/badge'
import type { Application, ApplicationStatus } from '@/lib/types'
import { ApplicationCards } from './ApplicationCard'

const COLUMNS: { status: ApplicationStatus; label: string; tone: 'saved' | 'applied' | 'interview' | 'offer' | 'rejected' }[] = [
  { status: 'SAVED', label: 'Saved', tone: 'saved' },
  { status: 'APPLIED', label: 'Applied', tone: 'applied' },
  { status: 'INTERVIEW', label: 'Interview', tone: 'interview' },
  { status: 'OFFER', label: 'Offer', tone: 'offer' },
  { status: 'REJECTED', label: 'Rejected', tone: 'rejected' },
];

export function StatusBoard({ applications }: {
    applications:Application[]
}) {
    return (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5'>
            {COLUMNS.map((col) => {
                const items = applications.filter((a) => a.status === col.status);
                return (
                    <section
                        key={col.status}
                        aria-labelledby={`col-${col.status}`}
                        className='flex min-h-40 flex-col gap-3 rounded-xl bg-muted/60 p-3'
                    >
                        <h2 id={`col-${col.status}`} className="flex items-center justify-between px-1 text-sm font-semibold"> 
                            <Badge tone={col.tone}>{col.label}</Badge>
                            <span className="text-xs text-muted-foreground">{ items.length}</span>
                        </h2>
                        {items.map((app) => (
                            <ApplicationCards key={app.id} app={app} />
                        ))}
                    </section>
                )
            })}
        </div>
    )
}