import { TMDB_API_BASE, TMDB_API_KEY } from '../config/tmdb';

const CACHE_KEY = 'streamflix_tmdb_image_cache';
const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;

function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const { timestamp, data } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_KEY);
      return {};
    }
    return data || {};
  } catch {
    return {};
  }
}

function saveCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // Ignore cache write failures
  }
}

async function fetchMovieImages(title, year) {
  const params = new URLSearchParams({
    api_key: TMDB_API_KEY,
    query: title,
    year: `${year || ''}`,
    language: 'en-US',
    include_adult: 'false',
  });

  const response = await fetch(`${TMDB_API_BASE}/search/movie?${params}`);
  if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
  const data = await response.json();

  const result = data.results?.[0];
  return result
    ? {
        poster_path: result.poster_path,
        backdrop_path: result.backdrop_path,
        tmdb_id: result.id,
      }
    : { poster_path: null, backdrop_path: null, tmdb_id: null };
}

async function fetchSeriesImages(title, year) {
  const params = new URLSearchParams({
    api_key: TMDB_API_KEY,
    query: title,
    first_air_date_year: `${year || ''}`,
    language: 'en-US',
    include_adult: 'false',
  });

  const response = await fetch(`${TMDB_API_BASE}/search/tv?${params}`);
  if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
  const data = await response.json();

  const result = data.results?.[0];
  return result
    ? {
        poster_path: result.poster_path,
        backdrop_path: result.backdrop_path,
        tmdb_id: result.id,
      }
    : { poster_path: null, backdrop_path: null, tmdb_id: null };
}

export async function resolveAllImages(movies, series) {
  const cache = loadCache();
  if (!TMDB_API_KEY) {
    return cache;
  }

  const resolved = { ...cache };
  const toFetch = [];

  for (const movie of movies) {
    const key = `movie_${movie.id}`;
    if (!resolved[key]) {
      toFetch.push({
        key,
        type: 'movie',
        title: movie.title,
        year: movie.year,
      });
    }
  }

  for (const show of series) {
    const key = `series_${show.id}`;
    if (!resolved[key]) {
      const parsedYear = parseInt(String(show.years || '').split('–')[0], 10);
      toFetch.push({
        key,
        type: 'tv',
        title: show.title,
        year: Number.isNaN(parsedYear) ? undefined : parsedYear,
      });
    }
  }

  if (!toFetch.length) return resolved;

  const CONCURRENCY = 5;

  for (let index = 0; index < toFetch.length; index += CONCURRENCY) {
    const batch = toFetch.slice(index, index + CONCURRENCY);

    await Promise.all(
      batch.map(async ({ key, title, year, type }) => {
        try {
          const images =
            type === 'movie'
              ? await fetchMovieImages(title, year)
              : await fetchSeriesImages(title, year);
          resolved[key] = images;
        } catch (error) {
          console.warn(`Failed to fetch images for "${title}":`, error.message);
          resolved[key] = { poster_path: null, backdrop_path: null, tmdb_id: null };
        }
      })
    );

    if (index + CONCURRENCY < toFetch.length) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  saveCache(resolved);
  return resolved;
}

export function clearImageCache() {
  localStorage.removeItem(CACHE_KEY);
  console.log('TMDB image cache cleared.');
}
