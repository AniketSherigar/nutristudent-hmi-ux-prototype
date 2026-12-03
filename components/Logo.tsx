
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10" }) => {
  return (
    <svg 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Apple Outline */}
      <path 
        d="M250 110C180 110 130 150 110 200C90 270 110 420 250 450C390 420 410 270 390 200C370 150 320 110 250 110Z" 
        stroke="#84cc16" 
        strokeWidth="25" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      
      {/* Stem */}
      <path 
        d="M250 110C250 80 230 60 210 40" 
        stroke="#f97316" 
        strokeWidth="20" 
        strokeLinecap="round" 
      />
      
      {/* Leaf */}
      <path 
        d="M260 100C300 60 350 70 370 90C360 130 310 150 260 100Z" 
        fill="#84cc16" 
      />

      {/* Graduation Cap */}
      <path 
        d="M250 210L140 270L250 330L360 270L250 210Z" 
        fill="#84cc16" 
      />
      <path 
        d="M180 290V340C180 340 200 360 250 360C300 360 320 340 320 340V290" 
        fill="#84cc16" 
      />
      <path 
        d="M360 270V320" 
        stroke="#f97316" 
        strokeWidth="10" 
        strokeLinecap="round" 
      />
      <circle cx="360" cy="325" r="10" fill="#f97316" />

      {/* Book (inside the apple) */}
      <path 
        d="M160 350C160 350 200 340 250 380C300 340 340 350 340 350V410C340 410 300 400 250 430C200 400 160 410 160 410V350Z" 
        fill="#f97316" 
        opacity="0.9"
      />
      <path 
        d="M250 380V430" 
        stroke="white" 
        strokeWidth="3" 
        strokeLinecap="round" 
      />
    </svg>
  );
};

export default Logo;
