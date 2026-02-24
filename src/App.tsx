import Header from './components/Header';
import Hero from './components/Hero';
import HelpSection from './components/HelpSection';
import HelpUnravelSection from './components/HelpUnravelSection';
import HomDialysisSection from './components/HomDialysisSection';
import StoriesSection from './components/StoriesSection';
import KidneyWalkSection from './components/KidneyWalkSection';
import LatestNewsSection from './components/LatestNewsSection';
import NKFNearYouSection from './components/NKFNearYouSection';
import Footer from './components/Footer';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './admin/components/Dashboard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Navigate to="/loginuser" replace />} />
        <Route path="/loginuser" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div className="min-h-screen bg-white">
              <Header />
              <Dashboard />
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/" element={
          <div className="min-h-screen bg-white">
            <Header />
            <Hero />
            <HelpSection />
            <HelpUnravelSection />
            <HomDialysisSection />
            <StoriesSection />
            <KidneyWalkSection />
            <LatestNewsSection />
            <NKFNearYouSection />
            <Footer />
          </div>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
