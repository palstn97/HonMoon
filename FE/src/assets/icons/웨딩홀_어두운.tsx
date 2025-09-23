import React from 'react';

interface WeddingHallDarkProps {
  width?: number | string;
  height?: number | string;
  size?: number | string;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const WeddingHallDark: React.FC<WeddingHallDarkProps> = ({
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
      aria-label="Wedding hall dark icon"
    >
      <path
        d="M16 12.5C16 14.4 16.48 16.17 17.44 17.81C18.36 19.39 19.61 20.64 21.19 21.56C22.83 22.52 24.6 23 26.5 23C27.94 23 29.32 22.72 30.64 22.16C31.9 21.62 33.02 20.85 34 19.85V20C34 22.04 33.61 23.99 32.83 25.85C32.07 27.63 30.995 29.215 29.605 30.605C28.215 31.995 26.63 33.07 24.85 33.83C22.99 34.61 21.04 35 19 35C16.96 35 15.01 34.61 13.15 33.83C11.37 33.07 9.785 31.995 8.395 30.605C7.005 29.215 5.93 27.63 5.17 25.85C4.39 23.99 4 22.04 4 20C4 17.96 4.39 16.01 5.17 14.15C5.93 12.37 7.005 10.785 8.395 9.395C9.785 8.005 11.37 6.93 13.15 6.17C15.01 5.39 16.96 5 19 5H19.15C18.15 5.98 17.38 7.1 16.84 8.36C16.28 9.68 16 11.06 16 12.5ZM7 20C7 22.18 7.55 24.2 8.65 26.06C9.71 27.86 11.14 29.29 12.94 30.35C14.8 31.45 16.82 32 19 32C21.26 32 23.35 31.41 25.27 30.23C27.13 29.09 28.57 27.56 29.59 25.64C28.57 25.88 27.54 26 26.5 26C24.06 26 21.79 25.39 19.69 24.17C17.65 22.97 16.03 21.35 14.83 19.31C13.61 17.21 13 14.94 13 12.5C13 11.46 13.12 10.43 13.36 9.41C11.44 10.43 9.91 11.87 8.77 13.73C7.59 15.65 7 17.74 7 20Z"
        fill={color}
      />
    </svg>
  );
};

export default WeddingHallDark;