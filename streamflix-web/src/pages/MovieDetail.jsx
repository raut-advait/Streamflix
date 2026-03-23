import { useParams, useNavigate } from 'react-router-dom';
import { Check, PartyPopper, Play, Plus, Star } from 'lucide-react';
import { getWatchParties, movies } from '../data/content';
import { useTMDB } from '../context/TMDBContext';
import WatchPartyCard from '../components/WatchPartyCard';
import ContentCard from '../components/ContentCard';
import TMDBImage from '../components/TMDBImage';
import { showPlaybackUnavailableMessage } from '../utils/playbackNotice';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPoster, getBackdrop } = useTMDB();
  const [addedToWatchlist, setAddedToWatchlist] = useState(false);

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="not-found">
        <h2>Movie not found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  const posterUrl = getPoster(movie.id, 'movie');
  const backdropUrl = getBackdrop(movie.id, 'movie');
  const watchParties = getWatchParties();

  // Find watch parties for this movie
  const movieParties = watchParties.filter(
    (wp) => wp.contentType === 'movie' && wp.contentId === movie.id
  );

  // Similar movies (same genre, different movie)
  const similarMovies = movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 6);

  const handleWatchlistClick = () => {
    setAddedToWatchlist(!addedToWatchlist);
  };

  const handleCreatePartyClick = () => {
    navigate('/watch-parties/create', {
      state: { contentId: movie.id, contentType: 'movie' }
    });
  };

  return (
    <div className="movie-detail-page page-transition">
      {/* Backdrop Header */}
      <div className="detail-backdrop">
        <TMDBImage
          src={backdropUrl}
          type="backdrop"
          alt={`${movie.title} backdrop`}
          className="detail-backdrop-media"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="detail-backdrop-overlay"></div>
      </div>

      <div className="detail-container">
        <div className="detail-layout">
          {/* Left Sidebar */}
          <aside className="detail-sidebar">
            <div className="detail-poster">
              <TMDBImage
                src={posterUrl}
                type="poster"
                alt={movie.title}
                className="detail-poster-media"
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            <div className="detail-meta-sidebar">
              <div className="detail-rating-box">
                <div className="rating-score">
                  <Star className="icon-md" /> {movie.rating}
                  <span>/10</span>
                </div>
                <div className="rating-votes mono">{movie.votes} votes</div>
              </div>

              <div className="meta-items">
                <div className="meta-item">
                  <span className="meta-label mono">Genres</span>
                  <div className="genre-chips-list">
                    {movie.genres.map((genre, index) => (
                      <span key={index} className="genre-chip">
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Runtime</span>
                  <span className="meta-value">{movie.runtime}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Year</span>
                  <span className="meta-value">{movie.year}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Language</span>
                  <span className="meta-value">{movie.language}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Director</span>
                  <span className="meta-value">{movie.director}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Cast</span>
                  <span className="meta-value">{movie.cast.join(', ')}</span>
                </div>
              </div>

              <button
                className={`btn-watchlist ${addedToWatchlist ? 'added' : ''}`}
                onClick={handleWatchlistClick}
              >
                {addedToWatchlist ? <><Check className="icon-sm" /> In Watchlist</> : <><Plus className="icon-sm" /> Add to Watchlist</>}
              </button>
            </div>
          </aside>

          {/* Right Content */}
          <main className="detail-main">
            <h1 className="detail-title">{movie.title}</h1>

            {movie.tagline && (
              <p className="detail-tagline">{movie.tagline}</p>
            )}

            <p className="detail-description">{movie.description}</p>

            <div className="detail-actions">
              <button
                className="btn-primary"
                onClick={showPlaybackUnavailableMessage}
              >
                <Play className="icon-sm" />
                Play — Video Coming Soon
              </button>
              <button
                className="btn-primary"
                onClick={handleCreatePartyClick}
              >
                <PartyPopper className="icon-sm" />
                Create Watch Party for this
              </button>
            </div>

            {/* Where to Watch */}
            <div className="where-to-watch">
              <h3 className="section-subtitle">Where to Watch</h3>
              <div className="streaming-badge">
                <span className="badge badge-red">STREAMFLIX</span>
                <span className="plan-required mono">
                  {movie.plan_required} Plan Required
                </span>
              </div>
            </div>

            {/* Active Watch Parties */}
            {movieParties.length > 0 && (
              <div className="detail-parties-section">
                <h3 className="section-subtitle">Active Watch Parties</h3>
                <div className="detail-parties-grid">
                  {movieParties.slice(0, 3).map((party) => (
                    <WatchPartyCard key={party.id} party={party} />
                  ))}
                </div>
              </div>
            )}

            {/* Similar Movies */}
            {similarMovies.length > 0 && (
              <div className="similar-section">
                <h3 className="section-subtitle">Similar Movies</h3>
                <div className="similar-scroll">
                  <div className="similar-items">
                    {similarMovies.map((similar) => (
                      <ContentCard
                        key={similar.id}
                        content={similar}
                        type="movie"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
