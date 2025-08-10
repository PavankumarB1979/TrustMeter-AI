import React, { useEffect, useState } from 'react';

interface TrustScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
}

const TrustScoreGauge: React.FC<TrustScoreGaugeProps> = ({
  score,
  size = 120,
  strokeWidth = 10,
  showValue = true
}) => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(score);
    }, 200);
    
    return () => clearTimeout(timer);
  }, [score]);
  
  // Calculate circle properties
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  // Determine color based on score
  const getColor = () => {
    if (progress >= 80) return '#22C55E'; // green
    if (progress >= 60) return '#3B82F6'; // blue
    if (progress >= 40) return '#F59E0B'; // amber
    return '#EF4444'; // red
  };
  
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
        />
      </svg>
      
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-800">{Math.round(progress)}</span>
          <span className="text-xs text-gray-500">Trust Score</span>
        </div>
      )}
    </div>
  );
};

export default TrustScoreGauge;