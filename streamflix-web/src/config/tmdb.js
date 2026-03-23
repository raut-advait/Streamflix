const rawEnvApiKey =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    (import.meta.env.REACT_APP_TMDB_API_KEY || import.meta.env.VITE_TMDB_API_KEY)) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_TMDB_API_KEY) ||
  '';

const normalizedApiKey = String(rawEnvApiKey || '').trim();
const isPlaceholderKey =
  !normalizedApiKey ||
  /your[_-]?tmdb[_-]?api[_-]?key/i.test(normalizedApiKey) ||
  /paste[_-]?tmdb[_-]?key/i.test(normalizedApiKey) ||
  normalizedApiKey === 'TMDB_API_KEY';

export const TMDB_API_KEY = isPlaceholderKey ? '' : normalizedApiKey;
export const TMDB_API_BASE = 'https://api.themoviedb.org/3';

export const TMDB_IMAGE_BASE = {
  poster: 'https://image.tmdb.org/t/p/w500',
  backdrop: 'https://image.tmdb.org/t/p/original',
  thumb: 'https://image.tmdb.org/t/p/w342',
  small: 'https://image.tmdb.org/t/p/w185',
};

export const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230f0f0f'/%3E%3Cstop offset='100%25' stop-color='%23181818'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='450' fill='url(%23g)'/%3E%3Ctext x='150' y='210' text-anchor='middle' fill='%23E50914' font-size='38' font-family='Arial, sans-serif' font-weight='700'%3ESTREAM%3C/text%3E%3Ctext x='150' y='250' text-anchor='middle' fill='white' font-size='38' font-family='Arial, sans-serif' font-weight='700'%3EFLIX%3C/text%3E%3C/svg%3E";

export const FALLBACK_BACKDROP =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1280' height='720' viewBox='0 0 1280 720'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230a0a0a'/%3E%3Cstop offset='100%25' stop-color='%23151515'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1280' height='720' fill='url(%23g)'/%3E%3Ctext x='640' y='340' text-anchor='middle' fill='%23E50914' font-size='96' font-family='Arial, sans-serif' font-weight='700'%3ESTREAM%3C/text%3E%3Ctext x='640' y='430' text-anchor='middle' fill='white' font-size='96' font-family='Arial, sans-serif' font-weight='700'%3EFLIX%3C/text%3E%3C/svg%3E";

const baseUrl =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

const resolvePublicAssetUrl = (assetPath) => {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedPath = String(assetPath || '').replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
};

export const getPosterUrl = (path) => {
  if (!path) return FALLBACK_POSTER;
  if (typeof path === 'string' && /^https?:\/\//i.test(path)) return path;
  if (typeof path === 'string' && /^(\/)?posters\//i.test(path)) {
    return resolvePublicAssetUrl(path);
  }
  return `${TMDB_IMAGE_BASE.poster}${path}`;
};

export const getBackdropUrl = (path) => {
  if (!path) return FALLBACK_BACKDROP;
  if (typeof path === 'string' && /^https?:\/\//i.test(path)) return path;
  if (typeof path === 'string' && /^(\/)?backdrops\//i.test(path)) {
    return resolvePublicAssetUrl(path);
  }
  return `${TMDB_IMAGE_BASE.backdrop}${path}`;
};

export const getThumbUrl = (path) =>
  path ? `${TMDB_IMAGE_BASE.thumb}${path}` : FALLBACK_POSTER;
