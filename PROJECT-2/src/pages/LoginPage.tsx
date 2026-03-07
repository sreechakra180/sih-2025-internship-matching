import React from 'react';
    import Login from '../components/Login';

    const LoginPage: React.FC = () => {
      const handleLogin = (type: string, id: string) => {
        // Redirect to appropriate dashboard based on user type
        if (type === 'student') {
          window.location.href = '/student';
        } else if (type === 'company') {
          window.location.href = '/company';
        } else if (type === 'admin') {
          window.location.href = '/admin';
        }
      };

      return <Login onLogin={handleLogin} />;
    };

    export default LoginPage;
