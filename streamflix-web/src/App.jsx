import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Browse from './pages/Browse';
import MovieDetail from './pages/MovieDetail';
import SeriesDetail from './pages/SeriesDetail';
import WatchParties from './pages/WatchParties';
import CreateWatchParty from './pages/CreateWatchParty';
import WatchPartyDetail from './pages/WatchPartyDetail';
import Subscriptions from './pages/Subscriptions';
import Profile from './pages/Profile';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { useAuth } from './context/AuthContext';
import { TMDBProvider, useTMDB } from './context/TMDBContext';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }
  return children;
};

const RootEntry = () => {
  const { isLoggedIn, logout } = useAuth();
  const location = useLocation();
  const logoutIntent = sessionStorage.getItem('streamflix_logout_intent') === '1';

  useEffect(() => {
    if (location.pathname === '/' && isLoggedIn && logoutIntent) {
      logout();
      sessionStorage.removeItem('streamflix_logout_intent');
    }
  }, [isLoggedIn, location.pathname, logout, logoutIntent]);

  if (isLoggedIn && !logoutIntent) {
    return <Navigate to="/home" replace />;
  }

  return <LandingPage />;
};

const AppRoutes = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const publicRoutes = ['/', '/login', '/signup'];
  const shouldShowNavbar = isLoggedIn && !publicRoutes.includes(location.pathname);

  useEffect(() => {
    const handleLogoutClick = (event) => {
      if (event.target.closest('.logout-btn')) {
        sessionStorage.setItem('streamflix_logout_intent', '1');
        setTimeout(() => {
          if (sessionStorage.getItem('streamflix_logout_intent') === '1') {
            sessionStorage.removeItem('streamflix_logout_intent');
          }
        }, 1500);
      }
    };

    document.addEventListener('click', handleLogoutClick, true);
    return () => {
      document.removeEventListener('click', handleLogoutClick, true);
    };
  }, []);

  return (
    <div className="app">
      {shouldShowNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<RootEntry />} />
        <Route
          path="/login"
          element={(
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          )}
        />
        <Route
          path="/signup"
          element={(
            <PublicOnlyRoute>
              <SignupPage />
            </PublicOnlyRoute>
          )}
        />

        <Route
          path="/home"
          element={(
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/browse"
          element={(
            <ProtectedRoute>
              <Browse />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/movie/:id"
          element={(
            <ProtectedRoute>
              <MovieDetail />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/series/:id"
          element={(
            <ProtectedRoute>
              <SeriesDetail />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/watch-parties"
          element={(
            <ProtectedRoute>
              <WatchParties />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/watch-parties/create"
          element={(
            <ProtectedRoute>
              <CreateWatchParty />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/watch-parties/:id"
          element={(
            <ProtectedRoute>
              <WatchPartyDetail />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/subscriptions"
          element={(
            <ProtectedRoute>
              <Subscriptions />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/profile"
          element={(
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<Navigate to={isLoggedIn ? '/home' : '/'} replace />} />
      </Routes>
    </div>
  );
};

const AppShell = () => {
  const { loading, error } = useTMDB();

  if (loading) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: '#0a0a0a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          zIndex: 9999,
        }}
      >
        <div
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '42px',
            color: '#fff',
            letterSpacing: '4px',
          }}
        >
          <span style={{ color: '#E50914' }}>STREAM</span>FLIX
        </div>
        <div
          style={{
            width: '48px',
            height: '48px',
            border: '3px solid rgba(255,255,255,0.1)',
            borderTop: '3px solid #E50914',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        {error && (
          <p
            style={{
              color: '#a3a3a3',
              fontSize: '14px',
              fontFamily: 'DM Sans',
            }}
          >
            Could not load posters. Check your TMDB API key in .env
          </p>
        )}
      </div>
    );
  }

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

function App() {
  return (
    <TMDBProvider>
      <AppShell />
    </TMDBProvider>
  );
}

export default App;
