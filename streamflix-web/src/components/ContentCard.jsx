import { useNavigate } from 'react-router-dom';
import { PartyPopper, Play, Star } from 'lucide-react';
import { useTMDB } from '../context/TMDBContext';
import TMDBImage from './TMDBImage';
import { showPlaybackUnavailableMessage } from '../utils/playbackNotice';
import './ContentCard.css';

const ContentCard = ({ content, type }) => {
  const navigate = useNavigate();
  const { getPoster } = useTMDB();

  const contentType =
    type === 'movie' || type === 'series'
      ? type
      : content.seasons
        ? 'series'
        : 'movie';

  const posterUrl = getPoster(content.id, contentType);

  const handleClick = () => {
    if (contentType === 'movie') {
      navigate(`/movie/${content.id}`);
    } else {
      navigate(`/series/${content.id}`);
    }
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    showPlaybackUnavailableMessage();
  };

  const handleWatchPartyClick = (e) => {
    e.stopPropagation();
    navigate('/watch-parties/create', {
      state: { contentId: content.id, contentType }
    });
  };

  return (
    <div className="content-card" onClick={handleClick}>
      <div className="content-card-poster">
        <TMDBImage
          src={posterUrl}
          type="poster"
          alt={content.title}
          style={{ width: '100%', height: '100%' }}
        />
        <div className="content-card-overlay">
          <div className="content-card-info">
            <h4 className="content-card-title">{content.title}</h4>
            <div className="content-card-meta">
              <span className="rating icon-inline"><Star className="icon-sm" /> {content.rating}</span>
              <span className="year mono">{content.year || content.years?.split('–')[0]}</span>
            </div>
            <div className="content-card-genres">
              {content.genres.slice(0, 2).map((genre, index) => (
                <span key={index} className="badge badge-outline">
                  {genre}
                </span>
              ))}
            </div>
            <div className="content-card-actions">
              <button className="btn-ghost btn-small" onClick={handlePlayClick}>
                <Play className="icon-sm" />
                Play
              </button>
              <button
                className="btn-ghost btn-small"
                onClick={handleWatchPartyClick}
              >
                <PartyPopper className="icon-sm" />
                Party
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
