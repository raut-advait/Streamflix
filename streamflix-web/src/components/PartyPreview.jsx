import { Globe, Lock, Users } from 'lucide-react';
import { movies, series } from '../data/content';
import { useTMDB } from '../context/TMDBContext';
import './PartyPreview.css';

const PartyPreview = ({ formData }) => {
  const { getPoster } = useTMDB();
  const { title, contentId, contentType, date, time, privacy, maxAttendees } = formData;

  // Get content details
  const content = contentType === 'movie'
    ? movies.find(m => m.id === parseInt(contentId))
    : series.find(s => s.id === parseInt(contentId));

  const posterUrl = content
    ? getPoster(content.id, contentType === 'series' ? 'series' : 'movie')
    : getPoster(0, 'movie');

  const formatDate = () => {
    if (!date) return '—';
    const d = new Date(date);
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    return d.toLocaleDateString('en-IN', options);
  };

  const formatTime = () => {
    if (!time) return '—';
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${displayHour}:${minutes} ${ampm} IST`;
  };

  const getPrivacyIcon = () => {
    switch (privacy) {
      case 'PUBLIC':
        return <Globe className="icon-sm" />;
      case 'FRIENDS ONLY':
        return <Users className="icon-sm" />;
      case 'PRIVATE':
        return <Lock className="icon-sm" />;
      default:
        return <Globe className="icon-sm" />;
    }
  };

  return (
    <div className="party-preview-card">
      <div
        className="party-preview-bg"
        style={{
          backgroundImage: `url(${posterUrl})`,
        }}
      >
        <div className="party-preview-overlay"></div>
      </div>

      <div className="party-preview-content">
        {privacy && (
          <div className="party-preview-privacy">
            <span className="badge badge-outline icon-inline">
              {getPrivacyIcon()} {privacy}
            </span>
          </div>
        )}

        <div className="party-preview-info">
          <h3 className="party-preview-title">
            {title || 'Your Watch Party Title'}
          </h3>

          {content && (
            <p className="party-preview-movie">
              {content.title} ({content.year || content.years?.split('–')[0]})
            </p>
          )}

          <div className="party-preview-meta">
            <div className="party-preview-host">
              <div className="avatar-small">A</div>
              <span>Advait</span>
            </div>

            <div className="party-preview-date-time">
              <span className="mono">{formatDate()}</span>
              <span className="separator">•</span>
              <span className="mono">{formatTime()}</span>
            </div>

            {maxAttendees && (
              <div className="party-preview-attendees">
                <span className="mono">Max: {maxAttendees} attendees</span>
              </div>
            )}
          </div>

          <button className="btn-secondary" disabled style={{ cursor: 'not-allowed', opacity: 0.5 }}>
            Join Party
          </button>
        </div>
      </div>

      <div className="party-preview-label">
        <span className="mono">LIVE PREVIEW</span>
      </div>
    </div>
  );
};

export default PartyPreview;
