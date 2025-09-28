import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Add sparkle to trail
      if (Math.random() > 0.7) { // 30% chance to add sparkle
        const newSparkle = {
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          id: trailId++
        };
        
        setTrail(prev => [...prev, newSparkle]);
        
        // Remove sparkle after animation
        setTimeout(() => {
          setTrail(prev => prev.filter(sparkle => sparkle.id !== newSparkle.id));
        }, 1000);
      }

      // Check if hovering over clickable element
      const element = e.target as HTMLElement;
      const isClickable = element.tagName === 'BUTTON' || 
                         element.tagName === 'A' || 
                         element.onclick !== null ||
                         element.classList.contains('cursor-pointer') ||
                         window.getComputedStyle(element).cursor === 'pointer';
      
      setIsPointer(isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        className={`fixed pointer-events-none z-50 transition-all duration-200 ${
          isPointer ? 'scale-150' : 'scale-100'
        }`}
        style={{
          left: position.x - 10,
          top: position.y - 10,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className={`w-5 h-5 rounded-full ${
          isPointer 
            ? 'bg-pink-400 animate-pulse' 
            : 'bg-gradient-to-r from-pink-400 to-purple-400'
        } opacity-80`}></div>
      </div>

      {/* Sparkle trail */}
      {trail.map((sparkle) => (
        <div
          key={sparkle.id}
          className="fixed pointer-events-none z-40 text-yellow-300 animate-ping"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            fontSize: '12px',
          }}
        >
          ✨
        </div>
      ))}
    </>
  );
};

export default CustomCursor;