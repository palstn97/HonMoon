// src/components/common/Header.tsx (Figma 코드 기반 - 스크린샷과 동일한 간격/톤)
import { useEffect, useRef, useState, type JSX } from "react";
import { Sun, Moon, Cloud, Home, Wallet, Heart, LogOut, ChevronDown } from "lucide-react";

export type ThemeKey = "bright" | "dark" | "outdoor";

type Props = {
  isLoggedIn: boolean;
  userName?: string;               // ex) "김데모1"
  profileImgUrl?: string;          // 있으면 사진, 없으면 분홍 원형 + 이니셜
  currentTheme?: ThemeKey;
  onChangeTheme?: (t: ThemeKey) => void;
  onLoginClick?: () => void;
  onLogout?: () => void;
};

const NAV_TEXT = "#374151";    // gray-700
const NAV_HOVER = "#e81a72";   // 분홍 hover

export default function Header({
  isLoggedIn,
  userName,
  profileImgUrl,
  currentTheme = "bright",
  onChangeTheme,
  onLoginClick,
  onLogout,
}: Props) {
  const [themeOpen, setThemeOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setThemeOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const themes: { key: ThemeKey; label: string; icon: JSX.Element }[] = [
    { key: "bright", label: "밝은 홀", icon: <Sun size={16} /> },
    { key: "dark", label: "어두운 홀", icon: <Moon size={16} /> },
    { key: "outdoor", label: "야외 웨딩", icon: <Cloud size={16} /> },
  ];

  return (
    <header className="w-full">
      {/* 상단 바: h-20, blur, 경계선 (스크린샷 스타일) */}
      <div className="w-full h-20 bg-white/95 backdrop-blur-[6px]">
        {/* 전체 고정 폭 1440px, 좌우 80px 여백(px-20) */}
        <div className="max-w-[1440px] mx-auto px-20 h-full flex items-center">
          {/* 내부 컨테이너 1280px */}
          <div className="w-full max-w-[1280px] px-6 py-4">
            {/* 실제 헤더 행: 좌/중/우 */}
            <div className="w-full h-12 inline-flex justify-between items-center">
              {/* 좌측 로고 – 스샷 비율 */}
              <div className="w-24 h-10 flex justify-start items-center gap-3">
                <a href="/" className="flex items-center">
                  <img className="w-16 h-16" src="/logo.png" alt="혼문 로고" />
                </a>
                <div className="w-12 h-8" />
              </div>

              {/* 가운데 내비 – 정확한 간격 gap-8 */}
              <nav>
              <ul className="w-96 h-6 flex justify-start items-center gap-[48px] list-none m-0 p-0">
                {[
                  { label: "홈", href: "/" },
                  { label: "예산관리", href: "/budget" },
                  { label: "업체관리", href: "/vendors" },
                  { label: "커플관리", href: "/couple" },
                  { label: "최종 선택", href: "/final" },
                ].map((item) => (
                  <li key={item.label} className="h-6 flex items-center">
                    <a
                      href={item.href}
                      className="text-base font-medium leading-normal font-['Roboto'] no-underline"
                      style={{ color: NAV_TEXT }}
                      onMouseOver={(e) => (e.currentTarget.style.color = NAV_HOVER)}
                      onMouseOut={(e) => (e.currentTarget.style.color = NAV_TEXT)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              </nav>

              {/* 우측 – 테마 아이콘 + 유저 박스 */}
              <div className="w-52 h-12 flex justify-start items-center gap-4">
                {/* 테마: 로그인 상태에서만 보이기 */}
                {isLoggedIn && (
                  <div className="w-10 h-10" ref={themeRef}>
                    <button
                      onClick={() => setThemeOpen((v) => !v)}
                      className="w-10 h-10 rounded-xl inline-flex justify-center items-center hover:bg-black/5"
                      aria-haspopup="menu"
                      aria-expanded={themeOpen}
                      title="테마 선택"
                    >
                      <Sun size={18} className="text-gray-500" />
                    </button>
                    {themeOpen && (
                      <div
                        role="menu"
                        className="absolute right-20 mt-2 w-44 rounded-2xl bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] ring-1 ring-black/5 overflow-hidden"
                      >
                        {themes.map((t) => {
                          const active = (currentTheme ?? "bright") === t.key;
                          return (
                            <button
                              key={t.key}
                              role="menuitem"
                              onClick={() => {
                                onChangeTheme?.(t.key);
                                setThemeOpen(false);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2.5 text-[15px] hover:bg-black/5 ${
                                active ? "text-pink-600 bg-pink-50" : "text-slate-700"
                              }`}
                            >
                              <span className={active ? "text-pink-600" : "text-gray-500"}>{t.icon}</span>
                              {t.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 유저 박스 */}
                {isLoggedIn ? (
                  <div className="w-40 h-12 relative" ref={userRef}>
                    <button
                      onClick={() => setUserOpen((v) => !v)}
                      className="w-40 h-12 px-4 py-2 rounded-xl inline-flex justify-start items-center gap-3 hover:bg-black/5"
                      aria-haspopup="menu"
                      aria-expanded={userOpen}
                    >
                      {/* 아바타 */}
                      {profileImgUrl ? (
                        <span className="w-8 h-8 rounded-full overflow-hidden flex justify-center items-center">
                          <img src={profileImgUrl} alt="프로필" className="w-full h-full object-cover" />
                        </span>
                      ) : (
                        <span className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold grid place-items-center">{userName?.[0] ?? ""}</span>
                      )}

                      {/* 이름 */}
                      <span className="text-gray-700 text-base font-medium font-['Roboto'] leading-normal">{userName}</span>

                      {/* 화살표 */}
                      <ChevronDown size={16} className="text-gray-500" />
                    </button>

                    {userOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] ring-1 ring-black/5 overflow-hidden"
                      >
                        <a href="/" role="menuitem" className="flex items-center gap-3 px-3 py-2.5 text-[15px] text-slate-700 hover:bg-black/5">
                          <Home size={16} className="text-gray-600" /> 홈
                        </a>
                        <a href="/budget" role="menuitem" className="flex items-center gap-3 px-3 py-2.5 text-[15px] text-slate-700 hover:bg-black/5">
                          <Wallet size={16} className="text-gray-600" /> 예산 관리
                        </a>
                        <a href="/couple" role="menuitem" className="flex items-center gap-3 px-3 py-2.5 text-[15px] text-slate-700 hover:bg-black/5">
                          <Heart size={16} className="text-gray-600" /> 커플 관리
                        </a>
                        <div className="my-1 h-px bg-black/5" />
                        <button role="menuitem" onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-[15px] text-rose-600 hover:bg-black/5">
                          <LogOut size={16} /> 로그아웃
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={onLoginClick}
                    className="h-12 px-4 rounded-xl text-base font-medium text-white bg-gradient-to-r from-pink-500 to-rose-500 shadow-sm hover:opacity-95"
                  >
                    로그인
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
