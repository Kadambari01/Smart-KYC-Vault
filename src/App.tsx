import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import { ToastContainer } from './components/Toast';
import { OnboardingModal } from './components/OnboardingModal';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { DashboardLayout } from './components/DashboardLayout';
import { Vault } from './pages/Vault';
import { AutoFill } from './pages/AutoFill';
import { ConsentManager } from './pages/ConsentManager';
import { AuditTrail } from './pages/AuditTrail';
import { Settings } from './pages/Settings';
import './App.css';

function App() {
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const hasSeenOnboarding = useStore((state) => state.hasSeenOnboarding);
  const completeOnboarding = useStore((state) => state.completeOnboarding);

  return (
    <BrowserRouter>
      <ToastContainer />
      {isAuthenticated && !hasSeenOnboarding && (
        <OnboardingModal onComplete={completeOnboarding} />
      )}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard/vault" replace />} />
          <Route path="vault" element={<Vault />} />
          <Route path="autofill" element={<AutoFill />} />
          <Route path="consent" element={<ConsentManager />} />
          <Route path="audit" element={<AuditTrail />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
