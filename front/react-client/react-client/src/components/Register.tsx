import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

interface RegisterProps {
  onRegister?: (username: string, email: string, password: string) => Promise<boolean>;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) return;
    
    console.log('Nuevo recluta detectado:', { username, email, password });
    
    if (onRegister) {
      const success = await onRegister(username, email, password);
      if (success) {
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      <div className="full-background"></div>
      <div className="auth-page-wrapper">
        <div className="battle-card orange-glow">
        <h2>Registro</h2>
        <p>Crear perfil</p>

        <form onSubmit={handleRegister} className="battle-form">
          <div className="form-field">
            <label>Nickname</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
            />
          </div>

          <div className="form-field">
            <label>Correo</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
                minLength={6}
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
            disabled={!username || !email || !password}
          >
            Crear Perfil
          </button>

          <div className="auth-footer">
            <span>¿Ya tienes cuenta creada? </span>
            <Link to="/login" className="link-cyan">Volver a Iniciar sesión</Link>
          </div>
        </form>
      </div>
      </div>
    </>
  );
};

export default Register;
