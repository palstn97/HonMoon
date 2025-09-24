
type Category = {
  id: string;
  name: string;
  vendorCount: number;
};

type Props = {
  title: string;
  categories: Category[];
  selectedCategory: string;
  onCategoryClick: (id: string) => void;
  /** 'menu' = 아이콘+두 줄 메뉴형, 'chips' = 기존 칩형 */
  variant?: 'menu' | 'chips';
  className?: string;
};


export default function StoresLists({
  title,
  categories,
  selectedCategory,
  onCategoryClick,
  variant = 'menu',
  className = '',
}: Props) {
  if (variant === 'chips') {
    // ✅ 칩형 (기존 느낌 유지 옵션)
    return (
      <section className={className} aria-label={title}>
        <h3 className="mb-2 text-sm font-semibold text-amber-900 [font-family:Georgia,serif]">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = c.id === selectedCategory;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onCategoryClick(c.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition
                  ${
                    active
                      ? 'bg-amber-600 text-white border-amber-600 shadow'
                      : 'bg-amber-50/70 text-amber-800 border-amber-300/60 hover:bg-amber-100 hover:border-amber-400'
                  }`}
                aria-pressed={active}
              >
                #{c.name}
                <span
                  className={`ml-1 inline-flex items-center justify-center rounded-full px-1.5 text-[10px]
                    ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                >
                  {c.vendorCount}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // ✅ 메뉴형 (아이콘 + 타이틀 + 서브텍스트) – 네가 보여준 네비 스타일과 톤 맞춤
  return (
    <section
      className={`rounded-xl bg-white/80 backdrop-blur p-3 ring-1 ring-amber-100 shadow-sm ${className}`}
      aria-label={title}
    >
      <h3 className="px-2 pb-2 text-sm font-semibold text-amber-900 [font-family:Georgia,serif]">
        {title}
      </h3>
      <ul className="space-y-1">
        {categories.map((c) => {
          const active = c.id === selectedCategory;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onCategoryClick(c.id)}
                aria-pressed={active}
                className={`
                  w-full group flex items-center justify-between gap-3 rounded-lg px-3 py-2
                  transition focus:outline-none focus:ring-2 focus:ring-amber-400
                  ${
                    active
                      ? 'bg-amber-100/70 ring-1 ring-amber-200'
                      : 'hover:bg-amber-50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  
                  <div className="text-left">
                    <div
                      className={`text-sm font-semibold leading-tight
                      ${active ? 'text-amber-900' : 'text-amber-800'}`}
                    >
                      {c.name}
                    </div>
                
                  </div>
                </div>
                {/* count badge */}
                <span
                  className={`ml-auto inline-flex min-w-[32px] items-center justify-center rounded-full px-2 py-0.5 text-xs
                  ${
                    active
                      ? 'bg-amber-600 text-white'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {c.vendorCount}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
