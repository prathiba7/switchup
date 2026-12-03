import {Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Application } from '@/lib/types'


export function ApplicationCards({ app }: {app: Application }) {
    return (
        <Card className='p-4 transition hover:shadow-md focus-within:ring-2 focus-within:ring-ring'>
            <h3 className='font-semibold leading-tight'>
                {app.role}
            </h3>
            <p className='mt-1 text-sm text-muted-foreground'>
                {app.company}.{app.city}
            </p>
            {app.matchScore !== undefined && (
                <Badge tone="brand" className='mt-3'>
                    AI match {app.matchScore}
                </Badge>
            )}
        </Card>
    )
}