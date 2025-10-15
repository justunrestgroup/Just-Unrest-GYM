import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    fill="currentColor"
    {...props}
  >
    <path 
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 85 L35 15 L95 50 L20 85 Z M40 65 L55 50 L40 42 L40 65 Z" 
    />
  </svg>
);

export default LogoIcon;
