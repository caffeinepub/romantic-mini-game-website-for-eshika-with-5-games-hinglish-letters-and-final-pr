import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export function ProposalCelebration() {
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Overlay image */}
      <div 
        className="absolute inset-0 opacity-30 animate-pulse-soft"
        style={{
          backgroundImage: 'url(/assets/generated/proposal-burst-overlay.dim_1600x900.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Animated hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 animate-float"
          style={{
            left: `${heart.x}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          {Math.random() > 0.5 ? (
            <Heart className="w-8 h-8 text-primary fill-primary opacity-70" />
          ) : (
            <Sparkles className="w-8 h-8 text-primary opacity-70" />
          )}
        </div>
      ))}
      
      {/* Center burst effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <Heart className="w-32 h-32 text-primary fill-primary animate-heart-beat opacity-50" />
          <Sparkles className="w-32 h-32 text-primary absolute top-0 left-0 animate-pulse-soft opacity-50" />
        </div>
      </div>
    </div>
  );
}
