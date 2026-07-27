import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { STORAGE_KEYS } from '../constants/index.js';
import { getItem, setItem, removeItem } from '../utils/localStorage.js';
import { isTokenExpired } from '../utils/jwt.js';
import { connectSocket, disconnectSocket } from '../socket/socketClient.js';
import authService from '../services/authService.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getItem(STORAGE_KEYS.TOKEN, null));
  const [user, setUser] = useState(() => getItem(STORAGE_KEYS.USER, null));
  const [loading, setLoading] = useState(true);
  const initializedRef = useRef(false);

  const logout = useCallback(async () => {
    try {
      await authService.logoutUser();
    } catch {
      // Silent catch
    } finally {
      removeItem(STORAGE_KEYS.TOKEN);
      removeItem(STORAGE_KEYS.USER);
      disconnectSocket();
      setToken(null);
      setUser(null);
    }
  }, []);

  // Validate stored token & establish Socket connection ONCE on mount
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const initializeAuth = async () => {
      const storedToken = getItem(STORAGE_KEYS.TOKEN);
      const storedUser = getItem(STORAGE_KEYS.USER);

      if (storedToken && !isTokenExpired(storedToken)) {
        setToken(storedToken);
        setUser(storedUser);
        connectSocket(storedToken);

        try {
          const profileRes = await authService.getCurrentUser();
          const latestUser = profileRes?.data?.user || profileRes?.data;
          if (latestUser) {
            setUser((prev) => {
              if (JSON.stringify(prev) === JSON.stringify(latestUser)) return prev;
              setItem(STORAGE_KEYS.USER, latestUser);
              return latestUser;
            });
          }
        } catch (err) {
          if (err.response?.status === 401) {
            logout();
          }
        }
      } else if (storedToken) {
        logout();
      }
      setLoading(false);
    };

    initializeAuth();
  }, [logout]);

  const login = useCallback((userData, authToken) => {
    setItem(STORAGE_KEYS.TOKEN, authToken);
    setItem(STORAGE_KEYS.USER, userData);
    setToken(authToken);
    setUser(userData);
    connectSocket(authToken);
  }, []);

  const updateUser = useCallback((updatedFields) => {
    setUser((prevUser) => {
      if (!prevUser) return updatedFields;
      const newUser = { ...prevUser, ...updatedFields };
      if (JSON.stringify(prevUser) === JSON.stringify(newUser)) {
        return prevUser;
      }
      setItem(STORAGE_KEYS.USER, newUser);

      // Force socket reconnect to join new restaurant tenant room upon onboarding completion
      if (updatedFields.restaurant && !prevUser.restaurant) {
        disconnectSocket();
        const storedToken = getItem(STORAGE_KEYS.TOKEN);
        if (storedToken) {
          connectSocket(storedToken);
        }
      }

      return newUser;
    });
  }, []);

  // Listen for 401 unauthorized custom event from Axios
  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user && !isTokenExpired(token)),
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
