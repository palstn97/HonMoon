// src/App.tsx
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/home';
import Budget from './pages/budget';

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/budget" element={<Budget />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
