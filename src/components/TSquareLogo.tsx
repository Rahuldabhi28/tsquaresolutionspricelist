import React from 'react';

interface TSquareLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  lightMode?: boolean;
}

export const TSquareLogo: React.FC<TSquareLogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
  lightMode = false,
}) => {
  // Brand Colors from uploaded logo
  const tealColor = '#3FA9B5';
  const orangeColor = '#F17A24';

  const heights = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-14',
    xl: 'h-20',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* SVG Monogram & Optional Wordmark */}
      <svg
        viewBox={showWordmark ? "0 0 380 110" : "0 0 125 110"}
        className={`${heights[size]} w-auto shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="T Square Solutions Logo"
      >
        {/* ============================================================ */}
        {/* MONOGRAM EMBLEM: T in Orange (#F17A24) & 2 in Teal (#3FA9B5) */}
        {/* ============================================================ */}
        <g id="monogram">
          {/* Outlined Capital "T" in Orange */}
          <path
            d="M 12 28 
               L 12 48 
               L 26 48 
               L 26 42 
               L 36 42 
               L 36 82 
               L 24 82 
               L 24 94 
               L 66 94 
               L 66 82 
               L 54 82 
               L 54 42 
               L 64 42 
               L 64 48 
               L 78 48 
               L 78 28 
               Z"
            fill="none"
            stroke={orangeColor}
            strokeWidth="5"
            strokeLinejoin="miter"
            strokeLinecap="square"
          />

          {/* Outlined Digit "2" in Teal with Overlay Interlock */}
          <path
            d="M 52 14 
               C 62 10, 80 10, 88 20 
               C 96 30, 94 42, 84 54 
               L 48 90 
               L 48 94 
               L 98 94 
               L 98 80 
               L 90 80 
               L 90 86 
               L 62 86 
               L 88 56 
               C 102 40, 102 24, 90 12 
               C 76 -2, 54 2, 44 14 
               Z"
            fill="none"
            stroke={tealColor}
            strokeWidth="4.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ mixBlendMode: lightMode ? 'multiply' : 'screen' }}
            opacity={0.95}
          />
        </g>

        {/* ============================================================ */}
        {/* WORDMARK TEXT: T SQUARE SOLUTIONS in Teal Slab Serif        */}
        {/* ============================================================ */}
        {showWordmark && (
          <g id="wordmark">
            {/* "T SQUARE" */}
            <text
              x="122"
              y="50"
              fill={tealColor}
              fontFamily="'Zilla Slab', 'Roboto Slab', Georgia, serif"
              fontWeight="700"
              fontSize="34"
              letterSpacing="2.5"
            >
              T SQUARE
            </text>

            {/* "SOLUTIONS" */}
            <text
              x="122"
              y="88"
              fill={tealColor}
              fontFamily="'Zilla Slab', 'Roboto Slab', Georgia, serif"
              fontWeight="700"
              fontSize="34"
              letterSpacing="2.5"
            >
              SOLUTIONS
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
