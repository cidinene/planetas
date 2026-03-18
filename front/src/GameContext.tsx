import { createContext, useReducer, useContext } from 'react';
import { Socket } from 'socket.io-client';
import type { GameState, GameAction } from './types/MessagesTypes';
import { gameReducer,initialState } from './gameReducer';
import type { ReactNode } from 'react';


export const GameContext = createContext<{
    state: GameState;
    dispatch: React.Dispatch<GameAction>;
    socket?: Socket | null;
}>({ state: initialState, dispatch: () => {}, socket: null });

export interface GameContextProviderProps {
    children: ReactNode
}

export function GameContextProvider({
    children
}: GameContextProviderProps) {
   
    const [state, dispatch] = useReducer(gameReducer, initialState);
    // You can provide socket via a separate context if needed
    return (
        <GameContext.Provider value={{ state, dispatch}}>
            {children}
        </GameContext.Provider>
    );
}

export const useGameContext = (): { state: GameState; dispatch: React.Dispatch<GameAction> } => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGameContext must be used within GameContextProvider');
    }
    return context;
};