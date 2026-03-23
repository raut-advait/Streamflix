import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, PartyPopper, Play, Plus, Star } from 'lucide-react';
import { getWatchParties, series } from '../data/content';
import { useTMDB } from '../context/TMDBContext';
import WatchPartyCard from '../components/WatchPartyCard';
import EpisodeRow from '../components/EpisodeRow';
import ContentCard from '../components/ContentCard';
import TMDBImage from '../components/TMDBImage';
import { showPlaybackUnavailableMessage } from '../utils/playbackNotice';
import './SeriesDetail.css';

const SeriesDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPoster, getBackdrop } = useTMDB();
  const [addedToWatchlist, setAddedToWatchlist] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);

  const show = series.find((s) => s.id === parseInt(id));

  if (!show) {
    return (
      <div className="not-found">
        <h2>Series not found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  const posterUrl = getPoster(show.id, 'series');
  const backdropUrl = getBackdrop(show.id, 'series');
  const watchParties = getWatchParties();

  // Find watch parties for this series
  const seriesParties = watchParties.filter(
    (wp) => wp.contentType === 'series' && wp.contentId === show.id
  );

  // Similar series (same genre, different series)
  const similarSeries = series
    .filter((s) => s.id !== show.id && s.genres.some((g) => show.genres.includes(g)))
    .slice(0, 6);

  // Get episodes for selected season
  const episodes = show.episodeData?.[selectedSeason] || [];

  const handleWatchlistClick = () => {
    setAddedToWatchlist(!addedToWatchlist);
  };

  const handleCreatePartyClick = () => {
    navigate('/watch-parties/create', {
      state: { contentId: show.id, contentType: 'series' }
    });
  };

  const handleEpisodePlay = (episode) => {
    showPlaybackUnavailableMessage();
  };

  return (
    <div className="series-detail-page page-transition">
      {/* Backdrop Header */}
      <div className="detail-backdrop">
        <TMDBImage
          src={backdropUrl}
          type="backdrop"
          alt={`${show.title} backdrop`}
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
                alt={show.title}
                className="detail-poster-media"
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            <div className="detail-meta-sidebar">
              <div className="detail-rating-box">
                <div className="rating-score">
                  <Star className="icon-md" /> {show.rating}
                  <span>/10</span>
                </div>
                <div className="rating-votes mono">{show.votes} votes</div>
              </div>

              <div className="meta-items">
                <div className="meta-item">
                  <span className="meta-label mono">Genres</span>
                  <div className="genre-chips-list">
                    {show.genres.map((genre, index) => (
                      <span key={index} className="genre-chip">
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Seasons</span>
                  <span className="meta-value">{show.seasons} Seasons</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Years</span>
                  <span className="meta-value">{show.years}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Language</span>
                  <span className="meta-value">{show.language}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Creator</span>
                  <span className="meta-value">{show.creator}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label mono">Cast</span>
                  <span className="meta-value">{show.cast.join(', ')}</span>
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
            <h1 className="detail-title">{show.title}</h1>

            {show.tagline && (
              <p className="detail-tagline">{show.tagline}</p>
            )}

            <p className="detail-description">{show.description}</p>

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
                  {show.plan_required} Plan Required
                </span>
              </div>
            </div>

            {/* Episodes Section */}
            <div className="episodes-section">
              <div className="episodes-header">
                <h3 className="section-subtitle">Episodes</h3>
                <div className="season-selector">
                  <label htmlFor="season-select" className="mono">Season:</label>
                  <select
                    id="season-select"
                    value={selectedSeason}
                    onChange={(e) => setSelectedSeason(parseInt(e.target.value))}
                    className="season-select"
                  >
                    {Array.from({ length: show.seasons }, (_, i) => i + 1).map((seasonNum) => (
                      <option key={seasonNum} value={seasonNum}>
                        Season {seasonNum}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="episodes-list">
                {episodes.length > 0 ? (
                  episodes.map((episode) => (
                    <EpisodeRow
                      key={episode.ep}
                      episode={episode}
                      onPlayClick={handleEpisodePlay}
                    />
                  ))
                ) : (
                  <p className="no-episodes">
                    Episodes for Season {selectedSeason} will be available soon.
                  </p>
                )}
              </div>
            </div>

            {/* Active Watch Parties */}
            {seriesParties.length > 0 && (
              <div className="detail-parties-section">
                <h3 className="section-subtitle">Active Watch Parties</h3>
                <div className="detail-parties-grid">
                  {seriesParties.slice(0, 3).map((party) => (
                    <WatchPartyCard key={party.id} party={party} />
                  ))}
                </div>
              </div>
            )}

            {/* Similar Series */}
            {similarSeries.length > 0 && (
              <div className="similar-section">
                <h3 className="section-subtitle">Similar Series</h3>
                <div className="similar-scroll">
                  <div className="similar-items">
                    {similarSeries.map((similar) => (
                      <ContentCard
                        key={similar.id}
                        content={similar}
                        type="series"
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

export default SeriesDetail;
