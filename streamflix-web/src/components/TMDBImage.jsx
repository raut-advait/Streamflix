import { useEffect, useRef, useState } from 'react';
import { FALLBACK_BACKDROP, FALLBACK_POSTER } from '../config/tmdb';

export default function TMDBImage({
  src,
  type = 'poster',
  alt = '',
  className = '',
  style = {},
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [forceReveal, setForceReveal] = useState(false);

  const fallback = type === 'backdrop' ? FALLBACK_BACKDROP : FALLBACK_POSTER;
  const safeSrc = src || fallback;
  const imgSrc = errored ? fallback : safeSrc;
  const shouldShowImage = loaded || errored || forceReveal;

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
    setForceReveal(false);
  }, [src]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setForceReveal(true);
    }, 2200);

    return () => clearTimeout(timeoutId);
  }, [imgSrc]);

  useEffect(() => {
    const imageElement = imgRef.current;
    if (!imageElement) return;

    if (imageElement.complete) {
      if (imageElement.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setErrored(true);
        setLoaded(true);
      }
    }
  }, [imgSrc]);

  return (
    <div
      className={`tmdb-img-wrapper ${className}`.trim()}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
    >
      {!shouldShowImage && <div className="tmdb-skeleton" />}

      <img
        ref={imgRef}
        src={imgSrc}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: shouldShowImage ? 1 : 0,
          transition: 'opacity 0.4s ease',
          display: 'block',
        }}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setErrored(true);
          setLoaded(true);
        }}
        loading="eager"
      />
    </div>
  );
}
