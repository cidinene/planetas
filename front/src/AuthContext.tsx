import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface User {
  name: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (name: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | false>(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedToken) setToken(storedToken);
  }, []);

  const login = async (name: string, password: string) => {
    try {
      console.log('Attempting login for', name);
     
      const options: RequestInit = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
      };
      console.log('Request payload:', options);
      const res = await fetch('/api/auth/login', options);

      if (!res.ok) {
        console.error('Login failed', res.status);
        return false;
      }

      const data = await res.json();
      // Expecting server to return { success: true, user: { name }, token: '...' }
      if (data && (data.token || data.user)) {
        const u = data.user ;
        const t = data.token ?? null;
        setUser(u);
        setToken(t);
        if (u) localStorage.setItem('user', JSON.stringify(u));
        if (t) localStorage.setItem('token', t);
        setIsAuthenticated(true);
        return true;
      }
      
      return false;
    } catch (err) {
      console.error('Login error', err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
