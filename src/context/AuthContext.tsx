/**
 * AuthContext.tsx
 * Contexto global de autenticación.
 * Provee el estado del usuario autenticado (token + username) a toda la aplicación.
 * Persiste la sesión en localStorage para que sobreviva recargas de página.
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ---------------------------
// Tipos del contexto
// ---------------------------

/** Estado de autenticación del usuario */
interface AuthState {
  token: string | null;     // JWT token, null si no está autenticado
  username: string | null;  // Nombre del usuario logueado
}

/** Valor expuesto por el contexto */
interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;                                          // true si hay token activo
  login: (token: string, username: string) => void;                 // Guardar sesión
  logout: () => void;                                               // Limpiar sesión
}

// ---------------------------
// Creación del contexto
// ---------------------------

// Valor inicial del contexto (usuario no autenticado)
const AuthContext = createContext<AuthContextValue>({
  token: null,
  username: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

// ---------------------------
// Provider del contexto
// ---------------------------

/** Props del AuthProvider */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider envuelve la aplicación y provee el contexto de autenticación.
 * Al montarse, lee el estado previo desde localStorage (sesión persistida).
 */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  // Inicializar desde localStorage para persistir la sesión al recargar
  const [auth, setAuth] = useState<AuthState>(() => ({
    token: localStorage.getItem("token"),
    username: localStorage.getItem("username"),
  }));

  /**
   * Guardar sesión: almacena token y username en estado y localStorage.
   * Se llama después de un login exitoso.
   */
  const login = useCallback((token: string, username: string) => {
    localStorage.setItem("token", token);        // Persistir token
    localStorage.setItem("username", username);  // Persistir nombre de usuario
    setAuth({ token, username });
  }, []);

  /**
   * Cerrar sesión: elimina token y username del estado y localStorage.
   * Redirige al usuario a /login (la redirección se maneja en el componente que llama).
   */
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setAuth({ token: null, username: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...auth,
        isAuthenticated: !!auth.token, // Si hay token => autenticado
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ---------------------------
// Hook personalizado
// ---------------------------

/**
 * useAuth — Hook para consumir el contexto de autenticación en cualquier componente.
 * Ejemplo: const { isAuthenticated, logout, username } = useAuth();
 */
export const useAuth = () => useContext(AuthContext);