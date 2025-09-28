// pages/home.tsx
import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useUserStore } from '../store/useUserStore';
import { useJourneyStore } from '../store/useJourneyStore';
import { useChecklistStore } from '../store/useChecklistStore';
import { useChecklistMetaStore } from '../store/useChecklistMetaStore';
import JourneySimple from '../components/card/JourneySimple';
import JourneyForm from '../components/card/JourneyForm';
import JourneyEditable from '../components/card/JourneyEditable';
import EditChecklistModal from '../components/modal/EditChecklistModal';

/* =========================
   공용 Status 타입 & 가드
   ========================= */
type Status = 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
const isStatus = (v: unknown): v is Status =>
  v === 'upcoming' ||
  v === 'in-progress' ||
  v === 'completed' ||
  v === 'cancelled';

/* =========================
   결혼예정일 저장/계산 유틸
   ========================= */
const WEDDING_DATE_KEY = 'wedding_planned_date';

const getWeddingPlannedDate = (): string | null =>
  typeof window !== 'undefined' ? localStorage.getItem(WEDDING_DATE_KEY) : null;

const setWeddingPlannedDate = (iso: string) => {
  if (typeof window !== 'undefined')
    localStorage.setItem(WEDDING_DATE_KEY, iso);
};

// YYYY-MM-DD → 오늘 기준 남은 일수
const diffDaysFromToday = (iso: string | null): number | null => {
  if (!iso) return null;
  const t = new Date(iso);
  if (isNaN(t.getTime())) return null;
  const today = new Date();
  const a = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const b = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
};

const formatDotDate = (iso: string): string => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
};

/* 진행률 계산 헬퍼 */
const calcProgress = (items: Array<{ completed: boolean }>) => {
  const done = items.filter((i) => i.completed).length;
  return items.length ? Math.round((done / items.length) * 100) : 0;
};

/* 정렬용 배지 파서 (스토어와 동일 로직) */
const parseBadge = (badge: string) => {
  if (!badge) return Number.POSITIVE_INFINITY;
  if (badge.trim() === '언제든') return Number.POSITIVE_INFINITY;

  const full = badge.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
  if (full) {
    const [_, y, m, d, hh, mm] = full;
    return new Date(+y, +m - 1, +d, +hh, +mm).getTime();
  }
  const ym = badge.match(/^(\d{4})\.(\d{2})$/);
  if (ym) {
    const [__, y, m] = ym;
    return new Date(+y, +m - 1, 1, 0, 0).getTime();
  }
  return Number.POSITIVE_INFINITY;
};

