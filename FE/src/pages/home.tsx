// Home.tsx
import React, { useEffect, useRef, useState } from 'react';
import { useUserStore } from '../store/useUserStore';
import JourneySimple from '../components/card/JourneySimple';

export default function Home() {
  const { isLoggedIn, user } = useUserStore();

  // 샘플 여정 데이터 (동일)
  const journeyData = [
    {
      title: '웨딩 드레스 & 정장 준비',
      subtitle:
        '웨딩드레스, 정장, 신발, 속옷, 액세서리 등 신랑신부 의상을 준비하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '웨딩드레스', completed: true },
        { label: '정장', completed: true },
        { label: '신발', completed: false },
        { label: '속옷', completed: false },
      ],
      theme: 'yellow' as const,
      status: 'in-progress' as const,
      progress: 60,
    },
    {
      title: '웨딩촬영 준비하기',
      subtitle:
        '스냅촬영, 본식촬영 스튜디오 예약 및 촬영 일정을 잡는 단계입니다.',
      badge: '2024.02',
      items: [
        { label: '스튜디오 예약', completed: true },
        { label: '촬영 일정', completed: false },
        { label: '메이크업', completed: false },
      ],
      theme: 'yellow' as const,
      status: 'in-progress' as const,
      progress: 33,
    },
    {
      title: '스드메 & 웨딩 준비',
      subtitle:
        '스튜디오, 드레스, 메이크업 예약 및 웨딩홀 계약을 진행하는 단계입니다.',
      badge: '2024.01',
      items: [
        { label: '웨딩홀', completed: true },
        { label: '스튜디오', completed: true },
        { label: '드레스', completed: true },
        { label: '메이크업', completed: false },
      ],
      theme: 'orange' as const,
      status: 'in-progress' as const,
      progress: 75,
    },
    {
      title: '신혼 여행지 정하기',
      subtitle:
        '허니문 여행지 선정, 항공편 예약, 숙소 예약 등을 준비하는 단계입니다.',
      badge: '2024.04',
      items: [
        { label: '여행지 선정', completed: false },
        { label: '항공편', completed: false },
        { label: '숙소', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 인비테이션 제작',
      subtitle: '청첩장 디자인 선택, 인쇄, 발송 준비를 하는 단계입니다.',
      badge: '2024.02',
      items: [
        { label: '디자인 선택', completed: false },
        { label: '인쇄', completed: false },
        { label: '발송', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 답례품 선정',
      subtitle: '하객들에게 드릴 답례품을 선정하고 주문하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '답례품 선정', completed: false },
        { label: '주문', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 플라워 & 부케',
      subtitle:
        '신부 부케, 웨딩홀 장식용 꽃, 부토니아 등을 준비하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '신부 부케', completed: false },
        { label: '장식용 꽃', completed: false },
        { label: '부토니아', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 헤어 & 메이크업',
      subtitle:
        '웨딩 당일 헤어스타일과 메이크업을 결정하고 리허설을 진행합니다.',
      badge: '2024.03',
      items: [
        { label: '헤어스타일', completed: false },
        { label: '메이크업', completed: false },
        { label: '리허설', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '혼인신고',
      subtitle: '혼인신고서 작성 및 제출, 필요 서류 준비를 하는 단계입니다.',
      badge: '언제든',
      items: [
        { label: '서류 준비', completed: false },
        { label: '신고서 작성', completed: false },
        { label: '제출', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
  ];

  // ───────────────── Hero Slider (로그인 시 상단 오렌지 영역 대체) ─────────────────
  const heroImages = [
    '/coupleImg/couple_img_1.jpg',
    '/coupleImg/couple_img_2.jpg',
    '/coupleImg/couple_img_3.jpg',
    '/coupleImg/couple_img_4.jpg',
  ];

  const [index, setIndex] = useState(0);
  const [isHover, setIsHover] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const DURATION = 3500;

  const go = (to: number) =>
    setIndex(() => (to + heroImages.length) % heroImages.length);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  // 자동재생: 호버 중/뷰포트 밖에서는 일시정지
  useEffect(() => {
    const el = heroRef.current;
    let visible = true;

    const start = () => {
      if (intervalRef.current) return;
      intervalRef.current = window.setInterval(() => {
        if (!isHover && visible) setIndex((v) => (v + 1) % heroImages.length);
      }, DURATION);
    };
    const stop = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    // 가시성 관찰
    const io =
      el &&
      new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        },
        { threshold: 0.3 },
      );

    if (el && io) io.observe(el);
    start();

    return () => {
      stop();
      if (el && io) io.disconnect();
    };
  }, [isHover, heroImages.length]);

  // 키보드로 좌우 이동
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-theme-bg">
        <div style={{ padding: '32px 24px', marginBottom: '24px' }}>
          <div style={{ maxWidth: '1142px', margin: '0 auto' }}>
            <div
              ref={heroRef}
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              style={{
                position: 'relative',
                height: '450px',
                borderRadius: '12px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)', // 로딩 전 배경
                isolation: 'isolate',
              }}
              aria-roledescription="carousel"
              aria-label="커플 사진 슬라이드"
            >
              {/* 슬라이드 트랙 (이 블록으로 교체) */}
              <div
                style={{
                  position: 'relative',
                  height: '100%',
                  overflow: 'hidden',
                }}
              >
                {/* 가로 트랙 */}
                <div
                  style={{
                    display: 'flex',
                    width: `${heroImages.length * 100}%`,
                    height: '100%',
                    transform: `translateX(-${
                      (index * 100) / heroImages.length
                    }%)`,
                    transition: 'transform .6s cubic-bezier(0.22,1,0.36,1)',
                  }}
                >
                  {heroImages.map((src, i) => (
                    <div
                      key={src + i}
                      style={{
                        width: `${100 / heroImages.length}%`,
                        height: '100%',
                        position: 'relative',
                        flexShrink: 0,
                      }}
                      aria-hidden={index !== i}
                    >
                      <img
                        src={src}
                        alt={`커플 사진 ${i + 1}`}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          filter: 'brightness(0.95) contrast(1.05)', // 사진 보정(선택)
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* 스크림(어둡게) */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 55%, rgba(0,0,0,0) 100%)',
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-start',
                    padding: '32px 36px 40px',
                  }}
                >
                  <div
                    style={{
                      maxWidth: 720,
                      color: '#fff',
                      padding: '16px 20px',
                    }}
                  >
                    <h1
                      style={{
                        fontSize: 28,
                        lineHeight: 1.25,
                        fontWeight: 800,
                        margin: '0 0 8px 0',
                        textShadow: '0 1px 2px rgba(0,0,0,.45)',
                      }}
                    >
                      안녕하세요, {user.name}님!
                    </h1>
                    <p
                      style={{
                        fontSize: 15,
                        margin: '0 0 14px 0',
                        opacity: 0.9,
                        textShadow: '0 1px 2px rgba(0,0,0,.35)',
                      }}
                    >
                      결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        flexWrap: 'wrap',
                      }}
                    >
                      <button
                        style={{
                          padding: '10px 14px',
                          borderRadius: 9999,
                          background: 'rgba(255,255,255,.96)',
                          color: '#111827',
                          border: '1px solid rgba(17,24,39,.06)',
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: '.2px',
                          cursor: 'pointer',
                          transition:
                            'transform .15s ease, box-shadow .15s ease, background .15s',
                          boxShadow: '0 10px 20px rgba(0,0,0,.18)',
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-1px)';
                          e.currentTarget.style.background = '#fff';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.background =
                            'rgba(255,255,255,.96)';
                        }}
                      >
                        웨딩 일정 등록하기 →
                      </button>

                      <button
                        style={{
                          padding: '8px 10px',
                          borderRadius: 9999,
                          background: 'rgba(255,255,255,.12)',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,.25)',
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'background .15s ease',
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.background =
                            'rgba(255,255,255,.18)')
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.background =
                            'rgba(255,255,255,.12)')
                        }
                      >
                        나중에 볼게요
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 좌우 네비게이션 */}
              <button
                aria-label="이전 사진"
                onClick={prev}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                 
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)',
                }}
              >
                ‹
              </button>
              <button
                aria-label="다음 사진"
                onClick={next}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)',
                }}
              >
                ›
              </button>

              {/* 인디케이터 */}
              <div
                role="tablist"
                aria-label="슬라이드 인디케이터"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 14,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={index === i}
                    aria-label={`${i + 1}번 슬라이드로 이동`}
                    onClick={() => go(i)}
                    style={{
                      width: index === i ? 26 : 10,
                      height: 10,
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,.7)',
                      background:
                        index === i
                          ? 'rgba(255,255,255,.95)'
                          : 'rgba(255,255,255,.6)',
                      transition: 'width .25s ease, background .2s ease',
                      cursor: 'pointer',
                      backdropFilter: 'blur(2px)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 메인 콘텐츠 (기존 그대로) */}
        <div
          style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#111827',
                margin: '0',
              }}
            >
              결혼준비 여정
            </h2>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>총 9개</span>
          </div>

          <div style={{ marginBottom: '48px' }}>
            {journeyData.map((journey, i) => (
              <JourneySimple
                key={i}
                index={i}
                title={journey.title}
                subtitle={journey.subtitle}
                badge={journey.badge}
                items={journey.items}
                theme={journey.theme}
                status={journey.status}
                progress={journey.progress}
              />
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '48px',
            }}
          >
            <button
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              ←
            </button>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>1</span>
            <button
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              →
            </button>
            <span
              style={{ fontSize: '14px', color: '#6b7280', marginLeft: 16 }}
            >
              2/3페이지
            </span>
          </div>
        </div>

        {/* 하단 섹션 (그대로) */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '64px 24px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '1142px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#111827',
                margin: '0 0 16px 0',
              }}
            >
              완벽한 웨딩을 위한 모든 것
            </h2>
            <p
              style={{
                fontSize: '16px',
                color: '#6b7280',
                margin: '0 0 48px 0',
              }}
            >
              체계적인 준비로 완벽한 결혼식을 만들어 보세요. 모든 단계를
              도와드립니다.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '32px',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              {/* 카드 4개 (동일) */}
              <FeatureCard
                bg="#dbeafe"
                dot="#3b82f6"
                title="체계적 관리"
                desc="모든 준비 과정을 단계별로"
              />
              <FeatureCard
                bg="#fce7f3"
                dot="#ec4899"
                title="맞춤 플래닝"
                desc="개인별 맞춤 계획 수립"
              />
              <FeatureCard
                bg="#fef2f2"
                dot="#ef4444"
                title="예산 관리"
                desc="스마트한 예산 계획"
              />
              <FeatureCard
                bg="#f0fdf4"
                dot="#22c55e"
                title="실시간 추적"
                desc="진행 상황 실시간 확인"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 로그인 X 화면은 기존 그대로
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            혼문에 오신 것을 환영합니다 💕
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            완벽한 결혼준비를 위한 당신의 웨딩 플래너
          </p>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            혼문과 함께하는 완벽한 결혼준비
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📅
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                체계적인 일정 관리
              </h3>
              <p className="text-gray-600">
                결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💕
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                맞춤형 체크리스트
              </h3>
              <p className="text-gray-600">
                개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🎁
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                스마트 예산 관리
              </h3>
              <p className="text-gray-600">
                웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 작은 프리젠테이션 카드 컴포넌트
function FeatureCard({
  bg,
  dot,
  title,
  desc,
}: {
  bg: string;
  dot: string;
  title: string;
  desc: string;
}) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          width: 48,
          height: 48,
          backgroundColor: bg,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px',
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            backgroundColor: dot,
            borderRadius: '50%',
          }}
        />
      </div>
      <h3
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: '#111827',
          margin: '0 0 8px 0',
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>{desc}</p>
    </div>
  );
}
