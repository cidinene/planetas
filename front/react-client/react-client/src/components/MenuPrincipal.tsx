import { Link } from 'react-router-dom';
import './MenuPrincipal.css';

const MenuPrincipal: React.FC = () => {
  return (
    <>
      <div className="full-background"></div>
      <div className="auth-page-wrapper">
        <div className="battle-card cyan-glow">
          <h2 className="tech-title cyan-text">Menú Principal</h2>
          <p className="tech-subtitle">Selecciona tu misión</p>

          <div className="battle-form">
            <Link to="/crear-partida" className="btn-cyan">
              Crear Partida
            </Link>

            <Link to="/elegir-planeta" className="btn-orange">
              Elegir Planeta
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuPrincipal;
