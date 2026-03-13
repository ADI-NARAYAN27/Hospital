import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { login as loginService, register as registerService } from "../services/authService";
import { STORAGE_KEYS } from "../utils/constants";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEYS.token);
    const storedUser = localStorage.getItem(STORAGE_KEYS.user);

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const persistAuth = (authData) => {
    localStorage.setItem(STORAGE_KEYS.token, authData.token);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authData.user));
    setToken(authData.token);
    setUser(authData.user);
  };

  const login = async (credentials) => {
    const authData = await loginService(credentials);
    persistAuth(authData);
    toast.success(`Welcome back, ${authData.user.name}`);
    return authData;
  };

  const register = async (payload) => {
    const authData = await registerService(payload);
    persistAuth(authData);
    toast.success("Your account has been created");
    return authData;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.user);
    setUser(null);
    setToken("");
    toast.success("You have been logged out");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token),
        isAdmin: user?.role === "admin",
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
