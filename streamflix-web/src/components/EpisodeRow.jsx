import { Play } from 'lucide-react';
import './EpisodeRow.css';

const EpisodeRow = ({ episode, onPlayClick }) => {
  return (
    <div className="episode-row">
      <div className="episode-thumbnail">
        <div className="episode-thumbnail-placeholder">
          <span>E{episode.ep}</span>
        </div>
      </div>

      <div className="episode-info">
        <div className="episode-header">
          <h4 className="episode-title">
            {episode.ep}. {episode.title}
          </h4>
          <span className="episode-duration mono">{episode.duration}</span>
        </div>
        <p className="episode-synopsis">{episode.synopsis}</p>
      </div>

      <button
        className="episode-play-btn"
        onClick={() => onPlayClick(episode)}
        title="Play Episode"
      >
        <Play className="icon-sm" />
      </button>
    </div>
  );
};

export default EpisodeRow;
