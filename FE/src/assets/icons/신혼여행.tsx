import React from 'react';

interface IconProps {
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  color?: string;
}

const 신혼여행: React.FC<IconProps> = ({ 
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
      viewBox="0 0 38 41" 
      fill="none" 
      className={className}
      style={{ color, ...style }}
      onClick={onClick}
    >
      <path 
        d="M21.2422 16.0819L33.2422 23.6719V26.6719L21.2422 22.8919V30.9319L25.7422 33.4219V35.6719L18.9922 34.1719L12.2422 35.6719V33.4219L16.7422 30.9319V22.8919L4.74219 26.6719V23.6719L16.7422 16.0819V7.92188C16.7422 7.30188 16.9622 6.77188 17.4022 6.33188C17.8422 5.89188 18.3722 5.67188 18.9922 5.67188C19.6122 5.67188 20.1422 5.89188 20.5822 6.33188C21.0222 6.77188 21.2422 7.30188 21.2422 7.92188V16.0819Z" 
        fill="currentColor"
      />
    </svg>
  );
};

export default 신혼여행;