
import React from 'react';

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", isDark = false }) => {
  // Brand Colors
  const red = "#E31E24";
  const navy = isDark ? "#FFFFFF" : "#1D2A61";
  const lightBlue = isDark ? "#60A5FA" : "#007AC3";
  const subText = isDark ? "rgba(255,255,255,0.8)" : "#334155";

  return (
    <div className={`flex items-center ${className}`}>
      <svg 
        viewBox="0 0 450 100" 
        className="h-full w-auto overflow-visible"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 
          Red "Lunar Eclipse" Perfect Circle (정원 기반 월식 스타일)
          - 정원의 곡률(92x92)을 유지.
          - translate X 값을 -11로 조정하여 원의 왼쪽 날이 'B'에 거의 밀착되도록 배치 (이전 -18).
          - 원의 상하단 팁이 'R' 글자의 수직 바(Bar) 위치에 정확히 정렬되어 감싸는 느낌을 줍니다.
        */}
        <path 
          d="M 215,8
             A 92 92 0 1 0 215,132
             A 82 92 0 1 1 215,8
             Z" 
          fill={red}
          transform="translate(-11, -20)"
        />
        
        {/* "BARON" Text - 빨간 원의 곡선과 아주 긴밀하게 배치 (x=115) */}
        <text 
          x="115" 
          y="65" 
          fontFamily="Arial Black, sans-serif" 
          fontSize="48" 
          fontWeight="900" 
          fill={navy}
          letterSpacing="-3.5"
        >
          BARON
        </text>
        
        {/* "SNC" Text */}
        <text 
          x="293" 
          y="65" 
          fontFamily="Arial Black, sans-serif" 
          fontSize="48" 
          fontWeight="900" 
          fill={lightBlue}
          letterSpacing="-3.5"
        >
          SNC
        </text>
        
        {/* Korean Text: (주)바론에쓰엔씨 */}
        <text 
          x="260" 
          y="96" 
          fontFamily="Noto Sans KR, sans-serif" 
          fontSize="17" 
          fontWeight="700" 
          fill={subText}
        >
          (주)바론에쓰엔씨
        </text>
      </svg>
    </div>
  );
};

export default Logo;
