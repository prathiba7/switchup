import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';



const FEATURES = [
  { title: 'One board for every application', body: 'Track roles from Saved to Offer, with follow-up reminders.' },
  { title: 'AI match analysis', body: 'Paste a job ad and see your fit, your gaps and the keywords you are missing.' },
  { title: 'Ask SwitchUp', body: 'Ask questions across every job you saved and get answers with sources.' },
];

export default function LandingPage (){
    return (
        <div className='flex flex-1 flex-col'>
            <header className='mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6'>
                <Logo />
                <ThemeSwitcher/>
            </header>
            <main className='mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 pb-16 pt-10 sm:px-6'>
                <section className="flex max-w-2xl flex-col gap-6">
                    <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            Your move abroad, organised
                    </span>
                  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Switch up your career. Land your next role.
          </h1>
          <p className="text-lg text-muted-foreground">
            SwitchUp tracks every application and uses AI to show where you fit best, so you spend your energy on the
            right roles.
                    </p>  
                    <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className={buttonVariants({ size: 'lg' })}>
              Open your board
            </Link>
            <a href="https://github.com/" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              View the code
            </a>
          </div>
                </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Features">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-6">
              <h2 className="font-semibold">{f.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </Card>
          ))}
        </section>
            </main>
        </div>
    )
}