export default function Home() {
  const { isLoggedIn, user } = useUserStore();

  // journeys 상태
  const journeys = useJourneyStore((s) => s.journeys);
  const addJourney = useJourneyStore((s) => s.addJourney);
  const deleteJourney = useJourneyStore((s) => s.deleteJourney);
  const updateJourney = useJourneyStore((s) => s.updateJourney);

  const {
    items: checklistItems,
    fetchItems,
    isLoading,
    error,
    setCoupleId,
  } = useChecklistStore();

  const {
    getCategoryMeta,
    updateCategoryMeta,
    hideCategory,
    isCategoryHidden,
  } = useChecklistMetaStore();

  const sortedJourneys = useMemo(
    () =>
      [...journeys].sort((a, b) => parseBadge(a.badge) - parseBadge(b.badge)),
    [journeys],
  );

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

  // 결혼예정일 상태 + 숨겨진 date input ref
  const [weddingDate, setWeddingDate] = useState<string | null>(
    getWeddingPlannedDate(),
  );
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const openNativeDatePicker = () => {
    const el = dateInputRef.current;
    if (!el) return;
    if (typeof (el as any).showPicker === 'function') {
      (el as any).showPicker();
      return;
    }
    el.focus();
    el.click();
  };

  // 폼 핸들러
  const handleAddJourneyOpen = () => setIsFormOpen(true);
  const handleFormCancel = () => setIsFormOpen(false);
  const handleFormSubmit = (data: Parameters<typeof addJourney>[0]) => {
    addJourney(data);
    setIsFormOpen(false);
  };

  // 체크리스트 수정/삭제
  const handleEditChecklist = (category: string) => {
    const existingMeta = getCategoryMeta(category);
    const progress = existingMeta?.progress ?? getCategoryProgress(category);
    const status = existingMeta?.status ?? getCategoryStatus(category);
    const badge = existingMeta?.badge ?? formatDate();

    setEditModal({
      isOpen: true,
      type: 'checklist',
      category,
      data: { badge, status, progress },
    });
  };

  const handleDeleteChecklistCategory = (category: string) => {
    if (window.confirm(`"${category} 준비" 항목을 삭제하시겠습니까?`)) {
      hideCategory(category);
    }
  };

  const handleEditJourney = (journey: any) => {
    setEditModal({
      isOpen: true,
      type: 'journey',
      data: journey,
    });
  };

  const handleSaveEdit = (editData: any) => {
    if (editModal.type === 'checklist' && editModal.category) {
      updateCategoryMeta(editModal.category, editData);
    } else if (editModal.type === 'journey') {
      updateJourney(editModal.data.id, editData);
    }
    setEditModal({ isOpen: false, type: 'checklist', data: null });
  };

  // 데이터 로드 + 예정일 복원
  useEffect(() => {
    if (isLoggedIn && user) {
      const coupleId = user.coupleId || 20;
      setCoupleId(coupleId);
      fetchItems();
    }
    const savedWedding = getWeddingPlannedDate();
    if (savedWedding) setWeddingDate(savedWedding);
  }, [isLoggedIn, user, setCoupleId, fetchItems]);

  // 체크리스트 그룹화
  const getChecklistsByCategory = () => {
    if (!checklistItems || checklistItems.length === 0) return {};
    const grouped: { [key: string]: typeof checklistItems } = {};
    checklistItems.forEach((item) => {
      const category = item.categoryName || '기타';
      if (isCategoryHidden(category)) return;
      if (!grouped[category]) grouped[category] = [];
      grouped[category].push(item);
    });
    return grouped;
  };

  const checklistsByCategory = getChecklistsByCategory();

  // 카테고리별 진행률/상태/날짜/테마
  const getCategoryProgress = (category: string) => {
    const meta = getCategoryMeta(category);
    if (meta && typeof meta.progress === 'number') return meta.progress;
    const categoryItems = checklistItems.filter(
      (item) => (item.categoryName || '기타') === category,
    );
    const completedCount = categoryItems.filter(
      (item) => item.isCompleted,
    ).length;
    return categoryItems.length > 0
      ? Math.round((completedCount / categoryItems.length) * 100)
      : 0;
  };

  const getCategoryStatus = (category: string): Status => {
    const meta = getCategoryMeta(category);
    if (meta && meta.status) {
      const s = String(meta.status);
      if (s === 'in-progress') return 'in-progress';
      if (s === 'completed') return 'completed';
      if (s === 'cancelled') return 'cancelled';
      return 'upcoming';
    }
    const progress = getCategoryProgress(category);
    if (progress === 100) return 'completed';
    if (progress > 0) return 'in-progress';
    return 'upcoming';
  };

  const getCategoryBadge = (category: string) => {
    const meta = getCategoryMeta(category);
    if (meta && meta.badge) return meta.badge;
    return formatDate() + '-01';
  };

  const getCategoryTheme = (
    category: string,
  ): 'yellow' | 'orange' | 'blue' | 'green' => {
    const themes: { [key: string]: 'yellow' | 'orange' | 'blue' | 'green' } = {
      웨딩홀: 'orange',
      스튜디오: 'blue',
      드레스: 'yellow',
      메이크업: 'yellow',
      허니문: 'green',
      신혼여행: 'green',
      신촌집: 'blue',
      기타: 'blue',
    };
    return themes[category] || 'blue';
  };

  // YYYY-MM
  const formatDate = () => new Date().toISOString().slice(0, 7);

  // Hero Slider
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

  const go = useCallback(
    (to: number) => {
      setIndex((to + heroImages.length) % heroImages.length);
    },
    [heroImages.length],
  );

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  if (isLoggedIn && user) {
    const daysLeft = diffDaysFromToday(weddingDate);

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
              <div
                style={{
                  position: 'relative',
                  height: '100%',
                  overflow: 'hidden',
                }}
              >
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
                    <button
                      className="cursor-pointer"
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

              <button
                className="cursor-pointer"
                onClick={prev}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#1f2937',
                }}
              >
                ‹
              </button>

              <button
                className="cursor-pointer"
                onClick={next}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#1f2937',
                }}
              >
                ›
              </button>

              <div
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
                    className="cursor-pointer"
                    key={i}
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
                      cursor: 'pointer',
                      transition: 'width .25s ease, background .2s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div
          style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}
        >
          {isLoading && (
            <div style={{ textAlign: 'center', padding: '48px 24px' }}>
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
              <p style={{ color: '#6b7280' }}>체크리스트를 불러오는 중...</p>
            </div>
          )}

          {error && (
            <div
              style={{
                textAlign: 'center',
                padding: '48px 24px',
                backgroundColor: '#fef2f2',
                borderRadius: '12px',
                border: '1px solid #fecaca',
                marginBottom: '24px',
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⚠️</div>
              <p style={{ color: '#dc2626', marginBottom: '16px' }}>{error}</p>
              <button
                className="cursor-pointer"
                onClick={() => fetchItems()}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: '#dc2626',
                  color: '#fff',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                다시 시도
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <>
              {/* ===== 결혼예정일 배너 ===== */}
              <div className="flex items-center justify-between mb-6 pl-8 pt-6">
                {weddingDate ? (
                  <p className="text-2xl font-bold text-gray-600">
                    결혼식까지 앞으로{' '}
                    <span className="font-bold text-rose-500">
                      {daysLeft ?? 0}
                    </span>
                    일 남았어요!{' '}
                    <span className="ml-2 text-sm text-gray-400">
                      ({formatDotDate(weddingDate)})
                    </span>
                  </p>
                ) : (
                  <p className="text-lg text-gray-700">
                    결혼식까지 얼마나 남았나요?
                  </p>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {/* 숨겨진 네이티브 date 입력 */}
                  <input
                    ref={dateInputRef}
                    type="date"
                    value={weddingDate ?? ''}
                    onChange={(e) => {
                      const iso = e.target.value;
                      setWeddingDate(iso);
                      setWeddingPlannedDate(iso);
                    }}
                    aria-hidden="true"
                    tabIndex={-1}
                    style={{
                      position: 'absolute',
                      opacity: 0,
                      width: 0,
                      height: 0,
                      pointerEvents: 'none',
                    }}
                  />

                  <button
                    className="cursor-pointer"
                    type="button"
                    onClick={openNativeDatePicker}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 10,
                      background: '#f59e0b',
                      color: '#fff',
                      fontSize: 13,
                      fontWeight: 700,
                      padding: '10px 14px',
                      border: '1px solid rgba(17,24,39,.08)',
                      cursor: 'pointer',
                    }}
                  >
                    {weddingDate ? '변경' : '입력하기'}
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '48px' }}>
                {/* 체크리스트 카테고리 카드들 */}
                {Object.entries(checklistsByCategory).map(
                  ([category, items], i) => (
                    <div
                      key={category}
                      style={{ position: 'relative', marginBottom: 12 }}
                    >
                      <JourneySimple
                        index={i}
                        title={`${category} 준비`}
                        subtitle={`${category}와 관련된 항목들을 진행하고 있습니다.`}
                        badge={getCategoryBadge(category)}
                        items={items
                          .map((item) => ({
                            label: item.categoryName || '항목',
                            completed: item.isCompleted,
                          }))
                          .slice(0, 4)}
                        theme={getCategoryTheme(category)}
                        status={getCategoryStatus(category)}
                        progress={getCategoryProgress(category)}
                        onEdit={() => handleEditChecklist(category)}
                        onDelete={() => handleDeleteChecklistCategory(category)}
                        actionLayout="stack"
                      />
                    </div>
                  ),
                )}

                {/* Journey 카드들 */}
                {sortedJourneys.map((j, i) => (
                  <div
                    key={j.id}
                    style={{ position: 'relative', marginBottom: 12 }}
                  >
                    <JourneySimple
                      index={i + Object.keys(checklistsByCategory).length}
                      title={j.title}
                      subtitle={j.subtitle}
                      badge={j.badge}
                      items={j.items}
                      theme={j.theme}
                      status={
                        j.status === 'done'
                          ? 'completed'
                          : isStatus(j.status)
                          ? j.status
                          : 'upcoming'
                      }
                      progress={j.progress}
                      onEdit={() => handleEditJourney(j)}
                      onDelete={() => deleteJourney(j.id)}
                      onUpdateDescription={(next) => {
                        updateJourney(j.id, { subtitle: next });
                      }}
                      onChangeItem={(itemIndex, nextItem) => {
                        const items = [...j.items];
                        items[itemIndex] = nextItem;
                        updateJourney(j.id, {
                          items,
                          progress: calcProgress(items),
                        });
                      }}
                      onDeleteItem={(itemIndex) => {
                        const items = j.items.filter(
                          (_, idx) => idx !== itemIndex,
                        );
                        updateJourney(j.id, {
                          items,
                          progress: calcProgress(items),
                        });
                      }}
                      onAddItem={(label) => {
                        const items = [...j.items, { label, completed: false }];
                        updateJourney(j.id, {
                          items,
                          progress: calcProgress(items),
                        });
                      }}
                    />
                  </div>
                ))}

                {/* 데이터가 없을 때 */}
                {Object.keys(checklistsByCategory).length === 0 &&
                  sortedJourneys.length === 0 && (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        color: '#6b7280',
                        backgroundColor: '#f9fafb',
                        borderRadius: '12px',
                        border: '2px dashed #d1d5db',
                      }}
                    >
                      <div
                        style={{ fontSize: '48px', marginBottom: '16px' }}
                      ></div>
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: 600,
                          marginBottom: '8px',
                          color: '#374151',
                        }}
                      >
                        아직 등록된 여정이 없습니다
                      </h3>
                      <p style={{ marginBottom: '24px' }}>
                        체크리스트를 완료하거나 새로운 웨딩 일정을 등록해 보세요
                      </p>
                      <button
                        className="cursor-pointer"
                        onClick={handleAddJourneyOpen}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '8px',
                          background: '#f59e0b',
                          color: '#fff',
                          border: 'none',
                          fontSize: '14px',
                          fontWeight: 600,
                          cursor: 'pointer',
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
          <JourneyForm
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        {editModal.isOpen && editModal.type === 'checklist' && (
          <EditChecklistModal
            open
            onClose={() =>
              setEditModal({ isOpen: false, type: 'checklist', data: null })
            }
            initial={{
              badge: editModal.data?.badge ?? formatDate(),
              status: isStatus(editModal.data?.status)
                ? editModal.data.status
                : getCategoryStatus(editModal.category!),
              progress:
                typeof editModal.data?.progress === 'number'
                  ? editModal.data.progress
                  : getCategoryProgress(editModal.category!),
            }}
            onSave={handleSaveEdit}
          />
        )}

        {editModal.isOpen && editModal.type === 'journey' && (
          <JourneyEditable
            open
            onClose={() =>
              setEditModal({ isOpen: false, type: 'checklist', data: null })
            }
            initial={{
              title: editModal.data?.title ?? '',
              subtitle: editModal.data?.subtitle ?? '',
              badge: editModal.data?.badge ?? '',
              status: isStatus(editModal.data?.status)
                ? editModal.data.status
                : 'upcoming',
              progress:
                typeof editModal.data?.progress === 'number'
                  ? editModal.data.progress
                  : 0,
            }}
            onSave={handleSaveEdit}
          />
        )}
      </div>
    );
  }

  // 로그인하지 않은 경우 (랜딩)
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
