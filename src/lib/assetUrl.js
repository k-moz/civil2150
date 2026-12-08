// Resolves a path inside public/ against Vite's base URL, so images work locally and on GitHub Pages.
export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
