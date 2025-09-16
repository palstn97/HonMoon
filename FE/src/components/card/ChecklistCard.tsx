import { useState, type KeyboardEvent } from "react";

type ChecklistCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const ChecklistCard = ({ title, description, icon }: ChecklistCardProps) => {
  const [checked, setChecked] = useState(false);

  const toggle = () => setChecked(v => !v);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  // 색 값 (없으면 fallback 사용)
  const primary500 = "var(--color-primary-500, #2563EB)";
  const gray50     = "var(--color-neutral-50, #F8FAFC)";
  const gray600    = "var(--color-neutral-600, #6B7280)";
  const gray900    = "var(--color-neutral-900, #111827)";
  const borderGray = "var(--color-border, #E5E7EB)";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={checked}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className={[
        "w-[300px] h-[300px] relative rounded-[24px] bg-white",
        "border",
        "shadow-[0_1px_0_rgba(16,24,40,.03),0_1px_2px_rgba(16,24,40,.04)] hover:shadow-md",
        "transition-colors select-none outline-none",
      ].join(" ")}
      style={{
        borderColor: checked ? primary500 : borderGray,
        borderWidth: 1,
        borderStyle: "solid",
      }}
    >
      {/* 내용 */}
      <div className="w-full h-full flex flex-col items-center px-8 pt-20">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: gray50 }}
        >
          <div className="w-8 h-8" style={{ color: gray600 }}>
            {icon}
          </div>
        </div>

        <h3
          className="mt-6 text-[18px] leading-7 font-semibold text-center"
          style={{ color: checked ? primary500 : gray900 }}
        >
          {title}
        </h3>
        <p
          className="mt-1 text-sm leading-snug text-center"
          style={{ color: checked ? primary500 : gray600 }}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default ChecklistCard;
