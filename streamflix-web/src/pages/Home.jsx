import { PartyPopper } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import WatchPartyCard from '../components/WatchPartyCard';
import { getWatchParties, movies, series } from '../data/content';
import './Home.css';

const Home = () => {
  // Featured content for hero banner (3 items rotating)
  const featuredContent = [
    { ...movies[0], type: 'movie' }, // Extraction 2
    { ...series[0], type: 'series' }, // Stranger Things
    { ...movies[6], type: 'movie' }, // Glass Onion
  ];

  // Content sections
  const actionMovies = movies.filter(m => m.genres.includes('Action'));
  const topRatedMovies = movies.filter(m => m.rating >= 7.0).slice(0, 6);
  const trendingSeries = series.slice(0, 5);
  const newContent = [...movies.slice(0, 3), ...series.slice(0, 2)];
  const watchParties = getWatchParties();

  return (
    <div className="home-page page-transition">
      <HeroBanner
        featuredContent={featuredContent}
      />

      <div className="home-content">
        {/* Active Watch Parties Section */}
        <section className="watch-parties-section">
          <h2 className="section-header icon-inline"><PartyPopper className="icon-md" /> Active Watch Parties</h2>
          <div className="watch-parties-grid">
            {watchParties.map((party) => (
              <WatchPartyCard key={party.id} party={party} />
            ))}
          </div>
        </section>

        {/* Content Rows */}
        <ContentRow
          title="Continue Watching"
          items={movies.slice(3, 9)}
          type="movie"
        />

        <ContentRow
          title="Trending Now"
          items={newContent}
          type="mixed"
        />

        <ContentRow
          title="New on Streamflix"
          items={movies.slice(0, 6)}
          type="movie"
        />

        <ContentRow
          title="Action & Adventure"
          items={actionMovies}
          type="movie"
        />

        <ContentRow
          title="Top Rated in India"
          items={topRatedMovies}
          type="movie"
        />

        <ContentRow
          title="Trending Series"
          items={trendingSeries}
          type="series"
        />
      </div>
    </div>
  );
};

export default Home;
