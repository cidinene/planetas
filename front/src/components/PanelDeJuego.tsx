import { useState } from 'react';
import { type Jugador, type MensajeRonda } from '../types/game';
import './PanelDeJuego.css';

import normalPlanet from '/images/planets/normal.png';
import firePlanet from '/images/planets/fire.png';
import waterPlanet from '/images/planets/water.png';
import plantPlanet from '/images/planets/plant.png';
import rockPlanet from '/images/planets/rock.png';
import airPlanet from '/images/planets/air.png';

const PLANET_IMAGES: Record<string, string> = {
  'Normal': normalPlanet,
  'Fuego': firePlanet,
  'Agua': waterPlanet,
  'Planta': plantPlanet,
  'Roca': rockPlanet,
  'Aire': airPlanet,
};

const getPlanetImage = (tipo: string): string => PLANET_IMAGES[tipo] || normalPlanet;

const PanelDeJuego: React.FC = () => {
  const [numeroRonda, setNumeroRonda] = useState(1);
  const [showLog, setShowLog] = useState(false);
  const [damageDealt, setDamageDealt] = useState<Record<string, number | null>>({});

  const [jugadorActual, setJugadorActual] = useState<Jugador>({
    nombre: 'Comandante Shepard',
    vida: 200,
    vidaMaxima: 200,
    planeta: { nombre: 'Tierra', tipo: 'Normal' },
    misilesDisponibles: 50
  });

  const [enemigos, setEnemigos] = useState<Jugador[]>([
    {
      nombre: 'Jedi Skywalker',
      vida: 200,
      vidaMaxima: 200,
      planeta: { nombre: 'Tatooine', tipo: 'Fuego' },
      misilesDisponibles: 50
    },
    {
      nombre: 'StarLord_99',
      vida: 200,
      vidaMaxima: 200,
      planeta: { nombre: 'Xandar', tipo: 'Planta' },
      misilesDisponibles: 50
    }
  ]);

  const [ataques, setAtaques] = useState<Record<string, number>>({
    'Jedi Skywalker': 0,
    'StarLord_99': 0
  });

  const [mensajesRonda, setMensajesRonda] = useState<MensajeRonda[]>([
    { texto: 'Inicio de la batalla. Prepara tu estrategia.', tipo: 'info' }
  ]);

  const mensajesRestantes = jugadorActual.misilesDisponibles - Object.values(ataques).reduce((a, b) => a + b, 0);
  const numerosDefensa = Math.floor(mensajesRestantes / 2);

  const maxMisilesPorAtaque = (enemigo: Jugador): number => {
    const otrosAtaques = Object.keys(ataques)
      .filter(key => key !== enemigo.nombre)
      .reduce((total, key) => total + ataques[key], 0);
    return jugadorActual.misilesDisponibles - otrosAtaques;
  };

  const getHealthSegments = (vida: number, vidaMaxima: number): boolean[] => {
    const totalSegments = 20;
    const healthPerSegment = vidaMaxima / totalSegments;
    const filledSegments = Math.ceil(vida / healthPerSegment);
    return Array(totalSegments).fill(false).map((_, i) => i < filledSegments);
  };

  const adjustMissiles = (enemigo: Jugador, amount: number) => {
    const max = maxMisilesPorAtaque(enemigo);
    const newValue = (ataques[enemigo.nombre] || 0) + amount;
    if (newValue >= 0 && newValue <= max) {
      setAtaques(prev => ({ ...prev, [enemigo.nombre]: newValue }));
    }
  };

  const setMaxMissiles = (enemigo: Jugador) => {
    setAtaques(prev => ({ ...prev, [enemigo.nombre]: maxMisilesPorAtaque(enemigo) }));
  };

  const validateInput = (enemigo: Jugador, value: number) => {
    const max = maxMisilesPorAtaque(enemigo);
    let val = value;
    if (val < 0) val = 0;
    if (val > max) val = max;
    setAtaques(prev => ({ ...prev, [enemigo.nombre]: val }));
  };

  const showDamage = (nombre: string, cantidad: number) => {
    setDamageDealt(prev => ({ ...prev, [nombre]: cantidad }));
    setTimeout(() => {
      setDamageDealt(prev => ({ ...prev, [nombre]: null }));
    }, 2000);
  };

  const calcularDanio = (tipoAtacante: string, tipoDefensor: string, cantidadMisiles: number) => {
    if (tipoDefensor === 'Aire' && Math.random() < 0.5) {
      return { danio: 0, multiplicador: 0, esquivado: true };
    }

    let multiplicador = 1;
    if (tipoAtacante === 'Fuego') {
      if (tipoDefensor === 'Planta') multiplicador = 2;
      if (tipoDefensor === 'Agua') multiplicador = 0.5;
    } else if (tipoAtacante === 'Agua') {
      if (tipoDefensor === 'Fuego') multiplicador = 2;
      if (tipoDefensor === 'Planta') multiplicador = 0.5;
    } else if (tipoAtacante === 'Planta') {
      if (tipoDefensor === 'Agua') multiplicador = 2;
      if (tipoDefensor === 'Fuego') multiplicador = 0.5;
    }

    return { danio: Math.floor(cantidadMisiles * multiplicador), multiplicador, esquivado: false };
  };

  const lanzarAtaque = () => {
    const totalMisilesAtaque = Object.values(ataques).reduce((a, b) => a + b, 0);

    if (totalMisilesAtaque > jugadorActual.misilesDisponibles) {
      setMensajesRonda(prev => [...prev, { texto: 'Error: No tienes suficientes numeros para este ataque.', tipo: 'warning' }]);
      return;
    }

    setJugadorActual(prev => ({ ...prev, misilesDisponibles: prev.misilesDisponibles - totalMisilesAtaque }));

    const newMensajes: MensajeRonda[] = [{ texto: `COMIENZO DE RONDA ${numeroRonda}`, tipo: 'round' }];
    const updatedEnemigos = [...enemigos];

    Object.keys(ataques).forEach(nombreEnemigo => {
      const ataque = ataques[nombreEnemigo];
      if (ataque > 0) {
        const enemigoIndex = updatedEnemigos.findIndex(e => e.nombre === nombreEnemigo);
        if (enemigoIndex !== -1) {
          const enemigo = updatedEnemigos[enemigoIndex];
          const impacto = calcularDanio(jugadorActual.planeta.tipo, enemigo.planeta.tipo, ataque);

          if (impacto.esquivado) {
            newMensajes.push({ texto: `Ataque a <b>${nombreEnemigo}</b>: ¡ESQUIVADO! (Probabilidad de Aire)`, tipo: 'info' });
            showDamage(nombreEnemigo, 0);
          } else {
            const estabaVivo = enemigo.vida > 0;
            updatedEnemigos[enemigoIndex] = { ...enemigo, vida: Math.max(0, enemigo.vida - impacto.danio) };

            let detalleEfectividad = '';
            if (impacto.multiplicador > 1) detalleEfectividad = ' (¡Es muy efectivo! x2)';
            if (impacto.multiplicador < 1) detalleEfectividad = ' (No es muy efectivo... x0.5)';

            newMensajes.push({ texto: `Ataque a <b>${nombreEnemigo}</b>: Impacto de <b>${ataque}</b> numeros (<span style="color: #ff79c6">-${impacto.danio} HP</span>)${detalleEfectividad}.`, tipo: 'success' });
            showDamage(nombreEnemigo, impacto.danio);

            if (estabaVivo && updatedEnemigos[enemigoIndex].vida <= 0) {
              newMensajes.push({ texto: `¡<b>${nombreEnemigo}</b> ha sido ELIMINADO de la galaxia!`, tipo: 'danger' });
            }
          }
        }
      }
    });

    setEnemigos(updatedEnemigos);
    setAtaques(Object.keys(ataques).reduce((acc, key) => ({ ...acc, [key]: 0 }), {}));
    setMensajesRonda(prev => [...prev, ...newMensajes]);

    const newMisiles = jugadorActual.planeta.tipo === 'Roca' ? 20 : 50;
    if (jugadorActual.planeta.tipo === 'Roca') {
      setMensajesRonda(prev => [...prev, { texto: `[ROCA] Numeros recargados a ${newMisiles}.`, tipo: 'info' }]);
    }
    setJugadorActual(prev => ({ ...prev, misilesDisponibles: newMisiles }));
    setNumeroRonda(prev => prev + 1);
  };

  const agregarEnemigo = () => {
    if (enemigos.length >= 9) return;

    const id = enemigos.length + 1;
    const tiposPlaneta: ('Normal' | 'Agua' | 'Fuego' | 'Planta' | 'Roca' | 'Aire')[] = ['Normal', 'Agua', 'Fuego', 'Planta', 'Roca', 'Aire'];
    const tipoAleatorio = tiposPlaneta[Math.floor(Math.random() * tiposPlaneta.length)];
    const nuevoNombre = `Enemigo Simulador ${id}`;

    const nuevoEnemigo: Jugador = {
      nombre: nuevoNombre,
      vida: 200,
      vidaMaxima: 200,
      planeta: { nombre: `Planeta ${id}`, tipo: tipoAleatorio },
      misilesDisponibles: 50
    };

    setEnemigos(prev => [...prev, nuevoEnemigo]);
    setAtaques(prev => ({ ...prev, [nuevoNombre]: 0 }));
    setMensajesRonda(prev => [...prev, { texto: `¡Un nuevo rival ha entrado al sistema: <b>${nuevoNombre}</b>!`, tipo: 'warning' }]);
  };

  const getLogIcon = (tipo?: string) => {
    switch (tipo) {
      case 'success': return '✓';
      case 'warning': return '⚠';
      case 'danger': return '✕';
      case 'round': return '⏱';
      default: return 'ℹ';
    }
  };

  return (
    <>
      <div className="full-background"></div>
      <div className="game-sidenav-container">
        <div className={`battle-log-sidenav ${showLog ? 'open' : ''}`}>
        <div className="sidenav-header">
          <h3 className="tech-title blue-text">REGISTRO DE BATALLA</h3>
          <button className="close-btn" onClick={() => setShowLog(false)}>✕</button>
        </div>
        <div className="log-content">
          <div className="log-messages">
            {mensajesRonda.map((mensaje, index) => (
              <div key={index} className={`log-entry ${mensaje.tipo || 'info'}`}>
                <span className="log-icon">{getLogIcon(mensaje.tipo)}</span>
                <span dangerouslySetInnerHTML={{ __html: mensaje.texto }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="game-container">
        <div className="round-info">
          <h2 className="tech-title white-text">RONDA #{numeroRonda}</h2>
        </div>

        <div className="enemies-grid">
          <div className={`player-card cyan-glow ${jugadorActual.vida <= 0 ? 'eliminated' : ''}`}>
            <div className="card-header">
              <div className="planet-image-container">
                <img src={getPlanetImage(jugadorActual.planeta.tipo)} alt={`Planeta ${jugadorActual.planeta.nombre}`} className="planet-icon" />
                {damageDealt[jugadorActual.nombre] && (
                  <div className="damage-popup">-{damageDealt[jugadorActual.nombre]}</div>
                )}
              </div>
              <div className="header-text">
                <h3 className="tech-title cyan-text">{jugadorActual.nombre}</h3>
                <p className="tech-subtitle">Tu Planeta: {jugadorActual.planeta.nombre} (Tipo: {jugadorActual.planeta.tipo})</p>
                <div className="health-container">
                  <span className="orange-text">Vida: {jugadorActual.vida} / {jugadorActual.vidaMaxima}</span>
                  <div className={`custom-health-bar-container player-health ${jugadorActual.vida < jugadorActual.vidaMaxima * 0.3 ? 'health-low' : ''}`}>
                    {getHealthSegments(jugadorActual.vida, jugadorActual.vidaMaxima).map((active, i) => (
                      <div key={i} className={`health-block ${active ? 'active' : ''}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="card-content">
              <div className="stats-row">
                <div>
                  <div className="missile-controls-header">
                    <span className="control-label" style={{ color: '#ffb86c' }}>MISILES DISPONIBLES</span>
                  </div>
                  <div className="tech-input-number" style={{ borderColor: '#ffb86c', color: '#ffb86c' }}>
                    {mensajesRestantes}
                  </div>
                </div>
                <div>
                  <div className="missile-controls-header">
                    <span className="control-label">DEFENSA</span>
                  </div>
                  <div className="tech-input-number">
                    {numerosDefensa}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {enemigos.map((enemigo) => (
            <div key={enemigo.nombre} className={`enemy-card red-glow ${enemigo.vida <= 0 ? 'eliminated' : ''}`}>
              <div className="card-header">
                <div className="planet-image-container">
                  <div className={`shake-wrapper ${damageDealt[enemigo.nombre] ? 'shake-active' : ''}`}>
                    <img src={getPlanetImage(enemigo.planeta.tipo)} alt={`Planeta ${enemigo.planeta.nombre}`} className="planet-icon" />
                    {damageDealt[enemigo.nombre] && <div className="explosion-effect" />}
                  </div>
                  {damageDealt[enemigo.nombre] && (
                    <div className="damage-popup">-{damageDealt[enemigo.nombre]}</div>
                  )}
                </div>
                <div className="header-text">
                  <h3 className="tech-title red-text">{enemigo.nombre}</h3>
                  <p className="tech-subtitle">Planeta: {enemigo.planeta.nombre} (Tipo: {enemigo.planeta.tipo})</p>
                  <div className="health-container">
                    <span className="red-text">Vida: {enemigo.vida} / {enemigo.vidaMaxima}</span>
                    <div className={`custom-health-bar-container enemy-health ${enemigo.vida < enemigo.vidaMaxima * 0.3 ? 'health-low' : ''}`}>
                      {getHealthSegments(enemigo.vida, enemigo.vidaMaxima).map((active, i) => (
                        <div key={i} className={`health-block ${active ? 'active' : ''}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-content">
                <div className="missile-controls-header">
                  <span className="control-label">ENVIAR MISILES</span>
                </div>
                <div className="missile-controls">
                  <button
                    className="control-btn"
                    onClick={() => adjustMissiles(enemigo, -1)}
                    disabled={(ataques[enemigo.nombre] || 0) <= 0}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="tech-input-number"
                    value={ataques[enemigo.nombre] || 0}
                    onChange={(e) => validateInput(enemigo, parseInt(e.target.value) || 0)}
                    min={0}
                    max={maxMisilesPorAtaque(enemigo)}
                  />
                  <button
                    className="control-btn"
                    onClick={() => adjustMissiles(enemigo, 1)}
                    disabled={(ataques[enemigo.nombre] || 0) >= maxMisilesPorAtaque(enemigo)}
                  >
                    +
                  </button>
                  <button
                    className="control-btn max-btn"
                    onClick={() => setMaxMissiles(enemigo)}
                    disabled={(ataques[enemigo.nombre] || 0) >= maxMisilesPorAtaque(enemigo)}
                  >
                    MAX
                  </button>
                </div>
                <div className="slider-info">
                  <span className="cyan-text" style={{ fontSize: '0.8em', opacity: 0.8 }}>
                    Disp: {maxMisilesPorAtaque(enemigo) - (ataques[enemigo.nombre] || 0)} / Total: {maxMisilesPorAtaque(enemigo)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="action-buttons">
          <button className="btn-cyan" onClick={agregarEnemigo} disabled={enemigos.length >= 8}>
            👤 AÑADIR JUGADOR
          </button>
          <button className="btn-orange" onClick={lanzarAtaque}>
            🚀 LANZAR MISILES
          </button>
          <button className="btn-blue" onClick={() => setShowLog(true)}>
            📜 REGISTRO DE BATALLA
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default PanelDeJuego;
