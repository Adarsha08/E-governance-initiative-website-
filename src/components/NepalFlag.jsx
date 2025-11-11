import './NepalFlag.css';

export default function NepalFlag() {
  return (
    <div className="nepal-flag-container">
      <svg
        className="nepal-flag"
        viewBox="0 0 400 500"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Blue Border/Background */}
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* Top Triangle (Crimson Moon Flag) */}
        <polygon 
          points="50,50 350,150 50,250" 
          fill="#CE1126" 
          filter="url(#shadow)"
        />
        
        {/* Bottom Triangle (Crimson Sun Flag) */}
        <polygon 
          points="50,250 350,350 50,450" 
          fill="#CE1126" 
          filter="url(#shadow)"
        />

        {/* Top Triangle - Moon Symbol */}
        <g>
          {/* White Circle for Moon */}
          <circle cx="130" cy="130" r="35" fill="white" />
          {/* Crescent shape - overlap with red */}
          <circle cx="150" cy="130" r="35" fill="#CE1126" />
          {/* Crescent curve */}
          <path d="M 125 100 Q 115 120 125 160 Q 145 120 125 100" fill="white" />
        </g>

        {/* Bottom Triangle - Sun Symbol */}
        <g>
          {/* White Circle for Sun center */}
          <circle cx="130" cy="340" r="30" fill="white" />
          
          {/* Sun Rays (12 rays) */}
          <g stroke="white" strokeWidth="3" strokeLinecap="round">
            {/* Vertical rays */}
            <line x1="130" y1="295" x2="130" y2="270" />
            <line x1="130" y1="385" x2="130" y2="410" />
            
            {/* Horizontal rays */}
            <line x1="85" y1="340" x2="60" y2="340" />
            <line x1="175" y1="340" x2="200" y2="340" />
            
            {/* Diagonal rays */}
            <line x1="99" y1="309" x2="82" y2="292" />
            <line x1="161" y1="371" x2="178" y2="388" />
            
            <line x1="99" y1="371" x2="82" y2="388" />
            <line x1="161" y1="309" x2="178" y2="292" />
            
            {/* Additional diagonal rays */}
            <line x1="108" y1="300" x2="92" y2="284" />
            <line x1="152" y1="380" x2="168" y2="396" />
            
            <line x1="108" y1="380" x2="92" y2="396" />
            <line x1="152" y1="300" x2="168" y2="284" />
          </g>
        </g>
      </svg>
    </div>
  );
}
