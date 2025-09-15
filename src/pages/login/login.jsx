import React, { useState } from 'react';
import './login.css';

const LoginPage = () => {
  // 입력 필드의 상태를 관리하기 위한 useState 훅
  const [storeCode, setStoreCode] = useState('');
  const [password, setPassword] = useState('');

  // 폼 제출 이벤트를 처리하는 함수
  const handleSubmit = (event) => {
    event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    
    if (!storeCode || !password) {
      alert('매장 고유 코드와 비밀번호를 모두 입력해주세요.');
      return;
    }

    // TODO: 실제 서버로 로그인 요청을 보내는 로직 구현
    console.log('로그인 시도:', {
      storeCode: storeCode,
      password: password,
    });
    
    // 예시: 로그인 성공 시
    alert(`${storeCode} 매장으로 로그인되었습니다. 환영합니다!`);
    // 로그인 성공 후 메인 대시보드 페이지로 이동하는 로직을 추가할 수 있습니다.
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-header">점주님, 환영합니다!</h2>
        <p className="login-subheader">매출 분석을 위해 로그인해주세요.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            value={storeCode}
            onChange={(e) => setStoreCode(e.target.value)}
            placeholder="매장 고유 코드"
            className="login-input"
            aria-label="매장 고유 코드"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            className="login-input"
            aria-label="비밀번호"
          />
          <button type="submit" className="login-button">
            로그인
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;