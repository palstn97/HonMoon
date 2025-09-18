interface JourneyDetailProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  items?: Array<{
    label: string;
    completed: boolean;
  }>;
  progress?: number; // 0-100 사이 값
  theme?: 'orange' | 'yellow' | 'green' | 'blue'; // 테마 색상
}

export default function JourneyDetail(
  {
    title = '제목 없음',
    subtitle = '설명 없음',
    badge = '날짜 미정',
    items = [],
    progress = 0,
    theme = 'orange',
  }: JourneyDetailProps = {} as JourneyDetailProps,
) {
  // 테마별 색상 정의
  const themes = {
    orange: {
      bg: '#fef7ed',
      border: '#fed7aa',
      title: '#9a3412',
      completedDot: '#ea580c',
      incompleteDot: '#fed7aa',
      progressBg: '#fed7aa',
      progressFill: '#ea580c',
    },
    yellow: {
      bg: '#fefce8',
      border: '#fde047',
      title: '#a16207',
      completedDot: '#ca8a04',
      incompleteDot: '#fde047',
      progressBg: '#fde047',
      progressFill: '#ca8a04',
    },
    green: {
      bg: '#f0fdf4',
      border: '#bbf7d0',
      title: '#166534',
      completedDot: '#16a34a',
      incompleteDot: '#bbf7d0',
      progressBg: '#bbf7d0',
      progressFill: '#16a34a',
    },
    blue: {
      bg: '#eff6ff',
      border: '#bfdbfe',
      title: '#1e40af',
      completedDot: '#2563eb',
      incompleteDot: '#bfdbfe',
      progressBg: '#bfdbfe',
      progressFill: '#2563eb',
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
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3
            style={{
              color: currentTheme.title,
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '8px',
              margin: '0 0 8px 0',
            }}
          >
            {title}
          </h3>
          <p
            style={{
              color: '#6b7280',
              fontSize: '14px',
              margin: '0 0 16px 0',
            }}
          >
            {subtitle}
          </p>
        </div>

        <span
          style={{
            color: currentTheme.title,
            fontSize: '14px',
          }}
        >
          {badge}
        </span>
      </div>

      {/* 체크리스트 */}
      {items.length > 0 && (
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            marginBottom: '20px',
          }}
        >
          {items.map((item) => (
            <div
              key={item.label}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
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
              <span style={{ color: '#374151', fontSize: '14px' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* 진행률 섹션 */}
      <div style={{ width: '100%' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <span
            style={{ color: '#374151', fontSize: '14px', fontWeight: '500' }}
          >
            진행률
          </span>
          <span
            style={{ color: '#374151', fontSize: '14px', fontWeight: '600' }}
          >
            {progress}%
          </span>
        </div>

        {/* 진행률 바 */}
        <div
          style={{
            width: '100%',
            height: '8px',
            backgroundColor: currentTheme.progressBg,
            borderRadius: '4px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: currentTheme.progressFill,
              borderRadius: '4px',
              transition: 'width 0.3s ease',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
