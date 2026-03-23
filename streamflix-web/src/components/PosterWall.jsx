import { useMemo, useState } from 'react';
import { getAllContent } from '../data/content';
import { useTMDB } from '../context/TMDBContext';

const PosterTile = ({ src, title }) => {
  const [imageError, setImageError] = useState(false);

  if (imageError || !src) {
    return <div className="poster-wall-tile-fallback" aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={title}
      className="poster-wall-tile"
      loading="lazy"
      onError={() => setImageError(true)}
    />
  );
};

const PosterWall = ({ opacity = 0.35, blur = 1 }) => {
  const { getPoster } = useTMDB();
  const posters = useMemo(() => {
    const all = getAllContent();
    return [...all, ...all, ...all];
  }, []);

  return (
    <div
      className="poster-wall"
      style={{ opacity, filter: `brightness(0.35) blur(${blur}px) saturate(1.2)` }}
      aria-hidden="true"
    >
      <div className="poster-wall-grid">
        {posters.map((item, index) => (
          <PosterTile
            key={`${item.id}-${index}`}
            src={getPoster(item.id, item.seasons ? 'series' : 'movie')}
            title={item.title}
          />
        ))}
      </div>
      <div className="poster-wall-gradient" />
    </div>
  );
};

export default PosterWall;
