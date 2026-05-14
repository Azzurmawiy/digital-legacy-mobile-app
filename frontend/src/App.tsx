import type { ReactElement } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Vault from './components/Vault';
import Memories from './components/Memories';
import Beneficiaries from './components/Beneficiaries';
import DMSConfig from './components/DMSConfig';
import Login from './components/Login';
import Register from './components/Register';
import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import './App.css';

const PrivateRoute = ({ children }: { children: ReactElement }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const MainLayout = () => {
  const { logout } = useAuthStore();
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="top-header glass-panel">
          <div className="header-content">
            <h1 className="gradient-text">Digital Legacy</h1>
            <div className="user-profile">
              <button onClick={logout} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Logout</button>
              <div className="avatar">JD</div>
            </div>
          </div>
        </header>
        
        <div className="page-content animate-fade-in">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vault" element={<Vault />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/beneficiaries" element={<Beneficiaries />} />
            <Route path="/settings" element={<DMSConfig />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

function App() {
  useEffect(() => {
    const initCapacitor = async () => {
      if (Capacitor.isNativePlatform()) {
        // Configure Status Bar
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#0B0C10' }); // var(--bg-main)
        
        // Hide Splash Screen
        await SplashScreen.hide();
      }
    };
    initCapacitor();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<PrivateRoute><MainLayout /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
