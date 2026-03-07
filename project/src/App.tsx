import React, { useState, useEffect } from 'react';
import { User, Building2, Shield, Users, Briefcase, Brain, TrendingUp, Target, BarChart3 } from 'lucide-react';
import StudentDashboard from './components/StudentDashboard';
import CompanyDashboard from './components/CompanyDashboard';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import { generateMockData } from './utils/mockDataGenerator';

type UserRole = 'student' | 'company' | 'admin';

interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize mock data
    generateMockData();
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-lg text-gray-600">Initializing AI Systems...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-bold text-xl text-gray-900">SmartIntern AI</span>
                </div>
              </div>
              <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <Target className="h-4 w-4" />
                  <span>10,000+ Parameters</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>AI Fairness</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <BarChart3 className="h-4 w-4" />
                  <span>Real-time Matching</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {user.role === 'student' && <User className="h-5 w-5 text-blue-600" />}
                {user.role === 'company' && <Building2 className="h-5 w-5 text-emerald-600" />}
                {user.role === 'admin' && <Shield className="h-5 w-5 text-purple-600" />}
                <span className="font-medium text-gray-900">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {user.role === 'student' && <StudentDashboard user={user} />}
        {user.role === 'company' && <CompanyDashboard user={user} />}
        {user.role === 'admin' && <AdminDashboard user={user} />}
      </main>
    </div>
  );
}

export default App;