export const usePathname=()=>location.hash.slice(1).split('#')[0]||'/';
