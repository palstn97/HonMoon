import React from 'react';

interface IconProps {
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  color?: string;
}

const 신혼집: React.FC<IconProps> = ({ 
  width = 20, 
  height = 20, 
  className, 
  style, 
  onClick,
  color = "currentColor"
}) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 38 40" 
      fill="none" 
      className={className}
      style={{ color, ...style }}
      onClick={onClick}
    >
      <path 
        d="M32.4922 32.54C32.4922 32.96 32.3472 33.315 32.0572 33.605C31.7672 33.895 31.4122 34.04 30.9922 34.04H6.99219C6.57219 34.04 6.21719 33.895 5.92719 33.605C5.63719 33.315 5.49219 32.96 5.49219 32.54V16.79C5.49219 16.29 5.68219 15.89 6.06219 15.59L18.0622 6.26004C18.3422 6.06004 18.6522 5.96004 18.9922 5.96004C19.3322 5.96004 19.6422 6.06004 19.9222 6.26004L31.9222 15.59C32.3022 15.89 32.4922 16.29 32.4922 16.79V32.54ZM29.4922 31.04V17.51L18.9922 9.35004L8.49219 17.51V31.04H29.4922Z" 
        fill="currentColor"
      />
    </svg>
  );
};

export default 신혼집;