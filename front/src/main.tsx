import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SocketProvider, } from './SocketContext.tsx'
import { GameContextProvider } from './GameContext.tsx'
import { AuthProvider } from './AuthContext';





createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <SocketProvider>
        <GameContextProvider >
          <App />
        </GameContextProvider>
      </SocketProvider>
    </AuthProvider>
  </StrictMode>,
)
