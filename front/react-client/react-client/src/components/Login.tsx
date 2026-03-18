import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import './Auth.css';

interface LoginProps {
  onLogin?: (nickname: string, password: string) => Promise<boolean>;
}

const Login: React.FC<LoginProps> = () => {
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname || !password) return;
    
    console.log('Piloto identificado:', { nickname, password });
    
   // 🟢 Usa el login del contexto global
    const success = await login(nickname, password);

    if (success) {
      navigate('/menu-principal');
    }

  };

  return (
    <>
      <div className="full-background"></div>
      <div className="auth-page-wrapper">
        <div className="battle-card cyan-glow">
        <h2>Iniciar Sesión</h2>

        <form onSubmit={handleLogin} className="battle-form">
          <div className="form-field">
            <label>NickName</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label>Contraseña</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={4}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁' : '👁‍🗨'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-orange"
            disabled={!nickname || !password}
          >
            Iniciar Sesión
          </button>

          <div className="auth-footer">
            <span>¿Aún no tienes cuenta creada? </span>
            <Link to="/register" className="link-orange">Crear Cuenta</Link>
          </div>
        </form>
      </div>
      </div>
    </>
  );
};

export default Login;
