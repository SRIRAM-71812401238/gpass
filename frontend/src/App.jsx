import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import SecurityDashboard from './pages/SecurityDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App(){
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><StudentDashboard/></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute roles={['tutor','warden','hod']}><StaffDashboard/></ProtectedRoute>} />
        <Route path="/security" element={<ProtectedRoute roles={['security']}><SecurityDashboard/></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
