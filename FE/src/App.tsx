// src/App.tsx
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/home';
import Budget from './pages/budget';
import Couple from './pages/Couple/couple';

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/budget" element={<Budget />} />
          <Route path='/couple' element={<Couple />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
