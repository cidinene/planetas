export interface PlanetType {
  name: string;
  tipo: 'Normal' | 'Agua' | 'Fuego' | 'Planta' | 'Roca' | 'Aire';
  vidaInicial: number;
  missilesIniciales: number;
  descripcion: string;
  habilidad?: string;
  imagen: string;
}

export const api = {
  async getPlanets(): Promise<PlanetType[]> {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/planetas', {
      headers: {
        'Authorization': token ? `Bearer ${token}` : '',
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) throw new Error('Error al obtener planetas');
    return res.json();
  },

  async createPlanet(data: { nombre: string; tipo: string }): Promise<PlanetType> {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/planetas', {
      method: 'POST',
      headers: {
        'Authorization': token ? `Bearer ${token}` : '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al crear planeta');
    return res.json();
  },
};
