import { createContext, useContext, useEffect, useState } from 'react';
import { movies, series } from '../data/content';
import { resolveAllImages } from '../services/tmdbService';
import { TMDB_API_KEY } from '../config/tmdb';
import { TMDB_FALLBACK_PATHS } from '../config/tmdbFallbackPaths';
import {
  FALLBACK_BACKDROP,
  FALLBACK_POSTER,
  getBackdropUrl,
  getPosterUrl,
} from '../config/tmdb';

const TMDBContext = createContext(null);

function mergeWithFallbacks(fallbacks, resolved = {}) {
  const merged = { ...fallbacks };

  Object.entries(resolved).forEach(([key, value]) => {
    if (!value) return;

    const hasPoster = Boolean(value.poster_path);
    const hasBackdrop = Boolean(value.backdrop_path);
    if (!hasPoster && !hasBackdrop) return;

    const fallbackEntry = fallbacks[key] || {};
    const hasLocalPoster =
      typeof fallbackEntry.poster_path === 'string' &&
      fallbackEntry.poster_path.startsWith('/posters/');

    merged[key] = {
      ...fallbackEntry,
      ...(!hasLocalPoster && hasPoster ? { poster_path: value.poster_path } : {}),
      ...(hasBackdrop ? { backdrop_path: value.backdrop_path } : {}),
      ...(value.tmdb_id ? { tmdb_id: value.tmdb_id } : {}),
    };
  });

  return merged;
}

export function TMDBProvider({ children }) {
  const [imageMap, setImageMap] = useState(TMDB_FALLBACK_PATHS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!TMDB_API_KEY) {
      setImageMap(TMDB_FALLBACK_PATHS);
      setLoading(false);
      return;
    }

    resolveAllImages(movies, series)
      .then((resolved) => {
        setImageMap(mergeWithFallbacks(TMDB_FALLBACK_PATHS, resolved));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to resolve TMDB images:', err);
        setError(err.message);
        setImageMap(TMDB_FALLBACK_PATHS);
        setLoading(false);
      });
  }, []);

  function getPoster(id, type = 'movie') {
    const key = `${type}_${id}`;
    const paths = imageMap[key];

    if (paths?.poster_path) {
      return getPosterUrl(paths.poster_path);
    }

    return FALLBACK_POSTER;
  }

  function getBackdrop(id, type = 'movie') {
    const key = `${type}_${id}`;
    const paths = imageMap[key];

    if (paths?.backdrop_path) {
      return getBackdropUrl(paths.backdrop_path);
    }

    if (paths?.poster_path) {
      return getPosterUrl(paths.poster_path);
    }

    return FALLBACK_BACKDROP;
  }

  return (
    <TMDBContext.Provider value={{ getPoster, getBackdrop, imageMap, loading, error }}>
      {children}
    </TMDBContext.Provider>
  );
}

export function useTMDB() {
  const context = useContext(TMDBContext);
  if (!context) throw new Error('useTMDB must be used inside TMDBProvider');
  return context;
}
