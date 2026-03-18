import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { useAuth } from './AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import MenuPrincipal from './components/MenuPrincipal';
import CrearPartida from './components/CrearPartida';
import ElegirPlaneta from './components/ElegirPlaneta';
import PanelDeJuego from './components/PanelDeJuego';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/menu-principal" /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/menu-principal" /> : <Register />} 
        />
        <Route 
          path="/menu-principal" 
          element={isAuthenticated ? <MenuPrincipal /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/crear-partida" 
          element={isAuthenticated ? <CrearPartida /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/elegir-planeta" 
          element={isAuthenticated ? <ElegirPlaneta /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/panel-de-juego" 
          element={isAuthenticated ? <PanelDeJuego /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/menu-principal" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
