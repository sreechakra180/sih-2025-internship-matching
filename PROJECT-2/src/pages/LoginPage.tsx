import React from 'react';
    import { useNavigate } from 'react-router-dom';
    import Login from '../components/Login';
    import { useAuth } from '../context/AuthContext';

    const LoginPage: React.FC = () => {
      const { setUser } = useAuth();
      const navigate = useNavigate();

      const handleLogin = (type: string, id: string) => {
        setUser({ id, role: type, name: `Demo ${type}`, email: `${type}@example.com` });
        navigate(`/${type}`);
      };

      return <Login onLogin={handleLogin} />;
    };

    export default LoginPage;
