import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import WatchPartyCard from '../components/WatchPartyCard';
import { getWatchParties, movies, series } from '../data/content';
import './WatchParties.css';

const WatchParties = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Parties');
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedDate, setSelectedDate] = useState('All');
  const [selectedPrivacy, setSelectedPrivacy] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const genres = ['Action', 'Comedy', 'Thriller', 'Horror', 'Romance', 'Sci-Fi', 'Drama'];
  const tabs = ['All Parties', 'Friends\' Parties', 'Public', 'Starting Soon', 'By Genre'];
  const allWatchParties = getWatchParties();

  const toggleGenre = (genre) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const getPartyStatus = (party) => {
    const target = new Date(`${party.date}T${party.time}:00`);
    const now = new Date();
    const diff = target - now;
    const hours = diff / (1000 * 60 * 60);

    if (diff <= 0) return 'ongoing';
    if (hours < 1) return 'starting-soon';
    return 'scheduled';
  };

  const filteredParties = useMemo(() => {
    let filtered = [...allWatchParties];

    // Tab filtering
    if (activeTab === 'Public') {
      filtered = filtered.filter(p => p.privacy === 'PUBLIC');
    } else if (activeTab === 'Friends\' Parties') {
      filtered = filtered.filter(p => p.privacy === 'FRIENDS ONLY');
    } else if (activeTab === 'Starting Soon') {
      filtered = filtered.filter(p => getPartyStatus(p) === 'starting-soon');
    }

    // Privacy filter
    if (selectedPrivacy !== 'All') {
      if (selectedPrivacy === 'Friends Only') {
        filtered = filtered.filter(p => p.privacy === 'FRIENDS ONLY');
      } else {
        filtered = filtered.filter(p => p.privacy === selectedPrivacy.toUpperCase());
      }
    }

    // Status filter
    if (selectedStatus !== 'All') {
      filtered = filtered.filter(p => {
        const status = getPartyStatus(p);
        return status === selectedStatus.toLowerCase().replace(' ', '-');
      });
    }

    // Date filter
    if (selectedDate !== 'All') {
      const now = new Date();
      filtered = filtered.filter(p => {
        const partyDate = new Date(p.date);

        if (selectedDate === 'Today') {
          return partyDate.toDateString() === now.toDateString();
        } else if (selectedDate === 'This Weekend') {
          const dayOfWeek = partyDate.getDay();
          return dayOfWeek === 0 || dayOfWeek === 6;
        } else if (selectedDate === 'This Week') {
          const weekFromNow = new Date();
          weekFromNow.setDate(now.getDate() + 7);
          return partyDate >= now && partyDate <= weekFromNow;
        }
        return true;
      });
    }

    // Genre filter
    if (selectedGenres.length > 0) {
      filtered = filtered.filter((party) => {
        const content =
          party.contentType === 'movie'
            ? movies.find((movie) => movie.id === party.contentId)
            : series.find((show) => show.id === party.contentId);

        if (!content || !Array.isArray(content.genres)) return false;
        return selectedGenres.some((genre) => content.genres.includes(genre));
      });
    }

    return filtered;
  }, [activeTab, allWatchParties, selectedGenres, selectedPrivacy, selectedStatus, selectedDate]);

  const activeFilterCount =
    selectedGenres.length +
    (selectedDate !== 'All' ? 1 : 0) +
    (selectedPrivacy !== 'All' ? 1 : 0) +
    (selectedStatus !== 'All' ? 1 : 0);

  return (
    <div className="watch-parties-page page-transition">
      {/* Hero Header */}
      <div className="watch-parties-hero">
        <div className="watch-parties-hero-content">
          <h1 className="watch-parties-hero-title">WATCH TOGETHER, ANYWHERE</h1>
          <p className="watch-parties-hero-subtitle">
            Create or join a Watch Party and enjoy movies with friends in real-time
          </p>
          <button
            className="btn-create-party"
            onClick={() => navigate('/watch-parties/create')}
          >
            + Create New Watch Party
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="watch-parties-content">
        <div className="filters-toolbar">
          <button
            className="btn-toggle-filters"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-expanded={showFilters}
            aria-controls="watch-party-filters"
          >
            <SlidersHorizontal className="icon-sm" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
            {activeFilterCount > 0 && <span className="filters-count">{activeFilterCount}</span>}
          </button>
        </div>

        <div className="watch-parties-layout">
          {/* Filters Sidebar */}
          <aside
            id="watch-party-filters"
            className={`filters-sidebar ${showFilters ? 'open' : ''}`}
          >
            <div className="filters-header-row">
              <h3 className="filters-title">FILTERS</h3>
              <button
                type="button"
                className="filters-close-btn"
                onClick={() => setShowFilters(false)}
                aria-label="Close filters"
              >
                <X className="icon-sm" />
              </button>
            </div>

            {/* Genre Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title mono">Genre</h4>
              <div className="filter-checkboxes">
                {genres.map((genre) => (
                  <label key={genre} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedGenres.includes(genre)}
                      onChange={() => toggleGenre(genre)}
                    />
                    <span>{genre}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Date Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title mono">Date</h4>
              <div className="filter-radios">
                {['All', 'Today', 'This Weekend', 'This Week'].map((option) => (
                  <label key={option} className="radio-label">
                    <input
                      type="radio"
                      name="date"
                      checked={selectedDate === option}
                      onChange={() => setSelectedDate(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Privacy Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title mono">Privacy</h4>
              <div className="filter-radios">
                {['All', 'Public', 'Friends Only'].map((option) => (
                  <label key={option} className="radio-label">
                    <input
                      type="radio"
                      name="privacy"
                      checked={selectedPrivacy === option}
                      onChange={() => setSelectedPrivacy(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Status Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title mono">Status</h4>
              <div className="filter-radios">
                {['All', 'Starting Soon', 'Ongoing', 'Scheduled'].map((option) => (
                  <label key={option} className="radio-label">
                    <input
                      type="radio"
                      name="status"
                      checked={selectedStatus === option}
                      onChange={() => setSelectedStatus(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <button
              className="btn-clear-filters"
              onClick={() => {
                setSelectedGenres([]);
                setSelectedDate('All');
                setSelectedPrivacy('All');
                setSelectedStatus('All');
                setActiveTab('All Parties');
              }}
            >
              Clear All Filters
            </button>
          </aside>

          {/* Parties Grid */}
          <main className="parties-main">
            {/* Discovery Tabs */}
            <div className="discovery-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`discovery-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Results Count */}
            <div className="parties-count">
              <p className="mono">
                {filteredParties.length} part{filteredParties.length !== 1 ? 'ies' : 'y'} found
              </p>
            </div>

            {/* Parties Grid */}
            <div className="parties-grid">
              {filteredParties.length > 0 ? (
                filteredParties.map((party) => (
                  <WatchPartyCard key={party.id} party={party} />
                ))
              ) : (
                <div className="no-parties">
                  <p>No watch parties found with the selected filters.</p>
                  <button
                    className="btn-primary"
                    onClick={() => navigate('/watch-parties/create')}
                  >
                    Create Your Own Party
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default WatchParties;
