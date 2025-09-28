import React from 'react';

const BackgroundAnimations: React.FC = () => {
  return (
    <>
      {/* Floating Clouds */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={`cloud-${i}`}
            className="absolute text-white opacity-20 animate-drift-right"
            style={{
              left: `-10%`,
              top: `${10 + i * 15}%`,
              fontSize: `${3 + Math.random() * 2}rem`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${20 + i * 5}s`
            }}
          >
            ☁️
          </div>
        ))}
      </div>

      {/* Floating Butterflies */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(4)].map((_, i) => (
          <div
            key={`butterfly-${i}`}
            className="absolute text-purple-300 opacity-40 animate-flutter"
            style={{
              right: `-5%`,
              top: `${20 + i * 20}%`,
              fontSize: '2rem',
              animationDelay: `${i * 3}s`,
              animationDuration: '15s'
            }}
          >
            🦋
          </div>
        ))}
      </div>

      {/* Twinkling Stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute text-yellow-200 opacity-30 animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '1rem',
              animationDelay: `${i * 0.8}s`,
              animationDuration: '3s'
            }}
          >
            ⭐
          </div>
        ))}
      </div>

      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(8)].map((_, i) => (
          <div
            key={`bg-heart-${i}`}
            className="absolute text-pink-200 opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '1.5rem',
              animationDelay: `${i * 1.2}s`,
              animationDuration: '6s'
            }}
          >
            💕
          </div>
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-pink-200 rounded-full opacity-10 animate-pulse blur-xl"></div>
        <div className="absolute top-3/4 right-1/4 w-40 h-40 bg-purple-200 rounded-full opacity-10 animate-pulse blur-xl" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-blue-200 rounded-full opacity-10 animate-pulse blur-xl" style={{ animationDelay: '4s' }}></div>
      </div>
    </>
  );
};

export default BackgroundAnimations;