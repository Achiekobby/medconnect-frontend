import React from 'react';

const GhanaFlag = ({ className = "w-8 h-6" }) => {
  return (
    <svg className={className} viewBox="0 0 3 2" xmlns="http://www.w3.org/2000/svg">
      <rect width="3" height="2" fill="#006B3F"/>
      <rect width="3" height="0.667" y="0.667" fill="#FCD116"/>
      <rect width="3" height="0.667" y="1.333" fill="#CE1126"/>
      <g transform="translate(1.5, 1)">
        <polygon 
          points="0,-0.3 0.087,-0.093 0.294,-0.093 0.129,0.027 0.216,0.243 0,0.123 -0.216,0.243 -0.129,0.027 -0.294,-0.093 -0.087,-0.093" 
          fill="#000000"
        />
      </g>
    </svg>
  );
};

export default GhanaFlag;