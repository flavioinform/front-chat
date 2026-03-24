import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/register-page";
import Login from "./pages/login-page";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* 🔁 Ruta principal → manda a register */}
          <Route path="/" element={<Navigate to="/register" />} />

          {/* 🔓 Rutas públicas */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* 🔁 Ruta fallback */}
          <Route path="*" element={<Navigate to="/register" />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;