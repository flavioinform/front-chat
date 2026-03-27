/**
 * Login.tsx
 * Página de inicio de sesión.
 * Muestra un formulario de username + password.
 * Al enviar, llama al endpoint POST /login.
 * Si el login es exitoso, guarda el token y redirige a /proyectos.
 */

import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { login as loginApi } from "../api/auth";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  // ---- Estado del formulario ----
  const [username, setUsername] = useState(""); // Campo username
  const [password, setPassword] = useState(""); // Campo password
  const [error, setError]       = useState("");  // Mensaje de error
  const [loading, setLoading]   = useState(false); // Estado de carga

  const { login } = useAuth();       // Función de login del contexto
  const navigate  = useNavigate();   // Hook de navegación de React Router

  /**
   * handleSubmit — Maneja el envío del formulario.
   * Previene el comportamiento por defecto del form y llama a la API.
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();   // Prevenir recarga de página
    setError("");          // Limpiar error anterior
    setLoading(true);      // Activar spinner

    try {
      // Llamar al endpoint POST /login con credenciales
      const response = await loginApi({ username, password });

      // Guardar token y username en el contexto (y localStorage)
      login(response.token, response.username);

      // Redirigir al listado de proyectos
      navigate("/chat", { replace: true });
    } catch {
      // Mostrar mensaje de error si el login falla
      setError("Usuario o contraseña incorrectos. Intentá de nuevo.");
    } finally {
      setLoading(false); // Desactivar spinner
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Encabezado con logo e icono */}
        <div className="auth-header">
          <span className="auth-logo">⬡</span>
          <h1 className="auth-title">CompiladOS</h1>
          <p className="auth-subtitle">Acceso exclusivo para clientes</p>
        </div>

        {/* Formulario de login */}
        <form onSubmit={handleSubmit}>
          {/* Campo: Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Usuario
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              placeholder="Tu nombre de usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
              autoComplete="username"
            />
          </div>

          {/* Campo: Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Mensaje de error (solo visible si hay error) */}
          {error && <div className="error-message">{error}</div>}

          {/* Botón de enviar */}
          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ marginTop: "24px" }}
          >
            {/* Mostrar spinner mientras carga */}
            {loading ? (
              <>
                <span className="spinner" style={{ borderColor: "rgba(0,0,0,0.2)", borderTopColor: "#030303" }} />
                Ingresando...
              </>
            ) : (
              "Iniciar Sesión"
            )}
          </button>
        </form>

        {/* Link hacia registro */}
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-secondary)" }}>
          ¿No tenés cuenta?{" "}
          <Link to="/register" className="link">
            Registrate
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;