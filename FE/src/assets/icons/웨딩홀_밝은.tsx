import React from 'react';

interface WeddingHallBrightProps {
  width?: number | string;
  height?: number | string;
  size?: number | string;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const WeddingHallBright: React.FC<WeddingHallBrightProps> = ({
  width,
  height,
  size,
  color = '#4B5563',
  className,
  style,
}) => {
  // size가 지정된 경우 width와 height 모두에 적용
  const finalWidth = size || width || 38;
  const finalHeight = size || height || 40;

  return (
    <svg
      width={finalWidth}
      height={finalHeight}
      viewBox="0 0 38 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      role="img"
      aria-label="Wedding hall bright icon"
    >
      <path
        d="M19 29C17.38 29 15.87 28.59 14.47 27.77C13.11 26.97 12.03 25.89 11.23 24.53C10.41 23.13 10 21.62 10 20C10 18.38 10.41 16.87 11.23 15.47C12.03 14.11 13.11 13.03 14.47 12.23C15.87 11.41 17.38 11 19 11C20.62 11 22.13 11.41 23.53 12.23C24.89 13.03 25.97 14.11 26.77 15.47C27.59 16.87 28 18.38 28 20C28 21.62 27.59 23.13 26.77 24.53C25.97 25.89 24.89 26.97 23.53 27.77C22.13 28.59 20.62 29 19 29ZM19 26C20.08 26 21.08 25.73 22 25.19C22.92 24.65 23.65 23.92 24.19 23C24.73 22.08 25 21.08 25 20C25 18.92 24.73 17.92 24.19 17C23.65 16.08 22.92 15.35 22 14.81C21.08 14.27 20.08 14 19 14C17.92 14 16.92 14.27 16 14.81C15.08 15.35 14.35 16.08 13.81 17C13.27 17.92 13 18.92 13 20C13 21.08 13.27 22.08 13.81 23C14.35 23.92 15.08 24.65 16 25.19C16.92 25.73 17.92 26 19 26ZM17.5 3.5H20.5V8H17.5V3.5ZM17.5 32H20.5V36.5H17.5V32ZM6.28 9.38L8.38 7.28L11.59 10.46L9.46 12.59L6.28 9.38ZM26.41 29.54L28.54 27.41L31.72 30.62L29.62 32.72L26.41 29.54ZM29.62 7.28L31.72 9.38L28.54 12.59L26.41 10.46L29.62 7.28ZM9.46 27.41L11.59 29.54L8.38 32.72L6.28 30.62L9.46 27.41ZM35.5 18.5V21.5H31V18.5H35.5ZM7 18.5V21.5H2.5V18.5H7Z"
        fill={color}
      />
    </svg>
  );
};

export default WeddingHallBright;