import React from 'react';
    import StudentDashboard from '../components/StudentDashboard';
    import { useAuth } from '../context/AuthContext';

    const StudentDashboardPage: React.FC = () => {
      const { user } = useAuth();
      return <StudentDashboard user={user} />;
    };

    export default StudentDashboardPage;
