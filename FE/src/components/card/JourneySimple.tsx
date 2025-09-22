interface JourneySimpleProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  items?: Array<{
    label: string;
    completed: boolean;
  }>;
  theme?: 'yellow' | 'orange' | 'green' | 'blue';
  index?: number;
  status?: 'completed' | 'in-progress' | 'upcoming' | 'cancelled';
  progress?: number;
}

export default function JourneySimple(
  {
    title = '제목 없음',
    subtitle = '설명 없음',
    badge = '날짜 미정',
    items = [],
    theme = 'yellow',
    index = 0,
    status = 'upcoming',
    progress = 0,
  }: JourneySimpleProps = {} as JourneySimpleProps,
) {
  // 인덱스별 색상 (제공된 디자인에 맞게)
  const getIndexColor = (index: number) => {
    const colors = [
      '#fbbf24', // bg-yellow-400
      '#fbbf24', // bg-yellow-400
      '#fb923c', // bg-orange-400
      '#9ca3af', // bg-gray-400
      '#9ca3af', // bg-gray-400
      '#9ca3af', // bg-gray-400
      '#9ca3af', // bg-gray-400
      '#9ca3af', // bg-gray-400
      '#9ca3af', // bg-gray-400
    ];
    return colors[index] || '#9ca3af';
  };

  // 테마별 배경색 (원본 디자인 유지하되 조금 더 밝게)
  const themes = {
    yellow: {
      bg: '#fefce8',
      border: '#fde047',
      title: '#000000',
      completedDot: '#10b981',
      incompleteDot: '#d1d5db',
    },
    orange: {
      bg: '#fff7ed',
      border: '#fb923c',
      title: '#9a3412',
      completedDot: '#ea580c',
      incompleteDot: '#fed7aa',
    },
    green: {
      bg: '#f0fdf4',
      border: '#4ade80',
      title: '#166534',
      completedDot: '#16a34a',
      incompleteDot: '#bbf7d0',
    },
    blue: {
      bg: '#eff6ff',
      border: '#3b82f6',
      title: '#1e40af',
      completedDot: '#2563eb',
      incompleteDot: '#bfdbfe',
    },
  };

  const currentTheme = themes[theme];

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '1142px',
        backgroundColor: currentTheme.bg,
        border: `1px solid ${currentTheme.border}`,
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        marginBottom: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        {/* 인덱스 번호 원 */}
        <div
          style={{
            width: '32px',
            height: '32px',
            fontSize: '14px',
            flexShrink: 0,
            backgroundColor: getIndexColor(index),
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          {index + 1}
        </div>

        {/* 메인 콘텐츠 */}
        <div style={{ flex: 1 }}>
          {/* 헤더 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '8px',
            }}
          >
            <h3
              style={{
                color: currentTheme.title,
                fontSize: '18px',
                fontWeight: '600',
                margin: '0',
                lineHeight: '24px',
              }}
            >
              {title}
            </h3>
            <span
              style={{
                color: '#6b7280',
                fontSize: '14px',
                whiteSpace: 'nowrap',
                marginLeft: '16px',
              }}
            >
              {badge}
            </span>
          </div>

          {/* 설명 */}
          <p
            style={{
              color: '#6b7280',
              fontSize: '14px',
              margin: '0 0 12px 0',
              lineHeight: '20px',
            }}
          >
            {subtitle}
          </p>

          {/* 태그들 (items를 태그처럼 표시) */}
          {items.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: status === 'in-progress' ? '12px' : '0',
              }}
            >
              {items.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '4px 8px',
                    backgroundColor: 'white',
                    borderRadius: '4px',
                    fontSize: '12px',
                    color: '#6b7280',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: item.completed
                        ? currentTheme.completedDot
                        : currentTheme.incompleteDot,
                    }}
                  ></div>
                  <span
                    style={{
                      textDecoration: item.completed ? 'line-through' : 'none',
                    }}
                  >
                    {item.label}
                  </span>
                </span>
              ))}
            </div>
          )}

          {/* 진행률 바 (상태가 in-progress일 때만) */}
          {status === 'in-progress' && progress > 0 && (
            <div style={{ marginTop: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: '#6b7280',
                  marginBottom: '4px',
                }}
              >
                <span>진행률</span>
                <span>{progress}%</span>
              </div>
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '9999px',
                  height: '8px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#fb923c',
                    height: '8px',
                    borderRadius: '9999px',
                    transition: 'all 0.3s ease',
                    width: `${progress}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* 테일윈드 테스트 */}
      <div className="w-24 h-24 bg-blue-500" /> 
    </div>

  );
}
