// pages/Decision.tsx
import { useState, useEffect } from 'react';
import { Trash2, Upload, X, MessageCircle, Send } from 'lucide-react';

type Service = {
  id: number;
  category: string;
  name: string;
  location?: string;
  phone?: string;
  description?: string;
  price?: number | string;
  image?: string | null;
};

type DecisionProps = {
  selectedServices?: Service[];
  onRemoveService?: (id: number) => void;
  onContactService?: (service: Service) => void;
};

// 카드별 앨범 아이템
type AlbumItem = { src: string; note: string };

// 메모 타입
type Memo = {
  text: string;
  timestamp: Date;
};

const Decision = ({
  selectedServices = [],
  onRemoveService,
  onContactService,
}: DecisionProps) => {
  // localStorage 키들
  const STORAGE_KEYS = {
    ALBUMS: 'decision-service-albums',
    COMMENTS: 'decision-service-comments',
  };

  // localStorage에서 데이터 로드
  const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return defaultValue;
      const parsed = JSON.parse(stored);
      // Memo 객체의 timestamp를 Date 객체로 변환
      if (key === STORAGE_KEYS.COMMENTS) {
        Object.keys(parsed).forEach((serviceId) => {
          if (parsed[serviceId] && parsed[serviceId].timestamp) {
            parsed[serviceId] = {
              ...parsed[serviceId],
              timestamp: new Date(parsed[serviceId].timestamp),
            };
          }
        });
      }
      return parsed;
    } catch {
      return defaultValue;
    }
  };

  // localStorage에 데이터 저장
  const saveToStorage = <T,>(key: string, data: T) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.warn('localStorage save failed:', error);
    }
  };

  // 업체ID -> [사진+메모] 배열
  const [serviceAlbums, setServiceAlbums] = useState<
    Record<number, AlbumItem[]>
  >(() => loadFromStorage(STORAGE_KEYS.ALBUMS, {}));

  // 업체ID -> 단일 멤모
  const [serviceMemos, setServiceMemos] = useState<
    Record<number, Memo | null>
  >(() => loadFromStorage(STORAGE_KEYS.COMMENTS, {}));

  // 업체ID -> 메모 수정 상태
  const [editingMemo, setEditingMemo] = useState<Record<number, boolean>>({});
  // 업체ID -> 메모 입력 드래프트
  const [memoDraft, setMemoDraft] = useState<Record<number, string>>({});
  // 업체ID -> 업로드용 이미지 메모 드래프트
  const [imageMemo, setImageMemo] = useState<Record<number, string>>({});

  // serviceAlbums 변경 시 localStorage에 저장
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ALBUMS, serviceAlbums);
  }, [serviceAlbums, STORAGE_KEYS.ALBUMS]);

  // serviceMemos 변경 시 localStorage에 저장
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.COMMENTS, serviceMemos);
  }, [serviceMemos, STORAGE_KEYS.COMMENTS]);

  // 파일 → DataURL
  const readFileAsDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) =>
        e.target?.result ? resolve(e.target.result as string) : reject();
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // 특정 업체에 파일 추가
  const addFilesToService = async (
    serviceId: number,
    files: FileList | File[],
  ) => {
    const note = (imageMemo[serviceId] || '').trim();
    const items: AlbumItem[] = [];
    for (const f of Array.from(files)) {
      if (f.type.startsWith('image/')) {
        const src = await readFileAsDataUrl(f);
        items.push({ src, note });
      }
    }
    if (items.length === 0) return;
    setServiceAlbums((prev) => ({
      ...prev,
      [serviceId]: [...(prev[serviceId] || []), ...items],
    }));
    // 업로드 후 메모 초기화
    setImageMemo((d) => ({ ...d, [serviceId]: '' }));
  };

  const handleInputUpload = async (
    serviceId: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (!e.target.files) return;
    await addFilesToService(serviceId, e.target.files);
    e.currentTarget.value = '';
  };

  const handleDrop = async (
    serviceId: number,
    e: React.DragEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (!files) return;
    await addFilesToService(serviceId, files);
  };

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  const removeImage = (serviceId: number, index: number) =>
    setServiceAlbums((prev) => ({
      ...prev,
      [serviceId]: (prev[serviceId] || []).filter((_, i) => i !== index),
    }));

  const updateNote = (serviceId: number, index: number, next: string) =>
    setServiceAlbums((prev) => ({
      ...prev,
      [serviceId]: (prev[serviceId] || []).map((it, i) =>
        i === index ? { ...it, note: next } : it,
      ),
    }));

  // 메모 저장
  const saveMemo = (serviceId: number) => {
    const text = (memoDraft[serviceId] || '').trim();
    if (!text) return;

    const newMemo: Memo = {
      text,
      timestamp: new Date(),
    };

    setServiceMemos((prev) => ({
      ...prev,
      [serviceId]: newMemo,
    }));

    // 입력 필드 초기화 및 수정 모드 종료
    setMemoDraft((prev) => ({ ...prev, [serviceId]: '' }));
    setEditingMemo((prev) => ({ ...prev, [serviceId]: false }));
  };

  // 메모 수정 시작
  const startEditMemo = (serviceId: number) => {
    const currentMemo = serviceMemos[serviceId];
    if (currentMemo) {
      setMemoDraft((prev) => ({ ...prev, [serviceId]: currentMemo.text }));
    }
    setEditingMemo((prev) => ({ ...prev, [serviceId]: true }));
  };

  // 메모 수정 취소
  const cancelEditMemo = (serviceId: number) => {
    setMemoDraft((prev) => ({ ...prev, [serviceId]: '' }));
    setEditingMemo((prev) => ({ ...prev, [serviceId]: false }));
  };

  // 메모 삭제
  const deleteMemo = (serviceId: number) => {
    setServiceMemos((prev) => ({
      ...prev,
      [serviceId]: null,
    }));
    setMemoDraft((prev) => ({ ...prev, [serviceId]: '' }));
    setEditingMemo((prev) => ({ ...prev, [serviceId]: false }));
  };

  // 시간 포맷팅
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    if (days < 7) return `${days}일 전`;
    return date.toLocaleDateString('ko-KR');
  };

  // 목업 데이터
  const mockServices: Service[] = [
    {
      id: 1,
      category: '웨딩홀',
      name: '그랜드 웨딩홀',
      location: '강남구',
      phone: '02-1234-5678',
      description:
        '서울 강남 지역에서 최저가 프리미엄 웨딩홀로, 최대 300명까지 수용 가능합니다.',
      price: 20000000,
      image: null,
    },
    {
      id: 2,
      category: '웨딩드레스',
      name: '로즈 웨딩드레스',
      location: '서초구',
      phone: '02-9876-5432',
      description:
        '유럽 직수입 프리미엄 드레스와 국내 제작 맞춤 드레스를 제공합니다.',
      price: 3000000,
      image: null,
    },
    {
      id: 3,
      category: '스튜디오',
      name: '스윗 포토 스튜디오',
      location: '마포구',
      phone: '02-5555-1234',
      description:
        '자연광이 아름다운 스튜디오에서 로맨틱한 웨딩 촬영을 진행합니다.',
      price: 2000000,
      image: null,
    },
  ];

  const displayServices =
    selectedServices.length > 0 ? selectedServices : mockServices;

  // 빈 상태
  if (!displayServices || displayServices.length === 0) {
    return (
      <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            선택된 업체가 없습니다
          </h2>
          <p className="text-gray-600 mb-8">
            웨딩 준비에 필요한 업체들을 먼저 선택해주세요.
          </p>
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-8 rounded-xl font-semibold transition-colors"
            onClick={() => (window.location.href = '/vendors')}
          >
            업체 선택하러 가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
      {/* 헤더 */}
      <div className="text-center py-10 bg-theme-card animate-fade-in">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-amber-900 mt-2 tracking-wide">
          최종 선택
        </h3>
        <p className="text-md text-theme-muted mt-3">
          업체별로 사진과 메모를 기록해두세요.
        </p>
      </div>

      {/* 카드 리스트 */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {displayServices.map((service, idx) => {
            const album = serviceAlbums[service.id] || [];
            const memo = serviceMemos[service.id];
            const isEditing = editingMemo[service.id] || false;
            const memoText = memoDraft[service.id] || '';
            const inputId = `file-${service.id}`;

            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative animate-slide-up"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                {/* 카테고리 태그 */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="bg-orange-100 text-orange-700 px-2.5 py-0.5 rounded-full text-[12px] font-medium">
                    {service.category}
                  </span>
                </div>

                {/* 👉 그리드 레이아웃: 왼쪽 280px, 오른쪽 본문 (업체 정보 폭 축소 효과) */}
                <div className="grid md:grid-cols-[280px_1fr] gap-5 p-4 md:p-5">
                  {/* 왼쪽 컬럼: 대표 이미지 + 업로드/메모 + 앨범 */}
                  <div
                    onDrop={(e) => handleDrop(service.id, e)}
                    onDragOver={handleDragOver}
                  >
                    {/* 대표 이미지 - 카드 내부에서 네모로 떠 있게 */}
                    <div className="rounded-xl overflow-hidden ring-1 ring-amber-100 bg-amber-50 aspect-[4/3] mb-3">
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={`${service.category} - ${service.name}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                          <span className="text-gray-500 text-sm">
                            {service.category} 이미지
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          document.getElementById(inputId)?.click()
                        }
                        className="inline-flex items-center gap-1.5 text-amber-700 hover:text-amber-900 text-sm"
                        title="사진 업로드"
                      >
                        <Upload className="w-4 h-4" />
                        <span>사진 업로드</span>
                      </button>
                      <span className="text-[11px] text-gray-400">
                        클릭하거나 이미지를 끌어다 놓기
                      </span>
                    </div>
                    <input
                      id={inputId}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleInputUpload(service.id, e)}
                    />

                    {/* 이 업체의 업로드된 사진들 */}
                    {album.length > 0 && (
                      <div className="mt-3">
                        <div className="text-sm text-gray-500 mb-1">
                          업로드된 사진 ({album.length})
                        </div>
                        <div className="grid grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                          {album.map((item, i) => (
                            <div key={i} className="relative group">
                              <img
                                src={item.src}
                                alt={`${service.name} 사진 ${i + 1}`}
                                className="w-full h-28 object-cover rounded-lg"
                                loading="lazy"
                              />
                              <button
                                onClick={() => removeImage(service.id, i)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                aria-label="이미지 삭제"
                                title="이미지 삭제"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                              <textarea
                                value={item.note}
                                onChange={(e) =>
                                  updateNote(service.id, i, e.target.value)
                                }
                                placeholder="메모"
                                className="mt-1 w-full rounded-md border border-gray-200 p-1.5 text-[12px] resize-none focus:outline-none focus:ring-2 focus:ring-orange-300"
                                rows={2}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 오른쪽 컬럼: 업체 정보 (폭이 자연히 줄어듦) */}
                  <div className="min-w-0">
                    <h3 className="text-[18px] md:text-[20px] font-bold text-gray-900 mb-2">
                      {service.name}
                    </h3>

                    <div className="mb-2 space-y-0.5">
                      {service.location && (
                        <p className="text-sm text-gray-700">
                          {service.location}{' '}{service.phone}
                        </p>
                      )}

                    </div>

                    {service.description && (
                      <div className="mb-3">

                        <p className="text-gray-600 leading-relaxed text-[13px]">
                          {service.description}
                        </p>
                      </div>
                    )}

                    <div className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                      {typeof service.price === 'number'
                        ? `${service.price.toLocaleString()}원`
                        : service.price || '가격 문의'}
                    </div>

                    {/* 메모 섹션 */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-4 h-4 text-gray-600" />
                          <span className="text-sm font-medium text-gray-700">
                            메모
                          </span>
                        </div>
                        {memo && !isEditing && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => startEditMemo(service.id)}
                              className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
                              title="수정"
                            >
                              수정
                            </button>
                            <span className="text-xs text-gray-400">|</span>
                            <button
                              onClick={() => deleteMemo(service.id)}
                              className="text-xs text-red-600 hover:text-red-800 transition-colors"
                              title="삭제"
                            >
                              삭제
                            </button>
                          </div>
                        )}
                      </div>

                      {/* 기존 메모 표시 */}
                      {memo && !isEditing && (
                        <div className="bg-white rounded-lg p-3 shadow-sm mb-3">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs text-gray-500">
                              {formatTime(memo.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {memo.text}
                          </p>
                        </div>
                      )}

                      {/* 메모 입력/수정 */}
                      {(!memo || isEditing) && (
                        <div className="flex gap-2">
                          <textarea
                            value={memoText}
                            onChange={(e) =>
                              setMemoDraft((prev) => ({
                                ...prev,
                                [service.id]: e.target.value,
                              }))
                            }
                            placeholder="메모를 입력하세요..."
                            className="flex-1 rounded-md border border-gray-200 p-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-300"
                            rows={3}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                                e.preventDefault();
                                saveMemo(service.id);
                              }
                            }}
                          />
                          <div className="flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => saveMemo(service.id)}
                              disabled={!memoText.trim()}
                              className="px-3 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-xs"
                              title={`메모 ${memo ? '수정' : '저장'}`}
                            >
                              <Send className="w-3 h-3" />
                            </button>
                            {isEditing && (
                              <button
                                type="button"
                                onClick={() => cancelEditMemo(service.id)}
                                className="px-3 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors text-xs"
                                title="취소"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {!memo && !isEditing && (
                        <button
                          onClick={() => setEditingMemo((prev) => ({ ...prev, [service.id]: true }))}
                          className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-lg transition-colors"
                        >
                          + 메모 추가
                        </button>
                      )}
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => {
                          if (onContactService) onContactService(service);
                          else if (service.phone)
                            window.location.href = `tel:${service.phone}`;
                        }}
                        className="bg-rose-400 hover:bg-rose-500 text-white py-2 px-4 md:px-5 rounded-xl font-semibold transition-colors text-sm"
                      >
                        연락하기
                      </button>
                      <button
                        onClick={() => onRemoveService?.(service.id)}
                        className="p-2 border border-red-300 rounded-xl hover:bg-red-50 transition-colors group"
                        aria-label="선택 해제"
                        title="선택 해제"
                      >
                        <Trash2 className="w-4 h-4 text-red-500 group-hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center animate-fade-in">
          <button
            type="button"
            className="inline-flex items-center justify-center border border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-7 rounded-xl font-semibold transition-colors"
            onClick={() => {
              window.location.href = '/vendors';
            }}
          >
            업체 관리로 돌아가기
          </button>
        </div>

        <style>{`
          @keyframes slideUp {
            from { transform: translateY(12px); opacity: 0; }
            to   { transform: translateY(0);    opacity: 1; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to   { opacity: 1; }
          }
          .animate-slide-up { animation: slideUp 0.45s ease-out both; }
          .animate-fade-in  { animation: fadeIn 0.4s ease-out both; }
        `}</style>
      </div>
    </div>
  );
};

export default Decision;