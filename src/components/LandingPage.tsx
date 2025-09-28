import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (section: string) => void;
}

// ✅ FloatingElement accepts style + any normal <div> props
const FloatingElement: React.FC<{
  children: React.ReactNode;
  delay: number;
  duration: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, delay, duration, className = '', style }) => (
  <div
    className={`absolute animate-bounce ${className}`}
    style={{
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      ...style,
    }}
  >
    {children}
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Floating Hearts */}
      {[...Array(8)].map((_, i) => (
        <FloatingElement
          key={`heart-${i}`}
          delay={i * 0.5}
          duration={3 + (i % 3)}
          className="text-pink-400 text-2xl"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
        >
          💕
        </FloatingElement>
      ))}

      {/* Floating Bows */}
      {[...Array(6)].map((_, i) => (
        <FloatingElement
          key={`bow-${i}`}
          delay={i * 0.7}
          duration={4 + (i % 2)}
          className="text-purple-400 text-xl"
          style={{
            right: `${10 + i * 15}%`,
            top: `${15 + (i % 4) * 18}%`,
          }}
        >
          🎀
        </FloatingElement>
      ))}

      {/* Floating Sparkles */}
      {[...Array(10)].map((_, i) => (
        <FloatingElement
          key={`sparkle-${i}`}
          delay={i * 0.3}
          duration={2 + (i % 4)}
          className="text-yellow-300 text-lg"
          style={{
            left: `${5 + i * 9}%`,
            bottom: `${10 + (i % 5) * 15}%`,
          }}
        >
          ✨
        </FloatingElement>
      ))}

      {/* Main Content */}
      <div
        className={`text-center transform transition-all duration-1000 ${
          showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <div className="mb-8 relative">
          <h1 className="text-6xl md:text-8xl font-script text-pink-600 mb-4 animate-pulse">
            Happy 2 Years
          </h1>
          <div className="flex items-center justify-center gap-2 text-4xl md:text-6xl">
            <Heart className="text-red-400 animate-pulse" fill="currentColor" />
            <span className="font-script text-purple-600">Love!</span>
            <Heart className="text-red-400 animate-pulse" fill="currentColor" />
          </div>
        </div>

        <div className="bg-white/30 backdrop-blur-sm rounded-3xl p-8 mx-4 shadow-lg border border-pink-200">
          <p className="text-xl md:text-2xl text-gray-700 font-light mb-6 leading-relaxed">
            Two years of laughter, love, and endless adventures together!
            <br />
            Let's celebrate our beautiful journey... 💕
          </p>

          <button
            onClick={() => onNavigate('timeline')}
            className="group bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-pink-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span className="flex items-center gap-2">
              Start Our Story
              <ArrowDown className="group-hover:animate-bounce" size={20} />
            </span>
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 text-4xl animate-spin-slow">🌸</div>
      <div className="absolute top-20 right-20 text-3xl animate-pulse">🦋</div>
      <div className="absolute bottom-20 right-16 text-2xl animate-bounce">🌟</div>
    </div>
  );
};

export default LandingPage;
