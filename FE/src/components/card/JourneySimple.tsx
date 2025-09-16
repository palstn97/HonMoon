interface JourneySimpleProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  items?: Array<{
    label: string;
    completed: boolean;
  }>;
  theme?: 'yellow' | 'orange' | 'green' | 'blue';
}

export default function JourneySimple({ 
  title = "제목 없음", 
  subtitle = "설명 없음", 
  badge = "날짜 미정", 
  items = [], 
  theme = 'yellow' 
}: JourneySimpleProps = {} as JourneySimpleProps) {
  
  // 테마별 색상 정의
  const themes = {
    yellow: {
      bg: '#fefce8',
      border: '#d1d5db',
      title: '#000000',
      completedDot: '#10b981',
      incompleteDot: '#d1d5db'
    },
    orange: {
      bg: '#fef7ed',
      border: '#fed7aa',
      title: '#9a3412',
      completedDot: '#ea580c',
      incompleteDot: '#fed7aa'
    },
    green: {
      bg: '#f0fdf4',
      border: '#bbf7d0',
      title: '#166534',
      completedDot: '#16a34a',
      incompleteDot: '#bbf7d0'
    },
    blue: {
      bg: '#eff6ff',
      border: '#bfdbfe',
      title: '#1e40af',
      completedDot: '#2563eb',
      incompleteDot: '#bfdbfe'
    }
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
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}
    >
      {/* 헤더 */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ 
            color: currentTheme.title,
            fontSize: '18px', 
            fontWeight: '600', 
            marginBottom: '8px',
            margin: '0 0 8px 0'
          }}>
            {title}
          </h3>
          <p style={{ 
            color: '#6b7280',
            fontSize: '14px',
            margin: '0 0 16px 0'
          }}>
            {subtitle}
          </p>
        </div>

        <span style={{ 
          color: currentTheme.title,
          fontSize: '14px'
        }}>
          {badge}
        </span>
      </div>

      {/* 구분선 */}
      <hr style={{ 
        border: 'none',
        borderTop: `1px solid ${currentTheme.border}`,
        margin: '0 0 16px 0'
      }} />

      {/* 체크리스트 */}
      {items.length > 0 && (
        <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '32px' }}>
          {items.map((item, index) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: item.completed ? currentTheme.completedDot : currentTheme.incompleteDot
              }}></div>
              <span style={{ color: '#000000', fontSize: '14px' }}>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}