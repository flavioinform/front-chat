import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// opcional después: import { login as loginApi } from "../api/auth";

const Login = () => {
  // ---- Estado ----
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // ---- Submit ----
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 🔥 SIMULADO (luego backend real)
      if (email && password) {
        const fakeToken = "123456";
        const username = email;

        login(fakeToken, username);

        navigate("/chat");
      } else {
        throw new Error();
      }

      // 🔥 FUTURO (cuando conectes backend)
      // const res = await loginApi({ email, password });
      // login(res.token, res.username);
      // navigate("/chat");

    } catch {
      setError("Credenciales incorrectas.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Header */}
        <div className="auth-header">
          <span className="auth-logo">⬡</span>
          <h1 className="auth-title">Iniciar Sesión</h1>
          <p className="auth-subtitle">
            Accede a tu cuenta de CompiladOS
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-input"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Error */}
          {error && <div className="error-message">{error}</div>}

          {/* Button */}
          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ marginTop: "8px" }}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Ingresando...
              </>
            ) : (
              "Entrar"
            )}
          </button>
        </form>

        {/* Link */}
        <p style={{
          textAlign: "center",
          marginTop: "20px",
          fontSize: "13px",
          color: "var(--text-secondary)"
        }}>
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