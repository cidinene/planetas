import { useSocket } from './SocketContext';
import type { GameState, GameAction } from './types/MessagesTypes';



export const initialState: GameState = {
    gameId: null,
    players: [],
    gameStatus: 'idle',
    currentPlayer: null,
    error: null,
};


export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case 'GAME_CREATED':
            return { ...state, gameId: action.payload, gameStatus: 'waiting' };
        case 'GAME_JOINED':
            useSocket().socket?.emit('mensaje', { message: 'Player joined', user: 'player2' });
            return {
                ...state,
                gameId: action.payload.gameId,
                players: action.payload.players,
                gameStatus: 'waiting',
            };
            
        case 'PLAYER_JOINED':
            return {
                ...state,
                players: [...state.players, action.payload],
            };
        case 'GAME_STARTED':
            return { ...state, gameStatus: 'playing', currentPlayer: action.payload };
        case 'GAME_ENDED':
            return { ...state, gameStatus: 'finished' };
        case 'ERROR':
            return { ...state, error: action.payload };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}