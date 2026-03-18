import { useNavigate } from 'react-router-dom';
import './CrearPartida.css';

interface JugadorLobby {
  nombre: string;
  estado: 'listo' | 'eligiendo';
}

const CrearPartida: React.FC = () => {
  const navigate = useNavigate();

  const jugadores: JugadorLobby[] = [
    { nombre: 'Comandante Shepard', estado: 'listo' },
    { nombre: 'Jedi Skywalker', estado: 'eligiendo' },
    { nombre: 'StarLord_99', estado: 'listo' }
  ];

  const iniciarBatalla = () => {
    console.log('Iniciando batalla...');
    navigate('/panel-de-juego');
  };

  const cancelar = () => {
    console.log('Cancelando...');
    navigate('/menu-principal');
  };

  return (
    <>
      <div className="full-background"></div>
      <div className="auth-page-wrapper">
        <div className="battle-card cyan-glow">
        <h2 className="tech-title cyan-text">CREAR PARTIDA</h2>
        <p className="tech-subtitle">Esperando al resto de jugadores...</p>

        <div className="players-list">
          <h3 className="orange-text">Jugadores unidos:</h3>
          <ul>
            {jugadores.map((jugador, index) => (
              <li key={index} className="player-item">
                <span className="player-name">{'>>>'} {jugador.nombre}</span>
                <span className={`player-status ${jugador.estado === 'listo' ? 'cyan-text' : 'orange-text'}`}>
                  {jugador.estado === 'listo' ? '✓' : '🌍'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="battle-form">
          <button className="btn-cyan" onClick={iniciarBatalla}>
            INICIAR BATALLA
          </button>
          <button className="btn-orange" onClick={cancelar}>
            CANCELAR
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default CrearPartida;
