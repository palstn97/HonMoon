import React from "react";

interface IconProps {
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

const 상견례: React.FC<IconProps> = ({
  width = 24,
  height = 24,
  color = "currentColor",
  strokeWidth = 2, // 굵기 통일 가능
  className,
  style,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 286.38 343.79"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <path
        d="M123.92,342.29c-2.26-2.1-5.16-1.36-7.46-1.75 ... Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeMiterlimit={10}
      />
    </svg>
  );
};

export default 상견례;
