import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Sparkles } from 'lucide-react';
import { movies, series } from '../data/content';
import { useTMDB } from '../context/TMDBContext';

const TRANSITION_MS = 1200;
const SLIDE_MS = 5000;

const LandingPage = () => {
  const { getPoster } = useTMDB();
  const slides = useMemo(() => {
    return [
      ...movies.map((item) => ({ ...item, mediaType: 'movie' })),
      ...series.map((item) => ({ ...item, mediaType: 'series' })),
    ];
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimeoutRef = useRef(null);

  const transitionTo = (targetIndex) => {
    if (!slides.length || isTransitioning || targetIndex === currentIndex) {
      return;
    }

    setPrevIndex(currentIndex);
    setIsTransitioning(true);
    setCurrentIndex(targetIndex);

    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }

    transitionTimeoutRef.current = setTimeout(() => {
      setPrevIndex(null);
      setIsTransitioning(false);
    }, TRANSITION_MS);
  };

  useEffect(() => {
    if (!slides.length || isTransitioning) return undefined;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      transitionTo(nextIndex);
    }, SLIDE_MS);

    return () => clearInterval(interval);
  }, [currentIndex, isTransitioning, slides.length]);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  if (!slides.length) {
    return null;
  }

  const currentSlide = slides[currentIndex];
  const previousSlide = prevIndex !== null ? slides[prevIndex] : null;
  const tagline = currentSlide.tagline || currentSlide.description || '';

  return (
    <div className="cinematic-landing">
      <style>{`
        .cinematic-landing {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          background: #0a0a0a;
        }

        .landing-bg-layer {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .landing-bg-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          filter: brightness(0.55) saturate(1.15);
          transition: opacity 1.2s ease;
          opacity: 0;
        }

        .landing-bg-image.current {
          opacity: 1;
        }

        .landing-bg-image.prev.fade-out {
          opacity: 0;
        }

        .landing-bg-fallback {
          background: #181818;
        }

        .landing-gradient-main,
        .landing-gradient-left {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .landing-gradient-main {
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 10, 0.3) 0%,
            rgba(10, 10, 10, 0) 30%,
            rgba(10, 10, 10, 0) 50%,
            rgba(10, 10, 10, 0.75) 80%,
            rgba(10, 10, 10, 1) 100%
          );
          z-index: 2;
        }

        .landing-gradient-left {
          background: linear-gradient(
            to right,
            rgba(10, 10, 10, 0.7) 0%,
            rgba(10, 10, 10, 0) 60%
          );
          z-index: 3;
        }

        .landing-min-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 20;
          height: 68px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(to bottom, rgba(10, 10, 10, 0.8) 0%, transparent 100%);
        }

        .landing-nav-logo {
          font-family: var(--font-display);
          letter-spacing: 1.5px;
          font-size: 1.7rem;
          text-decoration: none;
        }

        .landing-logo-stream {
          color: var(--accent-red);
        }

        .landing-logo-flix {
          color: var(--text-primary);
        }

        .landing-nav-signin {
          min-height: 40px;
          padding: 0 16px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.55);
          color: var(--text-primary);
          background: rgba(0, 0, 0, 0.2);
          font-family: var(--font-body);
          font-size: 0.9rem;
          text-decoration: none;
        }

        .landing-fg {
          position: absolute;
          left: 6%;
          bottom: 18%;
          z-index: 10;
          width: min(580px, 88vw);
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }

        .slide-text-enter {
          animation: fadeUp 0.5s ease both;
        }

        .slide-delay-1 { animation-delay: 0.1s; }
        .slide-delay-2 { animation-delay: 0.2s; }
        .slide-delay-3 { animation-delay: 0.3s; }

        .landing-hero-logo {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-display);
          font-size: 42px;
          line-height: 1;
          letter-spacing: 1.5px;
        }

        .landing-hero-dot {
          color: var(--accent-red);
          width: 14px;
          height: 14px;
          transform: translateY(-1px);
        }

        .landing-slide-title {
          margin-top: 12px;
          margin-bottom: 0;
          color: #fff;
          font-family: var(--font-display);
          font-size: clamp(3rem, 6vw, 5.5rem);
          line-height: 0.95;
          text-shadow: 0 2px 20px rgba(0, 0, 0, 0.8);
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .landing-slide-tagline {
          margin-top: 10px;
          margin-bottom: 0;
          color: rgba(255, 255, 255, 0.85);
          font-family: var(--font-body);
          font-size: clamp(0.95rem, 1.8vw, 1.15rem);
          line-height: 1.4;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .landing-cta-row {
          margin-top: 20px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .landing-cta-btn {
          min-height: 50px;
          padding: 0 28px;
          border-radius: 4px;
          font-family: var(--font-display);
          font-size: 17px;
          letter-spacing: 1.5px;
          text-decoration: none;
        }

        .landing-cta-start {
          background: var(--accent-red);
          color: #fff;
        }

        .landing-cta-start:hover {
          background: #ff1a24;
          box-shadow: 0 0 24px rgba(229, 9, 20, 0.5);
        }

        .landing-cta-signin {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.4);
          color: #fff;
        }

        .landing-cta-signin:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .landing-genres {
          margin-top: 14px;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .landing-genre-chip {
          padding: 4px 10px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.3px;
          text-transform: uppercase;
        }

        .landing-dots {
          position: absolute;
          left: 6%;
          bottom: 10%;
          z-index: 11;
          display: flex;
          gap: 8px;
        }

        .landing-dot {
          width: 6px;
          height: 6px;
          border: 0;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          padding: 0;
          min-height: 6px;
          min-width: 6px;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .landing-dot.active {
          width: 24px;
          background: var(--accent-red);
        }

        .landing-progress-track {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          background: rgba(255, 255, 255, 0.15);
          z-index: 25;
        }

        .progress-active {
          display: block;
          height: 100%;
          background: var(--accent-red);
          animation: progressBar 5s linear forwards;
        }

        @media (max-width: 767px) {
          .landing-min-nav {
            padding: 0 5%;
          }

          .landing-nav-logo {
            font-size: 1.45rem;
          }

          .landing-fg {
            left: 5%;
            right: 5%;
            width: auto;
            bottom: 22%;
          }

          .landing-slide-title {
            font-size: clamp(2.2rem, 9vw, 3.5rem);
          }

          .landing-slide-tagline {
            display: none;
          }

          .landing-cta-row {
            flex-direction: column;
          }

          .landing-cta-btn {
            width: 100%;
          }

          .landing-genres .landing-genre-chip:nth-child(n + 3) {
            display: none;
          }

          .landing-dots {
            left: 50%;
            transform: translateX(-50%);
            bottom: 12%;
          }
        }
      `}</style>

      <div className="landing-bg-layer">
        {previousSlide && (
          <img
            src={getPoster(previousSlide.id, previousSlide.mediaType)}
            alt={previousSlide.title}
            className={`landing-bg-image prev ${isTransitioning ? 'fade-out' : ''}`}
            style={{ opacity: 1 }}
            onError={(event) => {
              event.currentTarget.classList.add('landing-bg-fallback');
            }}
          />
        )}

        <img
          src={getPoster(currentSlide.id, currentSlide.mediaType)}
          alt={currentSlide.title}
          className={`landing-bg-image current ${isTransitioning ? 'fade-in' : ''}`}
          onError={(event) => {
            event.currentTarget.classList.add('landing-bg-fallback');
          }}
        />

        <div className="landing-gradient-main" />
        <div className="landing-gradient-left" />
      </div>

      <header className="landing-min-nav">
        <Link to="/" className="landing-nav-logo" aria-label="Streamflix">
          <span className="landing-logo-stream">STREAM</span>
          <span className="landing-logo-flix">FLIX</span>
        </Link>
        <Link to="/login" className="landing-nav-signin">
          Sign In
        </Link>
      </header>

      <main className="landing-fg" key={currentIndex}>
        <div className="landing-hero-logo slide-text-enter">
          <span className="landing-logo-stream">STREAM</span>
          <span className="landing-logo-flix">FLIX</span>
          <Sparkles className="landing-hero-dot" />
        </div>

        <h1 className="landing-slide-title slide-text-enter">{currentSlide.title}</h1>

        <p className="landing-slide-tagline slide-text-enter slide-delay-1">{tagline}</p>

        <div className="landing-cta-row slide-text-enter slide-delay-2">
          <Link to="/signup" className="landing-cta-btn landing-cta-start">
            <Play className="icon-sm" />
            Start Watching
          </Link>
          <Link to="/login" className="landing-cta-btn landing-cta-signin">
            Sign In
          </Link>
        </div>

        <div className="landing-genres slide-text-enter slide-delay-3">
          {(currentSlide.genres || []).map((genre) => (
            <span key={genre} className="landing-genre-chip">
              {genre}
            </span>
          ))}
        </div>
      </main>

      <div className="landing-dots" role="tablist" aria-label="Slide indicators">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`landing-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => transitionTo(index)}
            aria-label={`Show ${slide.title}`}
          />
        ))}
      </div>

      <div className="landing-progress-track" aria-hidden="true">
        <span className="progress-active" key={currentIndex} />
      </div>
    </div>
  );
};

export default LandingPage;
