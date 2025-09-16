// src/components/card/JourneySimple.tsx
interface JourneySimpleProps {
  title: string;
  subtitle: string;
  badge: string;
  items: Array<{
    label: string;
    done: boolean;
  }>;
}

export default function JourneySimple({ title, subtitle, badge, items }: JourneySimpleProps) {
  return (
    <div
      className="
        w-full max-w-[1142px] h-auto p-6 
        bg-yellow-100 rounded-xl 
        outline outline-1 outline-offset-[-1px] outline-yellow-300
        flex flex-col justify-start items-start
      "
    >
      {/* 헤더 */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div className="flex flex-col">
          <h3 className="text-yellow-800 text-lg font-bold leading-7">
            {title}
          </h3>
          <p className="text-gray-600 text-sm leading-tight">
            {subtitle}
          </p>
        </div>

        <div className="px-3 py-1 bg-yellow-100 rounded-full flex items-center">
          <span className="text-yellow-800 text-xs font-medium leading-none">
            {badge}
          </span>
        </div>
      </div>

      {/* 체크리스트 아이템 */}
      <div className="pt-4 w-full">
        <ul
          className="
            flex flex-col sm:flex-row sm:flex-wrap 
            gap-x-6 gap-y-2 w-full
          "
        >
          {items.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2 w-full sm:w-1/2 lg:w-1/3"
            >
              <span 
                className={`w-2 h-2 rounded-full ${
                  item.done ? 'bg-green-500' : 'bg-gray-300'
                }`} 
              />
              <span className={`text-sm ${
                item.done ? 'text-gray-600' : 'text-gray-400'
              }`}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}