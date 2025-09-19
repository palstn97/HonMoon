import { useState, type KeyboardEvent, type ReactNode } from "react";

type HallOptionCardProps = {
  icon: ReactNode | string;
  title: string;
  description: string;
  tags: [string, string, string, string];
  className?: string;
  maxWidth?: number | string;
};

const HallOptionCard = ({
  icon,
  title,
  description,
  tags,
  className = "",
  maxWidth = 640,
}: HallOptionCardProps) => {
  const [selected, setSelected] = useState(false);

  const onToggle = () => setSelected(v => !v);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  const primary500 = "var(--color-primary-500, #6D4AFF)";
  const primary100 = "var(--color-primary-100, #EFEAFF)";
  const borderGray = "var(--color-border, #E5E7EB)";
  const text900    = "var(--color-neutral-900, #111827)";
  const text600    = "var(--color-neutral-600, #6B7280)";
  const chipBg     = "var(--color-neutral-100, #F3F4F6)";
  const chipText   = "var(--color-neutral-700, #374151)";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      className={[
        "rounded-[12px] border bg-white",
        "px-5 py-5",
        "grid items-center gap-3",
        "shadow-[0_1px_0_rgba(16,24,40,.03),0_1px_3px_rgba(16,24,40,.06)] hover:shadow-md",
        "transition-all duration-200 select-none outline-none cursor-pointer",
        className,
      ].join(" ")}
      style={{
        maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
        marginInline: "auto",
        borderColor: selected ? primary500 : borderGray,
        backgroundColor: "white",
        gridTemplateColumns: "auto 1fr",
        boxSizing: "border-box",
      }}
    >
      <div
        className="shrink-0 flex items-center justify-center"
        style={{
          width: 60,
          height: 60,
        }}
      >
        {typeof icon === "string" ? (
          <img
            src={icon}
            alt=""
            style={{ 
              width: 40, 
              height: 40, 
              objectFit: "contain"
            }}
          />
        ) : (
          <div style={{ 
            width: 40, 
            height: 40, 
            color: text600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            {icon}
          </div>
        )}
      </div>

      {/* 본문 */}
      <div style={{ minWidth: 0 }}>
        <div
          className="font-semibold"
          style={{
            color: selected ? primary500 : text900,
            fontSize: 18,
            lineHeight: "28px",
            marginBottom: 6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={title}
        >
          {title}
        </div>

        <div
          style={{
            color: selected ? primary500 : text600,
            fontSize: 15,
            lineHeight: "24px",
            marginBottom: 16,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={description}
        >
          {description}
        </div>

        <div className="flex flex-wrap" style={{ gap: "24px" }}>
          {tags.map((t, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center h-8 px-3 rounded-full text-[13px] whitespace-nowrap font-medium"
              style={{
                backgroundColor: selected ? primary100 : chipBg,
                color: selected ? primary500 : chipText,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HallOptionCard;