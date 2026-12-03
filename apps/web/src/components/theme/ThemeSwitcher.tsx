'use client';

import { useSyncExternalStore } from "react";

import { BRANDS, MODES, applyTheme, readTheme, subscribeTheme, type Brand, type Mode } from "@/lib/theme";
import { cn } from '@//lib/cn'

const SWATCH: Record<Brand, string> = {
    indigo: 'oklch(0.55 0.2 277)',
     violet: 'oklch(0.55 0.2 295)',
  teal: 'oklch(0.55 0.2 190)',
  rose: 'oklch(0.55 0.2 10)',
  amber: 'oklch(0.55 0.2 60)',
}

function  useTheme(): [Mode, Brand]{
    const value = useSyncExternalStore(subscribeTheme,
        readTheme,()=>'system|indigo'
    )
    const [mode, brand] = value.split('|')
    return [mode as Mode,brand as Brand]
}

export const ThemeSwitcher = () => {
    const [mode, brand] = useTheme()
    
    return (
        <div className="flex items-center gap-3">
      <label className="sr-only" htmlFor="mode">Colour mode</label>
      <select
        id="mode"
        value={mode}
        onChange={(e) => applyTheme(e.target.value as Mode, brand)}
        className="h-9 rounded-md border border-input bg-card px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {MODES.map((m) => (
          <option key={m} value={m}>
            {m[0].toUpperCase() + m.slice(1)}
          </option>
        ))}
      </select>
      <div role="radiogroup" aria-label="Brand colour" className="flex gap-1.5">
        {BRANDS.map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={brand === b}
            aria-label={b}
            onClick={() => applyTheme(mode, b)}
            style={{ backgroundColor: SWATCH[b] }}
            className={cn(
              'h-6 w-6 rounded-full ring-offset-2 ring-offset-background transition',
              brand === b ? 'ring-2 ring-foreground' : 'hover:scale-110',
            )}
          />
        ))}
      </div>
    </div>
    )
}