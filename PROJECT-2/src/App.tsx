import React from 'react';
    import { Routes, Route } from 'react-router-dom';
    import LoginPage from './pages/LoginPage';
    import SignUpPage from './pages/SignUpPage';
    import StudentDashboard from './pages/StudentDashboard';
    import CompanyDashboard from './pages/CompanyDashboard';
    import AdminDashboard from './pages/AdminDashboard';
    import { AuthProvider } from './context/AuthContext';
    import ProtectedRoute from './components/ProtectedRoute';

    function App() {
      return (
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
            <Route path="/company" element={<ProtectedRoute role="company"><CompanyDashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="*" element={<LoginPage />} />
          </Routes>
        </AuthProvider>
      );
    }

    export default App;
