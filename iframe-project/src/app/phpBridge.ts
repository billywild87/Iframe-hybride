// Origine du serveur PHP (cible des postMessage)
export const PHP_ORIGIN = import.meta.env.VITE_PHP_ORIGIN as string;

// Construit une URL absolue vers une route React
// - dev  : http://localhost:5173/users/filters
// - prod : http://localhost:8000/app/users/filters
export function reactUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return window.location.origin + base + path;
}
