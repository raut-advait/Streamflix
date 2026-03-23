import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import ContentCard from '../components/ContentCard';
import { movies, series, getAllContent } from '../data/content';
import './Browse.css';

const Browse = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // All, Movies, Series
  const [sortBy, setSortBy] = useState('Trending'); // Trending, Rating, Year, A-Z

  // Get all content based on filter
  const allContent = useMemo(() => {
    if (filterType === 'Movies') return movies.map(m => ({ ...m, type: 'movie' }));
    if (filterType === 'Series') return series.map(s => ({ ...s, type: 'series' }));
    return [
      ...movies.map(m => ({ ...m, type: 'movie' })),
      ...series.map(s => ({ ...s, type: 'series' }))
    ];
  }, [filterType]);

  // Filter and sort content
  const filteredContent = useMemo(() => {
    let filtered = allContent;

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered = [...filtered];
    switch (sortBy) {
      case 'Rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'Year':
        const getYear = (item) => parseInt(item.year || item.years?.split('–')[0] || 0);
        filtered.sort((a, b) => getYear(b) - getYear(a));
        break;
      case 'A–Z':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Trending - default order
        break;
    }

    return filtered;
  }, [allContent, searchQuery, sortBy]);

  return (
    <div className="browse-page page-transition">
      <div className="browse-header">
        <h1 className="browse-title">Browse</h1>

        <div className="browse-controls">
          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search movies, series..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <span className="search-icon"><Search className="icon-sm" /></span>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {['All', 'Movies', 'Series'].map((tab) => (
              <button
                key={tab}
                className={`filter-tab ${filterType === tab ? 'active' : ''}`}
                onClick={() => setFilterType(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="sort-dropdown">
            <label htmlFor="sort-select" className="mono">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="Trending">Trending</option>
              <option value="Rating">Rating</option>
              <option value="Year">Year</option>
              <option value="A–Z">A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="browse-results-info">
        <p className="mono">
          {filteredContent.length} result{filteredContent.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Content Grid */}
      <div className="browse-grid">
        {filteredContent.length > 0 ? (
          filteredContent.map((item) => (
            <ContentCard
              key={`${item.type}-${item.id}`}
              content={item}
              type={item.type}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No results found for "{searchQuery}"</p>
            <button
              className="btn-secondary"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
