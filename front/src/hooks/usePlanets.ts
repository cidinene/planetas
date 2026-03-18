import { useState, useEffect } from 'react';
import { api, type PlanetType } from '../services/api';

export function usePlanets() {
  const [planets, setPlanets] = useState<PlanetType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        const data = await api.getPlanets();
        setPlanets(data);
      } catch (err) {
        console.error('Error cargando planetas:', err);
        setError('No se pudieron cargar los planetas');
      } finally {
        setLoading(false);
      }
    };

    fetchPlanets();
  }, []);

  return { planets, loading, error };
}
