/**
 * App.tsx
 * Punto de entrada del enrutamiento de la aplicación.
 * 
 * Estructura de rutas con React Router v6:
 * 
 * Rutas públicas (sin autenticación):
 *   /login    → Página de login
 *   /register → Página de registro
 * 
 * Rutas protegidas (envueltas en PrivateRoute + Layout):
 *   /proyectos             → Lista de proyectos
 *   /proyectos/nuevo       → Formulario de creación
 *   /proyectos/:id/editar  → Formulario de edición
 * 
 * Redirecciones:
 *   /         → /proyectos (si autenticado) o /login (si no)
 *   Cualquier ruta desconocida → /proyectos
 */

import { BrowserRouter, Routes, Route} from "react-router";


// Páginas públicas
//import Login    from "./pages/Login";
import Register from "./pages/register-page";

import { AuthProvider }  from "./context/AuthContext";
import Login from "./pages/login-page";
import { ChatPage } from "./pages/ChatPage";


const App = () => {
  return (

    
    /**
     * AuthProvider envuelve TODA la app para que el contexto de auth
     * esté disponible en cualquier componente del árbol
     */
    <AuthProvider>
      <BrowserRouter>
                <h1>Hola</h1>

        <Routes>
          {/* ======= RUTAS PÚBLICAS ======= */}
          {/* Cualquier usuario (autenticado o no) puede acceder a estas rutas */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/chat" element={<ChatPage />} />






        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;