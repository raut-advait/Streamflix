import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'streamflix_is_logged_in';
const AUTH_USER_STORAGE_KEY = 'streamflix_user';

const formatMemberSince = (date = new Date()) =>
  date.toLocaleString('en-US', { month: 'long', year: 'numeric' });

const prettifyNameFromEmail = (email = '') => {
  const local = String(email).split('@')[0] || 'User';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  });
  const [user, setUser] = useState(() => readStoredUser());

  useEffect(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
      return;
    }
    localStorage.removeItem(AUTH_USER_STORAGE_KEY);
  }, [user]);

  const login = (profile = {}) => {
    setIsLoggedIn(true);

    setUser((previousUser) => {
      const email = String(profile.email || previousUser?.email || '').trim();
      const fullName = String(profile.fullName || previousUser?.fullName || '').trim();
      const plan = String(profile.plan || previousUser?.plan || 'Basic Plan').trim();
      const memberSince =
        String(profile.memberSince || previousUser?.memberSince || '').trim() ||
        formatMemberSince();

      return {
        fullName: fullName || prettifyNameFromEmail(email),
        email,
        plan,
        memberSince,
      };
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const value = useMemo(
    () => ({ isLoggedIn, user, login, logout }),
    [isLoggedIn, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
