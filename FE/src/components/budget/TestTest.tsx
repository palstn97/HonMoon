// src/components/TransactionTest.jsx
import { useState } from "react";
import { useUserStore } from "../..//store/useUserStore"; // ✅ zustand import

export default function TransactionTest() {
  const [transactions, setTransactions] = useState([]); // 거래내역 저장
  const [loading, setLoading] = useState(false); // 로딩 상태
  const token = useUserStore((state) => state.token); // ✅ store에서 토큰 가져오기

  const fetchTransactions = async () => {
    if (!token) {
      console.warn("⚠️ 로그인 토큰이 없습니다.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/cards/transactions`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`, // ✅ JWT 추가
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setTransactions(data);
    } catch (err) {
      console.error("거래내역 요청 실패:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "16px", border: "1px solid #ddd" }}>
      <h2>거래내역 테스트</h2>
      <button onClick={fetchTransactions}>거래내역 불러오기</button>

      {loading && <p>불러오는 중...</p>}

      <ul>
        {transactions.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
