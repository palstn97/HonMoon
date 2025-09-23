import React from 'react';

// 개별 아이콘 컴포넌트들을 import
import 답례품 from './답례품';
import 드레스 from './드레스';
import 메이크업 from './메이크업';
import 보증규모 from './보증규모';
import 본식스냅 from './본식스냅';
import 사례비 from './사례비';
import 상견례 from './상견례';
import 스튜디오 from './스튜디오';
import 식전영상 from './식전영상';
import 신혼여행 from './신혼여행';
import 신혼집 from './신혼집';
import 예복 from './예복';
import 웨딩밴드 from './웨딩밴드';
import 웨딩플래너 from './웨딩플래너';
import 웨딩홀_밝은 from './웨딩홀_밝은';
import 웨딩홀_야외웨딩 from './웨딩홀_야외웨딩';
import 웨딩홀_어두운 from './웨딩홀_어두운';
import 청첩장 from './청첩장';
import 혼주한복 from './혼주한복';

const iconMap = {
  답례품,
  드레스,
  메이크업,
  보증규모,
  본식스냅,
  사례비,
  상견례,
  스튜디오,
  식전영상,
  신혼여행,
  신혼집,
  예복,
  웨딩밴드,
  웨딩플래너,
  웨딩홀_밝은,
  웨딩홀_야외웨딩,
  웨딩홀_어두운,
  청첩장,
  혼주한복,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps {
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  color?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 20, 
  width,
  height,
  className = "", 
  color = "currentColor",
  onClick,
  style
}) => {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  // size가 제공되면 width, height를 size로 설정
  // 개별적으로 width, height가 제공되면 해당 값 사용
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <IconComponent
      width={finalWidth}
      height={finalHeight}
      className={className}
      color={color}
      onClick={onClick}
      style={style}
    />
  );
};

export default Icon;