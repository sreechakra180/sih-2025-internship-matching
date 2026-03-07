import React from 'react';
    import CompanyDashboard from '../components/CompanyDashboard';
    import { useAuth } from '../context/AuthContext';

    const CompanyDashboardPage: React.FC = () => {
      const { user } = useAuth();
      return <CompanyDashboard user={user} />;
    };

    export default CompanyDashboardPage;
