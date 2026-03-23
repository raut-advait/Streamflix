import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, LogOut, PartyPopper, Settings } from 'lucide-react';
import { getWatchParties, movies, series } from '../data/content';
import ContentCard from '../components/ContentCard';
import WatchPartyCard from '../components/WatchPartyCard';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('created'); // created | joined

  const profile = {
    name: user?.fullName || 'User',
    email: user?.email || 'Not provided',
    plan: user?.plan || 'Basic Plan',
    memberSince: user?.memberSince || 'Recently',
  };

  // Mock watchlist (first 6 items for demo)
  const watchlist = [...movies.slice(0, 3), ...series.slice(0, 3)];
  const watchParties = getWatchParties();

  // Mock user's watch parties
  const createdParties = watchParties.slice(0, 2);
  const joinedParties = watchParties.slice(2, 4);

  const displayedParties = activeTab === 'created' ? createdParties : joinedParties;

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <div className="profile-page page-transition">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{profile.name}</h1>
            <p className="profile-email mono">{profile.email}</p>
            <div className="profile-badges">
              <span className="badge badge-red">{profile.plan}</span>
              <span className="badge badge-outline mono">
                Member since {profile.memberSince}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button
            className="action-btn"
            onClick={() => navigate('/subscriptions')}
          >
            <CreditCard className="action-icon" />
            <span>Manage Subscription</span>
          </button>
          <button
            className="action-btn"
            onClick={() => navigate('/watch-parties/create')}
          >
            <PartyPopper className="action-icon" />
            <span>Create Watch Party</span>
          </button>
          <button className="action-btn">
            <Settings className="action-icon" />
            <span>Settings</span>
          </button>
          <button className="action-btn logout-btn" onClick={handleLogout}>
            <LogOut className="action-icon" />
            <span>Logout</span>
          </button>
        </div>

        {/* My Watch Parties Section */}
        <div className="profile-section">
          <h2 className="section-header">My Watch Parties</h2>

          <div className="parties-tabs">
            <button
              className={`parties-tab ${activeTab === 'created' ? 'active' : ''}`}
              onClick={() => setActiveTab('created')}
            >
              Created ({createdParties.length})
            </button>
            <button
              className={`parties-tab ${activeTab === 'joined' ? 'active' : ''}`}
              onClick={() => setActiveTab('joined')}
            >
              Joined ({joinedParties.length})
            </button>
          </div>

          <div className="parties-grid-small">
            {displayedParties.length > 0 ? (
              displayedParties.map((party) => (
                <WatchPartyCard key={party.id} party={party} />
              ))
            ) : (
              <div className="empty-state">
                <p>No watch parties {activeTab} yet.</p>
                <button
                  className="btn-primary"
                  onClick={() => navigate('/watch-parties/create')}
                >
                  Create Your First Party
                </button>
              </div>
            )}
          </div>
        </div>

        {/* My Watchlist Section */}
        <div className="profile-section">
          <h2 className="section-header">My Watchlist</h2>

          {watchlist.length > 0 ? (
            <div className="watchlist-grid">
              {watchlist.map((item) => (
                <ContentCard
                  key={`${item.id}-${item.seasons ? 'series' : 'movie'}`}
                  content={item}
                  type={item.seasons ? 'series' : 'movie'}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Your watchlist is empty.</p>
              <button
                className="btn-primary"
                onClick={() => navigate('/browse')}
              >
                Browse Content
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
