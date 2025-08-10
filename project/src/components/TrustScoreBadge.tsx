import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

interface TrustScoreBadgeProps {
  score: number;
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const TrustScoreBadge: React.FC<TrustScoreBadgeProps> = ({ 
  score, 
  className = '', 
  showLabel = false,
  size = 'md'
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [score]);
  
  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'bg-green-100 text-green-800 border-green-300';
    if (score >= 60) return 'bg-blue-100 text-blue-800 border-blue-300';
    if (score >= 40) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };
  
  const getSizeClasses = (): string => {
    switch(size) {
      case 'sm': return 'text-xs px-2 py-0.5';
      case 'lg': return 'text-base px-3 py-1.5';
      default: return 'text-sm px-2.5 py-1';
    }
  };
  
  return (
    <div 
      className={`inline-flex items-center border rounded-full ${getScoreColor(score)} ${getSizeClasses()} ${className} transition-all duration-300`}
    >
      <Shield className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} mr-1`} />
      <span className="font-medium">{Math.round(animatedScore)}</span>
      {showLabel && <span className="ml-1">Trust Score</span>}
    </div>
  );
};

export default TrustScoreBadge;