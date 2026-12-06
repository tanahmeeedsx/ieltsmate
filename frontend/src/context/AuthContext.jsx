
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from "../services/auth";

const AuthContext = createContext(null);

const TOKEN_KEY = "ieltsmate_access_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY)
  );

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the existing session
  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (!token) {
        if (active) {
          setUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        const profile = await getCurrentUser(token);

        if (active) {
          setUser(profile);
        }
      } catch {
        sessionStorage.removeItem(TOKEN_KEY);

        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, [token]);

  // Login
  const login = useCallback(async (credentials) => {
    const data = await loginUser(credentials);

    sessionStorage.setItem(TOKEN_KEY, data.access_token);
    setToken(data.access_token);

    try {
      const profile = await getCurrentUser(data.access_token);
      setUser(profile);

      return profile;
    } catch (error) {
      sessionStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUser(null);
      throw error;
    }
  }, []);

  // Register
  const register = useCallback(async (userData) => {
    return registerUser(userData);
  }, []);

  // Logout
  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
    }),
    [user, token, loading, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

