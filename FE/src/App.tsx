// src/App.tsx
import './App.css';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/home';
import Budget from './pages/budget';
import Vendors from './pages/Vendors';

import Landing from './pages/Landing';
import { AuthProvider } from './contexts/AuthContext';
import Checklist from './pages/Checklist';

function App() {
  const navigate = useNavigate();

  return (
    <AuthProvider>
      <MainLayout>
        <Routes>
          <Route
            path="/checklist"
            element={<Checklist onComplete={() => navigate('/home')} />}
          />
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/vendors" element={<Vendors />} />
        </Routes>
      </MainLayout>
    </AuthProvider>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

export default AppWrapper;
