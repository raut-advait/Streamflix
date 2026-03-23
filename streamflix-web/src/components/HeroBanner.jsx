import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PartyPopper, Play, Plus, Star } from 'lucide-react';
import { useTMDB } from '../context/TMDBContext';
import { showPlaybackUnavailableMessage } from '../utils/playbackNotice';
import './HeroBanner.css';

const HeroBanner = ({ featuredContent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const { getBackdrop } = useTMDB();

  const current = featuredContent[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredContent.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredContent.length]);

  const handlePlayClick = () => {
    showPlaybackUnavailableMessage();
  };

  const handleWatchPartyClick = () => {
    navigate('/watch-parties/create', { state: { contentId: current.id, contentType: current.type } });
  };

  const handleWatchlistClick = () => {
    // Placeholder for watchlist functionality
    alert('Added to Watchlist!');
  };

  const backdropUrl = getBackdrop(current.id, current.type || 'movie');

  return (
    <div className="hero-banner">
      <div
        className="hero-backdrop"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      >
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-info">
          <h1 className="hero-title">{current.title}</h1>

          {current.tagline && (
            <p className="hero-tagline">{current.tagline}</p>
          )}

          <div className="hero-meta">
            <span className="hero-rating icon-inline">
              <Star className="icon-sm" /> {current.rating}/10
            </span>
            <span className="hero-separator">•</span>
            <span className="hero-runtime mono">
              {current.runtime || `${current.seasons} Seasons`}
            </span>
            <span className="hero-separator">•</span>
            <span className="hero-year mono">{current.year || current.years?.split('–')[0]}</span>
          </div>

          <div className="hero-genres">
            {current.genres.map((genre, index) => (
              <span key={index} className="genre-chip">
                {genre}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={handlePlayClick}>
              <Play className="icon-sm" />
              Play
            </button>
            <button className="btn-secondary" onClick={handleWatchlistClick}>
              <Plus className="icon-sm" />
              Watchlist
            </button>
            <button
              className="btn-primary hero-party-btn"
              onClick={handleWatchPartyClick}
            >
              <PartyPopper className="icon-sm" />
              Create Watch Party
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="hero-dots">
        {featuredContent.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
