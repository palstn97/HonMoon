import { type ReactNode, useState } from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  // 데모용 로컬 상태 (API 연동 전)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState<"bright" | "dark" | "outdoor">("bright");

  // 로그인 후 백엔드 연동되면 아래 값들은 store/쿼리에서 가져오세요.
  const userName = "김데모1";
  const profileImgUrl = ""; // 없으면 Header가 자동으로 /default_img.png 사용

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        isLoggedIn={isLoggedIn}
        userName={isLoggedIn ? userName : undefined}
        profileImgUrl={isLoggedIn ? profileImgUrl : undefined}
        currentTheme={theme}
        onChangeTheme={setTheme}
        onLoginClick={() => setIsLoggedIn(true)}
        onLogout={() => setIsLoggedIn(false)}
      />
      <main className="flex-1">
          {children}
      </main>
      <div>
        <Footer />
      </div>
    </div>
  );
}
