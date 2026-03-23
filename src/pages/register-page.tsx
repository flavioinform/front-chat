/**
 * Register.tsx
 * Página de registro de nuevos usuarios.
 * Formulario: username, email, password, admin (toggle).
 * Llama al endpoint POST /sistema/users/register (público, sin autenticación).
 * Al registrarse exitosamente, redirige al login.
 */

import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { register as registerApi } from "../api/auth";

const Register = () => {
  // ---- Estado del formulario ----
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [admin, setAdmin] = useState(false); // Toggle de rol administrador
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // Estado de éxito

  const navigate = useNavigate();

  /**
   * handleSubmit — Envía los datos de registro al backend.
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Llamar al endpoint de registro con los datos del formulario
      await registerApi({ username, email, password, admin });

      setSuccess(true); // Mostrar mensaje de éxito

      // Redirigir al login después de 1.5 segundos
      setTimeout(() => navigate("/login"), 1500);
    } catch {
      setError("No se pudo completar el registro. El usuario puede ya existir.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Encabezado */}
        <div className="auth-header">
          <span className="auth-logo">⬡</span>
          <h1 className="auth-title">Registrar Cliente</h1>
          <p className="auth-subtitle">Crear un nuevo acceso exclusivo para CompiladOS</p>
        </div>

        {/* Mensaje de éxito (solo visible tras registro exitoso) */}
        {success ? (
          <div style={{
            textAlign: "center",
            padding: "20px",
            color: "var(--text-secondary)",
            background: "rgba(58,138,90,0.1)",
            border: "1px solid rgba(58,138,90,0.3)",
            borderRadius: "var(--radius-md)",
          }}>
            ✓ Cuenta creada. Redirigiendo al login...
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Campo: Username */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-username">
                Usuario
              </label>
              <input
                id="reg-username"
                type="text"
                className="form-input"
                placeholder="Elegí un nombre de usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                autoComplete="username"
              />
            </div>

            {/* Campo: Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                className="form-input"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            {/* Campo: Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">
                Contraseña
              </label>
              <input
                id="reg-password"
                type="password"
                className="form-input"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete="new-password"
              />
            </div>

            {/* Toggle: Rol Administrador */}
            {/* <div className="form-group">
              <label className="form-label">Rol</label>
              <label className="form-checkbox-row">
                <input
                  type="checkbox"
                  checked={admin}
                  onChange={(e) => setAdmin(e.target.checked)}
                />
                <span>Registrar como Administrador</span>
              </label>
            </div> */}

            {/* Mensaje de error */}
            {error && <div className="error-message">{error}</div>}

            {/* Botón de enviar */}
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ marginTop: "8px" }}
            >
              {loading ? (
                <>
                  <span className="spinner" style={{ borderColor: "rgba(0,0,0,0.2)", borderTopColor: "#030303" }} />
                  Registrando...
                </>
              ) : (
                "Crear Cuenta"
              )}
            </button>
          </form>
        )}

        {/* Link hacia login */}
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-secondary)" }}>
          ¿Ya tenés cuenta?{" "}
          <Link to="/login" className="link">
            Iniciá sesión
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;