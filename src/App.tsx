import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/register-page";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Ruta principal */}
          <Route path="/" element={<Navigate to="/register" />} />

          {/* Ruta register */}
          <Route path="/register" element={<Register />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;