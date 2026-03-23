import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, Globe, Lock, MessageCircle, Star, Users } from 'lucide-react';
import { getWatchPartyById, movies, series } from '../data/content';
import { useTMDB } from '../context/TMDBContext';
import CountdownTimer from '../components/CountdownTimer';
import './WatchPartyDetail.css';

const WatchPartyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBackdrop, getPoster } = useTMDB();
  const [joined, setJoined] = useState(false);
  const [copied, setCopied] = useState(false);

  const party = getWatchPartyById(id);

  if (!party) {
    return (
      <div className="not-found">
        <h2>Watch Party not found</h2>
        <button className="btn-primary" onClick={() => navigate('/watch-parties')}>
          Browse Watch Parties
        </button>
      </div>
    );
  }

  const content = party.contentType === 'movie'
    ? movies.find(m => m.id === party.contentId)
    : series.find(s => s.id === party.contentId);

  if (!content) {
    return <div className="not-found"><h2>Content not found</h2></div>;
  }

  const contentType = party.contentType === 'series' ? 'series' : 'movie';
  const backdropUrl = getBackdrop(content.id, contentType);
  const posterUrl = getPoster(content.id, contentType);

  const formatDate = () => {
    const d = new Date(party.date);
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return d.toLocaleDateString('en-IN', options);
  };

  const formatTime = () => {
    const [hours, minutes] = party.time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${displayHour}:${minutes} ${ampm} IST`;
  };

  const handleJoinToggle = () => {
    setJoined(!joined);
  };

  const handleShareClick = () => {
    const link = window.location.href;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const getPrivacyIcon = () => {
    switch (party.privacy) {
      case 'PUBLIC': return <Globe className="icon-sm" />;
      case 'FRIENDS ONLY': return <Users className="icon-sm" />;
      case 'PRIVATE': return <Lock className="icon-sm" />;
      default: return <Globe className="icon-sm" />;
    }
  };

  // Mock attendees
  const mockAttendees = Array.from({ length: Math.min(party.attendees, 12) }, (_, i) => ({
    id: i,
    name: `User ${i + 1}`,
    initial: String.fromCharCode(65 + (i % 26))
  }));

  return (
    <div className="party-detail-page page-transition">
      {/* Hero Backdrop */}
      <div
        className="party-hero-backdrop"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      >
        <div className="party-hero-overlay"></div>
        <div className="party-hero-content">
          <h1 className="party-hero-title">{party.title}</h1>
          <CountdownTimer targetDate={party.date} targetTime={party.time} />
        </div>
      </div>

      <div className="party-detail-container">
        <div className="party-detail-layout">
          {/* Main Content */}
          <main className="party-detail-main">
            {/* Party Info Card */}
            <div className="party-info-card">
              <div className="party-info-header">
                <h2 className="section-subtitle">Party Details</h2>
                <span className="badge badge-outline icon-inline">
                  {getPrivacyIcon()} {party.privacy}
                </span>
              </div>

              <div className="party-info-grid">
                <div className="info-item">
                  <span className="info-label mono">Host</span>
                  <div className="info-value host-info">
                    <div className="avatar-med">{party.host[0]}</div>
                    <span>{party.host}</span>
                  </div>
                </div>

                <div className="info-item">
                  <span className="info-label mono">Date & Time</span>
                  <div className="info-value">
                    <span>{formatDate()}</span>
                    <span className="mono">{formatTime()}</span>
                  </div>
                </div>

                <div className="info-item">
                  <span className="info-label mono">Attendees</span>
                  <div className="info-value">
                    <span>{party.attendees} people joining</span>
                    {party.maxAttendees && (
                      <span className="mono">Max: {party.maxAttendees}</span>
                    )}
                  </div>
                </div>
              </div>

              {party.description && (
                <div className="party-description">
                  <p>{party.description}</p>
                </div>
              )}

              <div className="party-actions">
                <button
                  className={`btn-join-large ${joined ? 'joined' : ''}`}
                  onClick={handleJoinToggle}
                >
                  {joined ? <><Check className="icon-sm" /> Joined</> : 'Join Party'}
                </button>
                <button
                  className="btn-share"
                  onClick={handleShareClick}
                >
                  {copied ? 'Copied!' : 'Share Party'}
                </button>
              </div>
            </div>

            {/* Attendees Grid */}
            <div className="attendees-section">
              <h3 className="section-subtitle">Attendees ({party.attendees})</h3>
              <div className="attendees-grid">
                {mockAttendees.map((attendee) => (
                  <div key={attendee.id} className="attendee-item">
                    <div className="avatar-med">{attendee.initial}</div>
                    <span className="attendee-name">{attendee.name}</span>
                  </div>
                ))}
                {party.attendees > 12 && (
                  <div className="attendee-item">
                    <div className="avatar-med more">+{party.attendees - 12}</div>
                    <span className="attendee-name">more</span>
                  </div>
                )}
              </div>
            </div>

            {/* Chat Placeholder */}
            <div className="chat-placeholder">
              <h3 className="section-subtitle">Live Chat</h3>
              <div className="chat-empty">
                <p className="icon-inline"><MessageCircle className="icon-sm" /> Live chat will be available when the party starts</p>
                <p className="chat-hint">
                  Come back at {formatTime()} to join the conversation!
                </p>
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="party-detail-sidebar">
            {/* Movie Info Card */}
            <div className="movie-info-card">
              <img
                src={posterUrl}
                alt={content.title}
                className="movie-poster"
              />
              <div className="movie-info">
                <h3 className="movie-title">{content.title}</h3>
                <p className="movie-year mono">
                  {content.year || content.years}
                </p>
                <div className="movie-rating icon-inline">
                  <Star className="icon-sm" /> {content.rating}/10
                </div>
                <div className="movie-genres">
                  {content.genres.map((genre, index) => (
                    <span key={index} className="genre-chip">
                      {genre}
                    </span>
                  ))}
                </div>
                <p className="movie-description">
                  {content.description}
                </p>
                <button
                  className="btn-view-details"
                  onClick={() => navigate(`/${party.contentType}/${content.id}`)}
                >
                  View Full Details
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default WatchPartyDetail;
