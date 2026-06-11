import React from 'react';
import { Routes, Route, useSearchParams, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import WarningPage from './pages/WarningPage';
import Dashboard from './pages/Dashboard';
import EmailDetailPage from './pages/EmailDetailPage';
import ProfilePage from './pages/ProfilePage';

const RootRoute = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const name = searchParams.get('name');

  if (email) {
    localStorage.setItem('user_email', email);
    if (name) localStorage.setItem('user_name', name);
    return <Navigate to="/dashboard" replace />;
  }

  if (localStorage.getItem('user_email')) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LoginPage />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRoute />} />
      <Route path="/warning" element={<WarningPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/email/:id" element={<EmailDetailPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}

export default App;
