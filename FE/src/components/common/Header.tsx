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
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () =>
      setScrollY(window.pageYOffset || document.documentElement.scrollTop);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (toggleBtnRef.current && toggleBtnRef.current.contains(t)) return;
      if (themeRef.current && !themeRef.current.contains(t))
        setThemeOpen(false);
      if (userRef.current && !userRef.current.contains(t)) setUserOpen(false);
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(t)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [mobileMenuOpen]);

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

  const shouldBeTransparent =
    transparent !== undefined ? transparent : scrollY <= 50;

  const backgroundOpacity = shouldBeTransparent
    ? Math.min(scrollY / 100, 0.95)
    : 0.95;

  const blurAmount = shouldBeTransparent ? Math.min(scrollY / 20, 20) : 10;

  const headerClasses = clsx(
    'w-full fixed top-0 left-0 z-50 transition-all duration-300 ease-out',
    scrollY > 50 && 'border-b border-amber-200/40 shadow-lg shadow-amber-500/5',
  );

  const textColorClass =
    shouldBeTransparent && scrollY < 100
      ? 'text-amber-800/70'
      : 'text-amber-800';

  const hoverColorClass = 'hover:text-amber-600';

  return (
    <header
      className={clsx(headerClasses, 'bg-white/95 backdrop-blur-md')}
      style={{
        backgroundColor: `rgba(255, 255, 255, ${backgroundOpacity})`,
        backdropFilter: `blur(${blurAmount}px)`,
      }}
    >
      <div className="w-full h-24">
        <div className="w-full mx-auto px-6 md:px-20 h-full flex items-center justify-center">
          <div className="w-full px-2 md:px-6 py-6">
            <div className="w-full h-16 flex justify-between items-center">
              {/* 로고 */}
              <div className="flex items-center gap-3">
                <a href="/home" className="flex items-center">
                  <img
                    className={clsx(
                      'h-12 md:h-16 w-auto block shrink-0 transition-all duration-300',
                      shouldBeTransparent && scrollY < 50 && 'drop-shadow-sm',
                    )}
                    src="/logo_2.png"
                    alt="혼문 로고"
                    draggable={false}
                  />
                </a>
                {shouldBeTransparent && (
                  <span
                    className={clsx(
                      'hidden md:block text-lg font-light tracking-wider transition-all duration-300',
                      '[font-family:Georgia,serif]',
                      textColorClass,
                      scrollY < 50 && 'drop-shadow-sm',
                    )}
                  />
                )}
              </div>

              {/* 네비 */}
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
                        className={clsx(
                          'text-base font-medium leading-normal no-underline transition-all duration-300 hover:scale-105',
                          '[font-family:Georgia,serif] tracking-wide',
                          textColorClass,
                          hoverColorClass,
                          shouldBeTransparent &&
                            scrollY < 50 &&
                            'drop-shadow-sm',
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* 우측 */}
              <div className="flex items-center gap-4">
                {/* 모바일 토글 */}
                <button
                  ref={toggleBtnRef}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu-panel"
                  className={clsx(
                    'lg:hidden w-10 h-10 rounded-lg flex items-center justify-center',
                    'transition-transform duration-300 backdrop-blur-md',
                    'bg-white/20 border border-amber-200/30',
                    'hover:bg-white/30',
                    mobileMenuOpen && 'rotate-90',
                  )}
                >
                  {mobileMenuOpen ? (
                    <X
                      className={clsx(
                        'transition-transform duration-300 scale-110',
                        textColorClass,
                      )}
                      size={20}
                    />
                  ) : (
                    <Menu
                      className={clsx(
                        'transition-transform duration-300',
                        textColorClass,
                      )}
                      size={20}
                    />
                  )}
                </button>

                {isLoggedIn && (
                  <div
                    className="hover:cursor-pointer relative hidden lg:block"
                    ref={themeRef}
                  >
                    <button
                      onClick={() => setThemeOpen((v) => !v)}
                      className={clsx(
                        'w-10 h-10 md:w-12 md:h-12 rounded-2xl inline-flex justify-center items-center',
                        'transition-all duration-300 hover:scale-110 backdrop-blur-md',
                        'hover:cursor-pointer',
                        shouldBeTransparent
                          ? 'bg-white/20 border border-amber-200/20 hover:bg-amber-100/10 hover:border-amber-200/40'
                          : 'bg-black/5 border-none',
                      )}
                      aria-haspopup="menu"
                      aria-expanded={themeOpen}
                      title="테마 선택"
                    >
                      <Sun size={18} className={textColorClass} />
                    </button>
                    {themeOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-44 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10 z-50 bg-white/95 backdrop-blur-xl border border-amber-200/10"
                      >
                        {themes.map((t) => {
                          const active = (currentTheme ?? 'bright') === t.key;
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
                                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 text-amber-600'
                                  : 'hover:bg-gradient-to-r hover:from-yellow-50/50 hover:to-orange-50/50 text-gray-500',
                                '[font-family:Georgia,serif]',
                              )}
                            >
                              <span
                                className={
                                  active ? 'text-yellow-600' : 'text-gray-500'
                                }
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
                    className={clsx(
                      'hidden lg:flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-xl',
                      'text-sm md:text-base font-medium transition-all duration-300',
                      'bg-gradient-to-br from-amber-600 to-amber-700',
                      'hover:from-amber-700 hover:to-amber-800',
                      'text-white border border-amber-300/30',
                      'shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40',
                      '[font-family:Georgia,serif] tracking-wide',
                      'hover:scale-105 hover:-translate-y-0.5',
                      'backdrop-blur-md',
                    )}
                  >
                    <LogOut size={16} />
                    <span className="hidden md:inline hover:cursor-pointer">
                      로그아웃
                    </span>
                  </button>
                ) : isSignupMode ? (
                  <button
                    onClick={onLoginClick}
                    className={clsx(
                      'hidden lg:block px-4 py-2 md:px-6 md:py-3 rounded-xl',
                      'text-sm md:text-base font-medium transition-all duration-300 hover:scale-105',
                      'bg-white/20 hover:bg-amber-50/50 backdrop-blur-md',
                      'border border-amber-300/30 hover:border-amber-400/60',
                      '[font-family:Georgia,serif] tracking-wide',
                      'hover:cursor-pointer',
                      textColorClass,
                      hoverColorClass,
                    )}
                  >
                    로그인
                  </button>
                ) : (
                  <div className="hidden lg:flex gap-2 md:gap-3">
                    <button
                      onClick={onLoginClick}
                      className={clsx(
                        'px-4 py-2 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium',
                        'transition-all duration-300 hover:scale-105',
                        'bg-white/15 hover:bg-amber-50/30 backdrop-blur-md',
                        'border border-amber-200/30 hover:border-amber-400/40',
                        '[font-family:Georgia,serif] tracking-wide',
                        textColorClass,
                        hoverColorClass,
                      )}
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

      {/* ✅ 모바일 메뉴 패널 (className 하나로 통합) */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
        className={clsx(
          'lg:hidden absolute top-full left-0 w-full z-40',
          'bg-white/95 backdrop-blur-xl border-b border-amber-200/10 shadow-2xl shadow-black/10',
          'transition-all duration-300 ease-out will-change-transform',
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-[0.98] pointer-events-none',
        )}
      >
        <div className="px-6 py-4">
          <nav>
            <ul className="flex flex-col gap-4">
              {[
                { label: '홈', href: '/home' },
                { label: '예산관리', href: '/budget' },
                { label: '업체관리', href: '/vendors' },
                { label: '커플관리', href: '/couple' },
                { label: '최종 선택', href: '/decisions' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={clsx(
                      'block py-3 px-4 text-base font-medium rounded-lg transition-all duration-300',
                      '[font-family:Georgia,serif] tracking-wide',
                      'hover:bg-amber-50/30',
                      textColorClass,
                      hoverColorClass,
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 모바일 테마/로그인 섹션 */}
          <div className="mt-6 pt-4 border-t border-amber-800/20">
            {isLoggedIn && (
              <div className="mb-4">
                <p
                  className={clsx(
                    'text-sm font-medium mb-3 [font-family:Georgia,serif]',
                    textColorClass,
                  )}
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
                          '[font-family:Georgia,serif]',
                          active
                            ? 'bg-gradient-to-r from-yellow-50 to-orange-50 text-amber-600'
                            : 'hover:bg-gradient-to-r hover:from-yellow-50/50 hover:to-orange-50/50 text-gray-500',
                        )}
                      >
                        <span
                          className={
                            active ? 'text-yellow-600' : 'text-gray-500'
                          }
                        >
                          {t.icon}
                        </span>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <ul className="flex flex-col gap-4">
              {isLoggedIn ? (
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      onLogout?.();
                      setMobileMenuOpen(false);
                    }}
                    className={clsx(
                      'flex items-center gap-2 py-3 px-4 text-base font-medium rounded-lg transition-all duration-300 cursor-pointer',
                      '[font-family:Georgia,serif] tracking-wide',
                      'hover:bg-amber-50/30',
                      textColorClass,
                      hoverColorClass,
                    )}
                  >
                    <LogOut size={16} />
                    로그아웃
                  </a>
                </li>
              ) : (
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      onLoginClick?.();
                      setMobileMenuOpen(false);
                    }}
                    className={clsx(
                      'block py-3 px-4 text-base font-medium rounded-lg transition-all duration-300 cursor-pointer',
                      '[font-family:Georgia,serif] tracking-wide',
                      'hover:bg-amber-50/30',
                      textColorClass,
                      hoverColorClass,
                    )}
                  >
                    로그인
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
