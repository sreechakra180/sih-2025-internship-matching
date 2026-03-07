import React from 'react';
    import AdminDashboard from '../components/AdminDashboard';
    import { useAuth } from '../context/AuthContext';

    const AdminDashboardPage: React.FC = () => {
      const { user } = useAuth();
      return <AdminDashboard user={user} />;
    };

    export default AdminDashboardPage;
