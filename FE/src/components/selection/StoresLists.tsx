type Category = {
  id: string;
  name: string;
};

type Props = {
  title: string;
  categories: Category[];
  selectedCategory: string;
  onCategoryClick: (id: string) => void;
  variant?: 'menu' | 'chips';
  className?: string;
  compact?: boolean;
};

export default function StoresLists({
  title,
  categories,
  selectedCategory,
  onCategoryClick,
  variant = 'menu',
  className = '',
  compact = true,
}: Props) {
  // chips 모드
  if (variant === 'chips') {
    return (
      <section
        className={`${className} ${compact ? 'max-w-[240px]' : ''}`}
        aria-label={title}
      >
        <h3
          className={`${
            compact ? 'mb-1 text-[13px]' : 'mb-2 text-[15px] md:text-base'
          } font-extrabold tracking-tight text-[#5a3d2e] [font-family:Georgia,serif]`}
        >
          {title}
        </h3>

        <div className={`flex flex-wrap ${compact ? 'gap-1.5' : 'gap-2'}`}>
          {categories.map((c) => {
            const active = c.id === selectedCategory;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onCategoryClick(c.id)}
                className={`rounded-full border transition cursor-pointer
                  ${compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'}
                  ${
                    active
                      ? 'bg-amber-600 text-white border-amber-600 shadow'
                      : 'bg-amber-50/70 text-amber-800 border-amber-300/60 hover:bg-amber-100 hover:border-amber-400'
                  }`}
                aria-pressed={active}
              >
                #{c.name}
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // 메뉴형
  return (
    <section
      className={`
        bg-white/85 backdrop-blur
        ${compact ? 'rounded-lg p-2 ring-1' : 'rounded-xl p-3 ring-1'}
        ring-[#ecdcc3] shadow-sm
        ${className}
        ${compact ? 'max-w-[200px] w-[240px]' : ''}
      `}
      aria-label={title}
    >
      <h3
        className={`
          px-2 ${compact ? 'pb-1 text-[13px]' : 'pb-2 text-[15px] md:text-base'}
          font-extrabold tracking-tight text-[#5a3d2e] [font-family:Georgia,serif]
        `}
      >
        {title}
      </h3>

      <ul className={compact ? 'space-y-0.5' : 'space-y-1'}>
        {categories.map((c) => {
          const active = c.id === selectedCategory;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onCategoryClick(c.id)}
                aria-pressed={active}
                aria-current={active ? 'true' : undefined}
                className={`
                  relative w-full group flex items-center gap-2 cursor-pointer
                  ${
                    compact
                      ? 'rounded-md px-2.5 py-1.5'
                      : 'rounded-lg px-3 py-2.5'
                  }
                  transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8c4a3]
                  ${
                    active
                      ? 'bg-[#F6EFE3] ring-1 ring-[#e7d6b8]'
                      : 'hover:bg-[#faf4ea]'
                  }
                `}
              >
                <span
                  aria-hidden
                  className={`
                    absolute left-0 top-1/2 -translate-y-1/2
                    ${compact ? 'h-4 w-[3px]' : 'h-6 w-1'}
                    rounded-r-md
                    ${
                      active
                        ? 'bg-[#5a3d2e]'
                        : 'bg-transparent group-hover:bg-[#d4c1a6]/70'
                    }
                  `}
                />
                <span
                  className={`${
                    compact ? 'text-[13px]' : 'text-[15px]'
                  } leading-tight ${
                    active ? 'text-[#5a3d2e] font-semibold' : 'text-[#6b4e3a]'
                  }`}
                >
                  {c.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
