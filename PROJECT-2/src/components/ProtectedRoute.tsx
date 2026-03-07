import React from 'react';
    import { Navigate, useLocation } from 'react-router-dom';
    import { useAuth } from '../context/AuthContext';

    interface ProtectedRouteProps {
      role: string;
      children: React.ReactNode;
    }

    const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ role, children }) => {
      const { user } = useAuth();
      const location = useLocation();

      if (!user || user.role !== role) {
        return <Navigate to="/login" state={{ from: location }} replace />;
      }

      return <>{children}</>;
    };

    export default ProtectedRoute;
