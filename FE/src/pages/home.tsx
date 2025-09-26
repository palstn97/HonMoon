import { useEffect, useRef, useState, useCallback } from 'react';
import { useUserStore } from '../store/useUserStore';
import { useJourneyStore } from '../store/useJourneyStore';
import { useChecklistStore } from '../store/useChecklistStore';
import { useChecklistMetaStore } from '../store/useChecklistMetaStore'; // 추가
import JourneySimple from '../components/card/JourneySimple';
import JourneyForm from '../components/card/JourneyForm';

// EditChecklistModal 컴포넌트
interface EditChecklistModalProps {
  open: boolean;
  onClose: () => void;
  initial: {
    badge: string;
    status: string;
    progress: number;
  };
  onSave: (data: any) => void;
}

const EditChecklistModal = ({ open, onClose, initial, onSave }: EditChecklistModalProps) => {
  const [badge, setBadge] = useState(initial.badge);
  const [status, setStatus] = useState(initial.status);
  const [progress, setProgress] = useState(initial.progress);

  // 추가: initial 값 변경 시 상태 동기화
  useEffect(() => {
    setBadge(initial.badge);
    setStatus(initial.status);
    setProgress(initial.progress);
  }, [initial.badge, initial.status, initial.progress]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-4">카테고리 수정</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">날짜</label>
            <input
              type="date"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">상태</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="upcoming">예정</option>
              <option value="in-progress">진행중</option>
              <option value="completed">완료</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">진행률: {progress}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
        
        <div className="flex gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
          >
            취소
          </button>
          <button
            onClick={() => onSave({ badge, status, progress })}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const { isLoggedIn, user } = useUserStore();
  const { getSortedJourneys, addJourney, deleteJourney, updateJourney } = useJourneyStore();
  const { items: checklistItems, fetchItems, isLoading, error, setCoupleId } = useChecklistStore();
  
  // 추가: 체크리스트 메타데이터 스토어 사용
  const { 
    getCategoryMeta, 
    updateCategoryMeta, 
    hideCategory, 
    isCategoryHidden 
  } = useChecklistMetaStore();

  const sortedJourneys = getSortedJourneys();

  // 폼 모달 상태
  const [isFormOpen, setIsFormOpen] = useState(false);

  // 수정 모달 상태
  const [editModal, setEditModal] = useState<{
    isOpen: boolean;
    type: 'checklist' | 'journey';
    data: any;
    category?: string;
  }>({
    isOpen: false,
    type: 'checklist',
    data: null,
  });

  // 폼 핸들러
  const handleAddJourneyOpen = () => setIsFormOpen(true);
  const handleFormCancel = () => setIsFormOpen(false);
  const handleFormSubmit = (data: Parameters<typeof addJourney>[0]) => {
    addJourney(data);
    setIsFormOpen(false);
  };

  // 수정: 체크리스트 카테고리 수정 핸들러 - 메타데이터 스토어 사용
  const handleEditChecklist = (category: string) => {
    const existingMeta = getCategoryMeta(category);
    const progress = existingMeta?.progress ?? getCategoryProgress(category);
    const status = existingMeta?.status ?? getCategoryStatus(category);
    const badge = existingMeta?.badge ?? formatDate();
    
    setEditModal({
      isOpen: true,
      type: 'checklist',
      category,
      data: {
        badge,
        status,
        progress,
      }
    });
  };

  // 수정: 체크리스트 카테고리 삭제 핸들러 - 메타데이터 스토어 사용
  const handleDeleteChecklistCategory = (category: string) => {
    if (window.confirm(`"${category} 준비" 항목을 삭제하시겠습니까?`)) {
      hideCategory(category);
    }
  };

  // Journey 수정 핸들러
  const handleEditJourney = (journey: any) => {
    setEditModal({
      isOpen: true,
      type: 'journey',
      data: journey,
    });
  };

  // 수정: 수정 저장 핸들러 - 메타데이터 스토어에 저장
  const handleSaveEdit = (editData: any) => {
    if (editModal.type === 'checklist' && editModal.category) {
      // 체크리스트 카테고리 메타데이터 스토어에 저장
      updateCategoryMeta(editModal.category, editData);
      console.log('체크리스트 카테고리 수정:', editModal.category, editData);
    } else if (editModal.type === 'journey') {
      updateJourney(editModal.data.id, editData);
    }
    setEditModal({ isOpen: false, type: 'checklist', data: null });
  };

  // 컴포넌트 마운트 시 데이터 로드
  useEffect(() => {
    if (isLoggedIn && user) {
      const coupleId = user.coupleId || 20;
      console.log('커플 ID 설정:', coupleId);
      setCoupleId(coupleId);
      fetchItems();
    }
  }, [isLoggedIn, user, setCoupleId, fetchItems]);

  // 수정: 체크리스트 카테고리별 그룹화 - 메타데이터 스토어에서 숨김 확인
  const getChecklistsByCategory = () => {
    if (!checklistItems || checklistItems.length === 0) return {};
    
    const grouped: { [key: string]: typeof checklistItems } = {};
    
    checklistItems.forEach(item => {
      const category = item.categoryName || '기타';
      // 숨겨진 카테고리 제외 (메타데이터 스토어 사용)
      if (isCategoryHidden(category)) return;
      
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(item);
    });
    
    return grouped;
  };

  const checklistsByCategory = getChecklistsByCategory();

  // 수정: 카테고리별 진행률 계산 - 메타데이터 스토어 우선 사용
  const getCategoryProgress = (category: string) => {
    const meta = getCategoryMeta(category);
    if (meta && typeof meta.progress === 'number') {
      return meta.progress;
    }
    
    const categoryItems = checklistItems.filter(item => 
      (item.categoryName || '기타') === category
    );
    const completedCount = categoryItems.filter(item => item.isCompleted).length;
    return categoryItems.length > 0 ? Math.round((completedCount / categoryItems.length) * 100) : 0;
  };

  // 수정: 카테고리별 상태 계산 - 타입 안전성 개선
  const getCategoryStatus = (category: string): 'upcoming' | 'in-progress' | 'completed' => {
    const meta = getCategoryMeta(category);
    if (meta && meta.status) {
      const status = meta.status as string;
      // 문자열 비교로 타입 에러 회피
      if (status === 'pending' || status === 'upcoming') return 'upcoming';
      if (status === 'in-progress') return 'in-progress';
      if (status === 'completed') return 'completed';
      return 'upcoming'; // 기본값
    }
    
    const progress = getCategoryProgress(category);
    if (progress === 100) return 'completed';
    if (progress > 0) return 'in-progress';
    return 'upcoming';
  };

  // 수정: 카테고리별 날짜 가져오기 - 메타데이터 스토어 우선 사용
  const getCategoryBadge = (category: string) => {
    const meta = getCategoryMeta(category);
    if (meta && meta.badge) {
      return meta.badge;
    }
    return formatDate() + '-01';
  };

  // 카테고리별 색상 테마
  const getCategoryTheme = (category: string): 'yellow' | 'orange' | 'blue' | 'green' => {
    const themes: { [key: string]: 'yellow' | 'orange' | 'blue' | 'green' } = {
      '웨딩홀': 'orange',
      '스튜디오': 'blue',
      '드레스': 'yellow',
      '메이크업': 'yellow',
      '허니문': 'green',
      '신혼여행': 'green',
      '신촌집': 'blue',
      '기타': 'blue'
    };
    return themes[category] || 'blue';
  };

  // 날짜 포맷팅
  const formatDate = () => {
    return new Date().toISOString().slice(0, 7);
  };

  // Hero Slider 관련 코드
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

  const go = useCallback((to: number) => {
    setIndex((to + heroImages.length) % heroImages.length);
  }, [heroImages.length]);

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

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

    const io = el && new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.3 }
    );

    if (el && io) io.observe(el);
    start();

    return () => {
      stop();
      if (el && io) io.disconnect();
    };
  }, [isHover, heroImages.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-theme-bg">
        {/* Hero Section */}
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
                background: 'linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)',
                isolation: 'isolate',
              }}
            >
              <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                <div
                  style={{
                    display: 'flex',
                    width: `${heroImages.length * 100}%`,
                    height: '100%',
                    transform: `translateX(-${(index * 100) / heroImages.length}%)`,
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
                    >
                      <img
                        src={src}
                        alt={`커플 사진 ${i + 1}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          filter: 'brightness(0.95) contrast(1.05)',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 55%, rgba(0,0,0,0) 100%)',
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
                  <div style={{ maxWidth: 720, color: '#fff', padding: '16px 20px' }}>
                    <h1 style={{
                      fontSize: 28,
                      lineHeight: 1.25,
                      fontWeight: 800,
                      margin: '0 0 8px 0',
                      textShadow: '0 1px 2px rgba(0,0,0,.45)',
                    }}>
                      안녕하세요, {user.name}님!
                    </h1>
                    <p style={{
                      fontSize: 15,
                      margin: '0 0 14px 0',
                      opacity: 0.9,
                      textShadow: '0 1px 2px rgba(0,0,0,.35)',
                    }}>
                      결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
                    </p>
                    <button
                      onClick={handleAddJourneyOpen}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 9999,
                        background: 'rgba(255,255,255,.96)',
                        color: '#111827',
                        border: '1px solid rgba(17,24,39,.06)',
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 10px 20px rgba(0,0,0,.18)',
                      }}
                    >
                      웨딩 일정 등록하기 →
                    </button>
                  </div>
                </div>
              </div>

              <button onClick={prev} style={{
                position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
                width: 44, height: 44, background: 'rgba(255, 255, 255, 0.2)',
                border: 'none', borderRadius: '50%', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', fontWeight: 'bold', color: '#1f2937'
              }}>‹</button>

              <button onClick={next} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                width: 44, height: 44, background: 'rgba(255, 255, 255, 0.2)',
                border: 'none', borderRadius: '50%', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', fontWeight: 'bold', color: '#1f2937'
              }}>›</button>

              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 14,
                display: 'flex', justifyContent: 'center', gap: 8,
              }}>
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    style={{
                      width: index === i ? 26 : 10, height: 10, borderRadius: 999,
                      border: '1px solid rgba(255,255,255,.7)',
                      background: index === i ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.6)',
                      cursor: 'pointer', transition: 'width .25s ease, background .2s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
          {isLoading && (
            <div style={{ textAlign: 'center', padding: '48px 24px' }}>
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
              <p style={{ color: '#6b7280' }}>체크리스트를 불러오는 중...</p>
            </div>
          )}

          {error && (
            <div style={{
              textAlign: 'center', padding: '48px 24px', backgroundColor: '#fef2f2',
              borderRadius: '12px', border: '1px solid #fecaca', marginBottom: '24px'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⚠️</div>
              <p style={{ color: '#dc2626', marginBottom: '16px' }}>{error}</p>
              <button
                onClick={() => fetchItems()}
                style={{
                  padding: '8px 16px', borderRadius: '8px', background: '#dc2626',
                  color: '#fff', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer'
                }}
              >
                다시 시도
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px',
              }}>
                <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', margin: 0 }}>
                  결혼준비 여정
                </h2>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>
                  총 {Object.keys(checklistsByCategory).length + sortedJourneys.length}개
                </span>
              </div>

              <div style={{ marginBottom: '48px' }}>
                {/* 수정: 체크리스트 카테고리 - 메타데이터 적용 + 삭제 버튼 추가 */}
                {Object.entries(checklistsByCategory).map(([category, items], i) => (
                  <div key={category} style={{ position: 'relative', marginBottom: 12 }}>
                    <JourneySimple
                      index={i}
                      title={`${category} 준비`}
                      subtitle={`${category}와 관련된 항목들을 진행하고 있습니다.`}
                      badge={getCategoryBadge(category)}
                      items={items.map(item => ({
                        label: item.categoryName || '항목',
                        completed: item.isCompleted
                      })).slice(0, 4)}
                      theme={getCategoryTheme(category)}
                      status={getCategoryStatus(category)}
                      progress={getCategoryProgress(category)}
                    />
                    <div className="mt-2 flex justify-end gap-2">
                      <button
                        onClick={() => handleEditChecklist(category)}
                        className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm text-blue-700 hover:bg-blue-100"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => handleDeleteChecklistCategory(category)}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}

                {/* Journey 데이터 */}
                {sortedJourneys.map((j, i) => (
                  <div key={j.id} style={{ position: 'relative', marginBottom: 12 }}>
                    <JourneySimple
                      index={i + Object.keys(checklistsByCategory).length}
                      title={j.title}
                      subtitle={j.subtitle}
                      badge={j.badge}
                      items={j.items}
                      theme={j.theme}
                      status={j.status === "done" ? "completed" : j.status}
                      progress={j.progress}
                    />
                    <div className="mt-2 flex justify-end gap-2">
                      <button
                        onClick={() => handleEditJourney(j)}
                        className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm text-blue-700 hover:bg-blue-100"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => deleteJourney(j.id)}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}

                {/* 데이터가 없을 때 */}
                {Object.keys(checklistsByCategory).length === 0 && sortedJourneys.length === 0 && (
                  <div style={{
                    textAlign: 'center', padding: '48px 24px', color: '#6b7280',
                    backgroundColor: '#f9fafb', borderRadius: '12px', border: '2px dashed #d1d5db'
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
                      아직 등록된 여정이 없습니다
                    </h3>
                    <p style={{ marginBottom: '24px' }}>
                      체크리스트를 완료하거나 새로운 웨딩 일정을 등록해 보세요
                    </p>
                    <button
                      onClick={handleAddJourneyOpen}
                      style={{
                        padding: '8px 16px', borderRadius: '8px', background: '#f59e0b',
                        color: '#fff', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      웨딩 일정 등록하기
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* 모달들 */}
        {isFormOpen && (
          <JourneyForm onSubmit={handleFormSubmit} onCancel={handleFormCancel} />
        )}

        {editModal.isOpen && (
          <EditChecklistModal
            open={editModal.isOpen}
            onClose={() => setEditModal({ isOpen: false, type: 'checklist', data: null })}
            initial={editModal.data as any}
            onSave={handleSaveEdit}
          />
        )}
      </div>
    );
  }

  // 로그인하지 않은 경우
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            혼문에 오신 것을 환영합니다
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