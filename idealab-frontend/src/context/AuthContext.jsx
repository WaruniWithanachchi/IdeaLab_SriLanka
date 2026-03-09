import React, { createContext, useContext, useState, useCallback } from 'react';
import { AuthAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => AuthAPI.getCachedUser());
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email, password, remember = true) => {
    setLoading(true);
    try {
      const u = await AuthAPI.login({ email, password, remember });
      setUser(u);
      return u; // ✅ return user
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setLoading(true);
    try {
      const u = await AuthAPI.register({ name, email, password });
      setUser(u);
      return u; // ✅ return user
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    AuthAPI.clearTokens();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const u = await AuthAPI.me();
    setUser(u);
    localStorage.setItem('idealab_user', JSON.stringify(u));
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export default AuthContext;