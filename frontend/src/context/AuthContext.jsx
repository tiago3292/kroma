import { createContext, useState, useEffect } from "react";
import { loginUser } from "../api/auth";
import { getCurrentUser } from "../api/users";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carrega dados do usuário sempre que o token muda
  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch {
        // Token inválido / expirado
        localStorage.removeItem("access_token");
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    loadUser();
  }, [token]);

  async function login({ username, password }) {
    const data = await loginUser({ username, password });
    localStorage.setItem("access_token", data.access_token);
    setToken(data.access_token);
  }

  function logout() {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  }

  // Atualiza os dados do usuário no contexto (usado depois de editar perfil)
  function refreshUser(updatedUser) {
    setUser(updatedUser);
  }

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
