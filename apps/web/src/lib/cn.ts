import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Combine class names; later Tailwind classes win over earlier ones.
// cn('px-2', isBig && 'px-4') -> 'px-4'
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}