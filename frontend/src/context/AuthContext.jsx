import { createContext, useContext, useEffect, useState } from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("time2drive_token"));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("time2drive_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me", token)
      .then((response) => {
        setUser(response.data);
        localStorage.setItem("time2drive_user", JSON.stringify(response.data));
      })
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, [token]);

  const saveSession = (payload) => {
    setToken(payload.token);
    setUser(payload.user);
    localStorage.setItem("time2drive_token", payload.token);
    localStorage.setItem("time2drive_user", JSON.stringify(payload.user));
  };

  const login = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    saveSession(response.data);
    return response;
  };

  const register = async (payload) => {
    const response = await api.post("/auth/register", payload);
    saveSession(response.data);
    return response;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("time2drive_token");
    localStorage.removeItem("time2drive_user");
  };

  const updateProfile = async (payload) => {
    const response = await api.put("/auth/me", payload, token);
    setUser(response.data);
    localStorage.setItem("time2drive_user", JSON.stringify(response.data));
    return response;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
