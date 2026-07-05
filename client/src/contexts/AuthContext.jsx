import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .getMe(token)
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
        } else {
          localStorage.removeItem('authToken');
          setToken(null);
          setUser(null);
        }
      })
      .catch(() => {
        localStorage.removeItem('authToken');
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = async (values) => {
    const response = await api.login(values);
    if (response?.token) {
      localStorage.setItem('authToken', response.token);
      setToken(response.token);
      setUser(response.user);
      return { success: true };
    }
    return { success: false, message: response?.message || 'Login failed.' };
  };

  const signup = async (values) => {
    const response = await api.signup(values);
    if (response?.token) {
      localStorage.setItem('authToken', response.token);
      setToken(response.token);
      setUser(response.user);
      return { success: true };
    }
    return { success: false, message: response?.message || 'Signup failed.' };
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, login, signup, logout }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
