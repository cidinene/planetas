import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, type PlanetType } from '../services/api';
import './ElegirPlaneta.css';

const ElegirPlaneta: React.FC = () => {
  const [planetName, setPlanetName] = useState('');
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetType | null>(null);
  const [planets, setPlanets] = useState<PlanetType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        const data = await api.getPlanets();
        setPlanets(data);
        if (data.length > 0) {
          setSelectedPlanet(data[0]);
        }
      } catch (err) {
        console.error('Error cargando planetas:', err);
        setError('No se pudieron cargar los planetas');
      } finally {
        setLoading(false);
      }
    };

    fetchPlanets();
  }, []);

  const confirmar = async () => {
    if (planetName.trim() && selectedPlanet) {
      try {
        await api.createPlanet({ nombre: planetName, tipo: selectedPlanet.tipo });
        navigate('/panel-de-juego');
      } catch (err) {
        console.error('Error creando planeta:', err);
        navigate('/panel-de-juego');
      }
    }
  };

  if (loading) {
    return (
      <>
        <div className="full-background"></div>
        <div className="planet-selection-container">
          <div className="selection-card cyan-glow">
            <h2 className="tech-title cyan-text">CARGANDO...</h2>
            <p className="tech-subtitle">Obteniendo datos del servidor</p>
          </div>
        </div>
      </>
    );
  }

  if (error || planets.length === 0) {
    return (
      <>
        <div className="full-background"></div>
        <div className="planet-selection-container">
          <div className="selection-card cyan-glow">
            <h2 className="tech-title cyan-text">ERROR</h2>
            <p className="tech-subtitle">{error || 'No hay planetas disponibles'}</p>
            <button className="btn-cyan" onClick={() => window.location.reload()}>
              Reintentar
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="full-background"></div>
      <div className="planet-selection-container">
        <div className="selection-card cyan-glow">
          <h2 className="tech-title cyan-text">CREAR PLANETA</h2>
          <p className="tech-subtitle">Selecciona tu tipo de planeta</p>

          <div className="content-wrapper">
            <div className="planet-preview">
              <div className="planet-display-container">
                <img 
                  src={selectedPlanet?.imagen || '/images/planets/normal.png'} 
                  alt={`Planeta ${selectedPlanet?.name || ''}`} 
                  className="planet-icon floating" 
                />
                <div className="orbit-ring"></div>
              </div>
            </div>

            <div className="form-controls">
              <div className="form-field">
                <label>Nombre del Planeta</label>
                <div className="input-with-icon">
                  <input
                    type="text"
                    value={planetName}
                    onChange={(e) => setPlanetName(e.target.value)}
                    placeholder="Ej. Tierra-2"
                    required
                  />
                  <span className="icon cyan-text">🌍</span>
                </div>
              </div>

              <div className="form-field">
                <label>Tipo de Atmósfera</label>
                <div className="input-with-icon">
                  <select
                    value={selectedPlanet?.tipo || 'Normal'}
                    onChange={(e) => {
                      const planet = planets.find(p => p.tipo === e.target.value);
                      if (planet) setSelectedPlanet(planet);
                    }}
                  >
                    {planets.map((planet) => (
                      <option key={planet.tipo} value={planet.tipo}>
                        {planet.name}
                      </option>
                    ))}
                  </select>
                  <span className="icon cyan-text">⚙</span>
                </div>
              </div>

              {selectedPlanet && (
                <div className="planet-stats-info">
                  <h4 className="info-title cyan-text">{selectedPlanet.name}</h4>
                  <p className="info-desc">{selectedPlanet.descripcion}</p>
                  <div className="stat-row">
                    <span className="stat-label">Vida:</span>
                    <span className="stat-value">{selectedPlanet.vidaInicial}</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-label">Misiles:</span>
                    <span className="stat-value">{selectedPlanet.missilesIniciales}</span>
                  </div>
                  {selectedPlanet.habilidad && (
                    <div className="stat-row ability-row">
                      <span className="stat-label">Habilidad:</span>
                      <span className="stat-value highlight">{selectedPlanet.habilidad}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="card-actions">
            <button
              className="btn-cyan"
              onClick={confirmar}
              disabled={!planetName.trim()}
            >
              🚀 INICIAR COLONIZACIÓN
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ElegirPlaneta;
