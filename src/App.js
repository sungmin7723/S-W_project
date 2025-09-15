import React from 'react';
// 1. Routes와 Route를 react-router-dom에서 가져옵니다.
import { Routes, Route } from 'react-router-dom';

// 2. 보여줄 페이지 컴포넌트들을 import 합니다.
import LoginPage from './pages/login/login';
import DashboardPage from './pages/dashboard/dashboard'; // 대시보드 페이지도 추가해봅시다.
import './App.css';

// 3. 홈페이지 역할을 할 간단한 컴포넌트를 만들어봅시다.
function HomePage() {
  return (
    <div>
      <h1>홈페이지입니다.</h1>
      <p>로그인 페이지로 이동해보세요.</p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

export default App;