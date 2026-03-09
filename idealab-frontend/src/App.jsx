import React, { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider }     from './context/AuthContext';
import { ThemeProvider }    from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

import ProtectedRoute   from './components/ProtectedRoute';
import Alert            from './components/Alert';
import Navbar           from './layouts/Navbar';
import DashboardLayout  from './layouts/DashboardLayout';

import HomePage     from './pages/HomePage';
import AboutPage    from './pages/AboutPage';
import FeaturesPage from './pages/FeaturesPage';
import ContactPage  from './pages/ContactPage';

import LoginPage    from './auth/LoginPage';
import SignupPage   from './auth/SignupPage';

import DashboardHome from './pages/dashboard/DashboardHome';
import ProfilePage   from './pages/dashboard/ProfilePage';
import IdeasPage     from './pages/dashboard/IdeasPage';
import ResultsPage   from './pages/dashboard/ResultsPage';
import PlanningPage  from './pages/dashboard/PlanningPage';
import GuidancePage  from './pages/dashboard/GuidancePage';
import SettingsPage  from './pages/dashboard/SettingsPage';

function AppContent() {
  const [alert, setAlert] = useState(null);
  const showAlert  = useCallback((msg, type='success') => setAlert({ msg, type, id: Date.now() }), []);
  const clearAlert = useCallback(() => setAlert(null), []);

  return (
    <>
      <Navbar onAlert={showAlert} />
      {alert && <Alert key={alert.id} message={alert.msg} type={alert.type} onClose={clearAlert} />}
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/about"    element={<AboutPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/contact"  element={<ContactPage onAlert={showAlert} />} />
        <Route path="/login"    element={<LoginPage  onAlert={showAlert} />} />
        <Route path="/signup"   element={<SignupPage onAlert={showAlert} />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index           element={<DashboardHome />} />
          <Route path="profile"  element={<ProfilePage  onAlert={showAlert} />} />
          <Route path="ideas"    element={<IdeasPage    onAlert={showAlert} />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="results/:id" element={<ResultsPage />} />
          <Route path="planning" element={<PlanningPage />} />
          <Route path="guidance" element={<GuidancePage />} />
          <Route path="settings" element={<SettingsPage onAlert={showAlert} />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
