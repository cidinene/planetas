// Tipo para mensajes enviados
export interface SentMessage {
  action: string;
  payload: Record<string, any>; // Tipo JSON genérico
}

// Tipo para mensajes recibidos
export interface ReceivedMessage {
  action: string;
  payload: Record<string, any>; // Tipo JSON genérico
}

export interface GameState {
    gameId: string | null;
    players: string[];
    gameStatus: 'idle' | 'waiting' | 'playing' | 'finished';
    currentPlayer: string | null;
    error: string | null;
}

export type GameAction =
    | { type: 'GAME_CREATED'; payload: string }
    | { type: 'GAME_JOINED'; payload: { gameId: string; players: string[] } }
    | { type: 'PLAYER_JOINED'; payload: string }
    | { type: 'GAME_STARTED'; payload: string }
    | { type: 'GAME_ENDED' }
    | { type: 'ERROR'; payload: string }
    | { type: 'RESET' };
