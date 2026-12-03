import Link from "next/link";


export function Logo() {
    return (
        <Link href='/' className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-tems-center rounded-nd bg-primary text-primary-foreground" aria-hidden>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
            </span>
            SwitchUp
        </Link>
    )
}