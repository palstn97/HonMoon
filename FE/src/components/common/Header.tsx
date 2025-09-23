// Header.tsx
import { useEffect, useRef, useState, type JSX } from 'react';
import { Sun, Moon, Cloud, LogOut, Menu, X } from 'lucide-react';
import clsx from 'clsx';

export type ThemeKey = 'bright' | 'dark' | 'outdoor';

type Props = {
  isLoggedIn: boolean;
  userName?: string;
  profileImgUrl?: string;
  currentTheme?: ThemeKey;
  onChangeTheme?: (t: ThemeKey) => void;
  onLoginClick?: () => void;
  onSignupClick?: () => void;
  onLogout?: () => void;
  transparent?: boolean;
  isSignupMode?: boolean;
};

export default function Header({
  isLoggedIn = false,
  isSignupMode = false,
  currentTheme = 'bright',
  onChangeTheme,
  onLoginClick,
  onLogout,
  transparent,
}: Props) {
  const [themeOpen, setThemeOpen] = useState(false);
  const [, setUserOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const themeRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null); // ✅ 토글 버튼 ref (외부클릭 예외)

  // 스크롤 상태
  useEffect(() => {
    const handleScroll = () =>
      setScrollY(window.pageYOffset || document.documentElement.scrollTop);
    handleScroll(); // 첫 렌더에서 현재 위치 반영
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 외부 클릭 닫기 (토글 버튼 클릭은 예외)
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;

      if (toggleBtnRef.current && toggleBtnRef.current.contains(t)) {
        // 토글 버튼 자체 클릭이면 무시 (즉시 닫힘 방지)
        return;
      }

      if (themeRef.current && !themeRef.current.contains(t)) setThemeOpen(false);
      if (userRef.current && !userRef.current.contains(t)) setUserOpen(false);
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(t)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  // ESC로 모바일 메뉴 닫기
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const themes: { key: ThemeKey; label: string; icon: JSX.Element }[] = [
    { key: 'bright', label: '밝은 홀', icon: <Sun size={16} /> },
    { key: 'dark', label: '어두운 홀', icon: <Moon size={16} /> },
    { key: 'outdoor', label: '야외 웨딩', icon: <Cloud size={16} /> },
  ];

  // transparent가 명시적으로 전달되지 않으면 스크롤 위치에 따라 자동 결정
  const shouldBeTransparent =
    transparent !== undefined ? transparent : scrollY <= 50;

  // 스크롤에 따른 배경 불투명도 계산
  const backgroundOpacity = shouldBeTransparent
    ? Math.min(scrollY / 100, 0.95)
    : 0.95;

  // 블러 효과도 스크롤에 따라 증가
  const blurAmount = shouldBeTransparent ? Math.min(scrollY / 20, 20) : 10;

  const headerStyle = {
    background: `rgba(255, 255, 255, ${backgroundOpacity})`,
    backdropFilter: `blur(${blurAmount}px)`,
    borderBottom: scrollY > 50 ? '1px solid rgba(218, 165, 32, 0.1)' : 'none',
    boxShadow: scrollY > 50 ? '0 4px 20px rgba(218, 165, 32, 0.05)' : 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  } as const;

  // 텍스트 색상 - amber 계열로 통일
  const textColor =
    shouldBeTransparent && scrollY < 100
      ? `rgba(139, 69, 19, ${Math.max(0.7, Math.min(1, 0.5 + scrollY / 200))})`
      : '#92400e'; // amber-800

  const hoverColor = shouldBeTransparent
    ? 'rgba(218, 165, 32, 0.8)'
    : '#d97706'; // amber-600

  return (
    <header className="w-full fixed top-0 left-0 z-50" style={headerStyle}>
      <div className="w-full h-24">
        <div className="w-full mx-auto px-6 md:px-20 h-full flex items-center justify-center">
          <div className="w-full px-2 md:px-6 py-6">
            <div className="w-full h-16 flex justify-between items-center">
              {/* 로고 섹션 */}
              <div className="flex items-center gap-3">
                <a href="/" className="flex items-center">
                  <img
                    className="h-12 md:h-16 w-auto block shrink-0 transition-all duration-300"
                    /* ✅ 항상 logo_2 고정 */
                    src="/logo_2.png"
                    alt="혼문 로고"
                    draggable={false}
                    style={{
                      filter:
                        shouldBeTransparent && scrollY < 50
                          ? 'drop-shadow(0 2px 4px rgba(139, 69, 19, 0.1))'
                          : 'none',
                    }}
                  />
                </a>
                {shouldBeTransparent && (
                  <span
                    className="hidden md:block text-lg font-light tracking-wider transition-all duration-300"
                    style={{
                      color: textColor,
                      fontFamily: 'Georgia, serif',
                      textShadow:
                        scrollY < 50
                          ? '0 1px 2px rgba(139, 69, 19, 0.1)'
                          : 'none',
                    }}
                  />
                )}
              </div>

              {/* 네비게이션 */}
              <nav className="hidden lg:block">
                <ul className="flex items-center gap-8 xl:gap-12 list-none m-0 p-0">
                  {[
                    { label: '홈', href: '/home' },
                    { label: '예산관리', href: '/budget' },
                    { label: '업체관리', href: '/vendors' },
                    { label: '커플관리', href: '/couple' },
                    { label: '최종 선택', href: '/decisions' },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center">
                      <a
                        href={item.href}
                        className="text-base font-medium leading-normal no-underline transition-all duration-300 hover:scale-105"
                        style={{
                          color: textColor,
                          fontFamily: 'Georgia, serif', // 항상 Georgia 사용
                          letterSpacing: '0.5px', // 항상 일정한 spacing
                          textShadow:
                            shouldBeTransparent && scrollY < 50
                              ? '0 1px 2px rgba(139, 69, 19, 0.1)'
                              : 'none',
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.color = hoverColor;
                          if (shouldBeTransparent) {
                            e.currentTarget.style.textShadow =
                              '0 2px 4px rgba(218, 165, 32, 0.3)';
                          }
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.color = textColor;
                          e.currentTarget.style.textShadow =
                            shouldBeTransparent && scrollY < 50
                              ? '0 1px 2px rgba(139, 69, 19, 0.1)'
                              : 'none';
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* 우측 버튼 영역 */}
              <div className="flex items-center gap-4">
                {/* 모바일 햄버거 메뉴 버튼 (애니메이션 + ref) */}
                <button
                  ref={toggleBtnRef}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu-panel"
                  className={clsx(
                    'lg:hidden w-10 h-10 rounded-lg flex items-center justify-center',
                    'transition-transform duration-300',
                    mobileMenuOpen && 'rotate-90'
                  )}
                  style={{
                    background: shouldBeTransparent
                      ? `rgba(255, 255, 255, ${Math.max(0.2, backgroundOpacity)})`
                      : 'rgba(0, 0, 0, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: shouldBeTransparent
                      ? '1px solid rgba(218, 165, 32, 0.2)'
                      : 'none',
                  }}
                >
                  {mobileMenuOpen ? (
                    <X className="transition-transform duration-300 scale-110" size={20} style={{ color: textColor }} />
                  ) : (
                    <Menu className="transition-transform duration-300" size={20} style={{ color: textColor }} />
                  )}
                </button>

                {isLoggedIn && (
                  <div className="relative hidden lg:block" ref={themeRef}>
                    <button
                      onClick={() => setThemeOpen((v) => !v)}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-2xl inline-flex justify-center items-center transition-all duration-300 hover:scale-110"
                      style={{
                        background: shouldBeTransparent
                          ? `rgba(255, 255, 255, ${Math.max(0.2, backgroundOpacity)})`
                          : 'rgba(0, 0, 0, 0.05)',
                        backdropFilter: 'blur(10px)',
                        border: shouldBeTransparent
                          ? '1px solid rgba(218, 165, 32, 0.2)'
                          : 'none',
                      }}
                      aria-haspopup="menu"
                      aria-expanded={themeOpen}
                      title="테마 선택"
                      onMouseEnter={(e) => {
                        if (shouldBeTransparent) {
                          e.currentTarget.style.background =
                            'rgba(218, 165, 32, 0.1)';
                          e.currentTarget.style.border =
                            '1px solid rgba(218, 165, 32, 0.4)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (shouldBeTransparent) {
                          e.currentTarget.style.background = `rgba(255, 255, 255, ${Math.max(
                            0.2,
                            backgroundOpacity,
                          )})`;
                          e.currentTarget.style.border =
                            '1px solid rgba(218, 165, 32, 0.2)';
                        }
                      }}
                    >
                      <Sun size={18} style={{ color: textColor }} />
                    </button>
                    {themeOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-44 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10 z-50"
                        style={{
                          background: 'rgba(255, 255, 255, 0.95)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(218, 165, 32, 0.1)',
                        }}
                      >
                        {themes.map((t) => {
                          const active =
                            (currentTheme ?? 'bright') === t.key;
                          return (
                            <button
                              key={t.key}
                              role="menuitem"
                              onClick={() => {
                                onChangeTheme?.(t.key);
                                setThemeOpen(false);
                              }}
                              className={clsx(
                                'w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200',
                                active
                                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50'
                                  : 'hover:bg-gradient-to-r hover:from-yellow-50/50 hover:to-orange-50/50'
                              )}
                              style={{
                                color: active ? '#DAA520' : '#64748B',
                                fontFamily: 'Georgia, serif',
                              }}
                            >
                              <span
                                className={active ? 'text-yellow-600' : 'text-gray-500'}
                              >
                                {t.icon}
                              </span>
                              {t.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {isLoggedIn ? (
                  <button
                    onClick={onLogout}
                    className="hidden lg:flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all duration-300 hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)', // 항상 amber 그라데이션
                      color: 'white',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(218, 165, 32, 0.3)', // 항상 amber 테두리
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
                      boxShadow: '0 8px 25px rgba(218, 165, 32, 0.3)', // 항상 amber 그림자
                      fontFamily: 'Georgia, serif', // 항상 Georgia
                      letterSpacing: '0.5px', // 항상 일정한 spacing
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        'linear-gradient(135deg, rgba(218, 165, 32, 1) 0%, rgba(184, 134, 11, 1) 100%)';
                      e.currentTarget.style.boxShadow =
                        '0 12px 30px rgba(218, 165, 32, 0.4)';
                      e.currentTarget.style.transform =
                        'translateY(-2px) scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)';
                      e.currentTarget.style.boxShadow =
                        '0 8px 25px rgba(218, 165, 32, 0.3)';
                      e.currentTarget.style.transform =
                        'translateY(0) scale(1.05)';
                    }}
                  >
                    <LogOut size={16} />
                    <span className="hidden md:inline">로그아웃</span>
                  </button>
                ) : isSignupMode ? (
                  <button
                    onClick={onLoginClick}
                    className="hidden lg:block px-4 py-2 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all duration-300 hover:scale-105"
                    style={{
                      background: `rgba(255, 255, 255, ${Math.max(0.2, backgroundOpacity)})`, // 항상 반투명 흰색 배경
                      color: textColor, // 항상 amber 계열 텍스트
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(218, 165, 32, 0.3)', // 항상 amber 테두리
                      fontFamily: 'Georgia, serif', // 항상 Georgia
                      letterSpacing: '0.5px', // 항상 일정한 spacing
                    }}
                  >
                    로그인
                  </button>
                ) : (
                  <div className="hidden lg:flex gap-2 md:gap-3">
                    <button
                      onClick={onLoginClick}
                      className="px-4 py-2 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all duration-300 hover:scale-105"
                      style={{
                        background: `rgba(255, 255, 255, ${Math.max(0.15, backgroundOpacity * 0.5)})`, // 항상 반투명 흰색 배경
                        color: textColor, // 항상 amber 계열 텍스트
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(218, 165, 32, 0.2)', // 항상 amber 테두리
                        fontFamily: 'Georgia, serif', // 항상 Georgia
                        letterSpacing: '0.5px', // 항상 일정한 spacing
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(218, 165, 32, 0.1)';
                        e.currentTarget.style.border = '1px solid rgba(218, 165, 32, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = `rgba(255, 255, 255, ${Math.max(0.15, backgroundOpacity * 0.5)})`;
                        e.currentTarget.style.border = '1px solid rgba(218, 165, 32, 0.2)';
                      }}
                    >
                      로그인
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ 모바일 메뉴 패널: 항상 렌더 + 클래스 토글로 슬라이드/페이드 애니메이션 */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
        className={clsx(
          'lg:hidden absolute top-full left-0 w-full z-40',
          'transition-all duration-300 ease-out will-change-transform',
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-[0.98] pointer-events-none'
        )}
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(218, 165, 32, 0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div className="px-6 py-4">
          <nav>
            <ul className="flex flex-col gap-4">
              {[
                { label: '홈', href: '/home' },
                { label: '예산관리', href: '/budget' },
                { label: '업체관리', href: '/vendors' },
                { label: '커플관리', href: '/couple' },
                { label: '최종 선택', href: '/final' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block py-3 px-4 text-base font-medium rounded-lg transition-all duration-300"
                    style={{
                      color: textColor,
                      fontFamily: 'Georgia, serif',
                      letterSpacing: '0.5px',
                      background: 'transparent',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'rgba(218, 165, 32, 0.1)';
                      e.currentTarget.style.color = hoverColor;
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = textColor;
                    }}
                    onClick={() => setMobileMenuOpen(false)} // 내부 링크 클릭 시 닫기
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 모바일에서 테마 선택과 로그인/로그아웃 버튼 */}
          <div
            className="mt-6 pt-4 border-t border-opacity-20"
            style={{ borderColor: hoverColor }}
          >
            {isLoggedIn && (
              <div className="mb-4">
                <p
                  className="text-sm font-medium mb-3"
                  style={{ color: textColor, fontFamily: 'Georgia, serif' }}
                >
                  테마 선택
                </p>
                <div className="flex gap-2">
                  {themes.map((t) => {
                    const active = (currentTheme ?? 'bright') === t.key;
                    return (
                      <button
                        key={t.key}
                        onClick={() => {
                          onChangeTheme?.(t.key);
                          setMobileMenuOpen(false);
                        }}
                        className={clsx(
                          'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200',
                          active
                            ? 'bg-gradient-to-r from-yellow-50 to-orange-50'
                            : 'hover:bg-gradient-to-r hover:from-yellow-50/50 hover:to-orange-50/50'
                        )}
                        style={{
                          color: active ? '#DAA520' : '#64748B',
                          fontFamily: 'Georgia, serif',
                        }}
                      >
                        <span className={active ? 'text-yellow-600' : 'text-gray-500'}>
                          {t.icon}
                        </span>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    onLogout?.();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 w-full justify-center"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)',
                    color: 'white',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '0.5px',
                    boxShadow: '0 8px 25px rgba(218, 165, 32, 0.3)',
                  }}
                >
                  <LogOut size={16} />
                  로그아웃
                </button>
              ) : (
                <button
                  onClick={() => {
                    onLoginClick?.();
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 w-full"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)',
                    color: 'white',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '0.5px',
                    boxShadow: '0 8px 25px rgba(218, 165, 32, 0.3)',
                  }}
                >
                  로그인
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
