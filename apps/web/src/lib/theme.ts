export const MODES = ['light', 'dark', 'system'] as const;
export const BRANDS = ['indigo', 'teal', 'rose', 'amber','violet'] as const;
export type Mode = (typeof MODES)[number];
export type Brand = (typeof BRANDS)[number];

export const MODE_KEY = 'switchup-mode';
export const BRAND_KEY = 'switchup-brand';
export const THEME_EVENT = 'switchup-theme'

export const themeScript = `(function(){try{
var m=localStorage.getItem('${MODE_KEY}')||'system';
var b=localStorage.getItem('${BRAND_KEY}')||'indigo';
var d=m==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):m;
var r=document.documentElement;r.dataset.mode=d;r.dataset.brand=b;r.style.colorScheme=d;
}catch(e){}})();`;


export function applyTheme(mode: Mode, brand: Brand) {
    const resolved = mode === 'system' ? window.matchMedia(
        '(prefers-color-scheme: dark)'
    ).matches ? 'dark' : 'light' : mode;
const root = document.documentElement;
  root.dataset.mode = resolved;
  root.dataset.brand = brand;
  root.style.colorScheme = resolved;
  localStorage.setItem(MODE_KEY, mode);
  localStorage.setItem(BRAND_KEY, brand);
  window.dispatchEvent(new Event(THEME_EVENT))
}


export function subscribeTheme(onChange: () => void) {
    window.addEventListener(THEME_EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
        window.removeEventListener(THEME_EVENT, onChange)
        window.removeEventListener('storage',onChange)
    }
}
export function readTheme(): string{
    return `${localStorage.getItem(MODE_KEY)?? 'system' }| ${localStorage.getItem(BRAND_KEY)?? 'indigo'}`
}