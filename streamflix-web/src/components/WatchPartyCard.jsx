import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CircleDot, Globe, Lock, UserRound, Users } from 'lucide-react';
import { movies, series } from '../data/content';
import { useTMDB } from '../context/TMDBContext';
import CountdownTimer from './CountdownTimer';
import './WatchPartyCard.css';

const WatchPartyCard = ({ party }) => {
  const [joined, setJoined] = useState(false);
  const navigate = useNavigate();
  const { getPoster } = useTMDB();

  const content =
    party.contentType === 'movie'
      ? movies.find((m) => m.id === party.contentId)
      : series.find((s) => s.id === party.contentId);

  const posterUrl = content
    ? getPoster(content.id, party.contentType === 'movie' ? 'movie' : 'series')
    : getPoster(0, 'movie');

  const formatDate = () => {
    const d = new Date(party.date);
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    return d.toLocaleDateString('en-IN', options);
  };

  const formatTime = () => {
    const [hours, minutes] = party.time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${displayHour}:${minutes} ${ampm} IST`;
  };

  const handleJoinClick = (e) => {
    e.stopPropagation();
    setJoined(!joined);
  };

  const handleCardClick = () => {
    navigate(`/watch-parties/${party.id}`);
  };

  const getPrivacyIcon = () => {
    switch (party.privacy) {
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

  // Check if party is starting soon (less than 1 hour)
  const isStartingSoon = () => {
    const target = new Date(`${party.date}T${party.time}:00`);
    const now = new Date();
    const diff = target - now;
    const hours = diff / (1000 * 60 * 60);
    return hours > 0 && hours < 1;
  };

  return (
    <div className="watch-party-card" onClick={handleCardClick}>
      <div
        className="watch-party-bg"
        style={{
          backgroundImage: `url(${posterUrl})`,
        }}
      >
        <div className="watch-party-overlay"></div>
      </div>

      <div className="watch-party-content">
        {isStartingSoon() && (
          <div className="starting-soon-badge pulse">
            <CircleDot className="icon-sm" />
            Starting Soon
          </div>
        )}

        <div className="watch-party-privacy">
          <span className="badge badge-outline icon-inline">
            {getPrivacyIcon()} {party.privacy}
          </span>
        </div>

        <div className="watch-party-info">
          <h3 className="watch-party-title">{party.title}</h3>

          {content && (
            <p className="watch-party-movie">
              {content.title} ({content.year || content.years?.split('–')[0]})
            </p>
          )}

          <div className="watch-party-meta">
            <div className="watch-party-host">
              <div className="avatar-tiny">{party.host[0]}</div>
              <span>{party.host}</span>
            </div>

            <div className="watch-party-datetime">
              <span className="mono">{formatDate()}</span>
              <span className="separator">•</span>
              <span className="mono">{formatTime()}</span>
            </div>

            <div className="watch-party-attendees">
              <div className="avatar-stack">
                <div className="avatar-tiny"><UserRound className="icon-sm" /></div>
                <div className="avatar-tiny"><UserRound className="icon-sm" /></div>
                <div className="avatar-tiny"><UserRound className="icon-sm" /></div>
              </div>
              <span className="attendees-count">
                +{party.attendees} joining
              </span>
            </div>
          </div>

          {content && (
            <div className="watch-party-genres-tags">
              {content.genres.slice(0, 2).map((genre, index) => (
                <span key={index} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>
          )}

          <button
            className={`btn-join ${joined ? 'joined' : ''}`}
            onClick={handleJoinClick}
          >
            {joined ? <><Check className="icon-sm" /> Joined</> : 'Join Party'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatchPartyCard;
