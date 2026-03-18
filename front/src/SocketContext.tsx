import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

interface SocketContextType {
    socket: Socket | null;
    isConnected: boolean;
    availableGames: Game[]; // Lista de partidas disponibles
}

interface Game {
    id: string;
    jugadores: Array<{ nombre: string; planeta: string }>;
}

export const SocketContext = createContext<SocketContextType | undefined>(undefined);

interface SocketProviderProps {
    children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [listaPartidas, setListaPartidas] = useState<Game[]>([]);
    const { isAuthenticated, token } = useAuth();

    useEffect(() => {
        // Only connect when authenticated
        if (!isAuthenticated || !token) {
            if (socket) {
                socket.close();
                setSocket(null);
                setIsConnected(false);
            }
            return;
        }

        const newSocket = io('http://localhost:3500', {
            auth: { token },
        });

        newSocket.on('connect', () => {
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            setIsConnected(false);
        });

        newSocket.on('partidas', (partidas: Game[]) => {
            console.log('Partidas disponibles:', partidas);
            setListaPartidas(partidas);
        });

        setSocket(newSocket);

       
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token, isAuthenticated]);

    return (
        <SocketContext.Provider value={{ socket, isConnected, availableGames: listaPartidas }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = (): SocketContextType => {
    const context = useContext(SocketContext);
    if (context === undefined) {
        throw new Error('useSocket must be used within SocketProvider');
    }
    return context;
};