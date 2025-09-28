import React, { useEffect, useState } from 'react';
import { Heart, Star, Sparkles, Music } from 'lucide-react';

interface ThankYouProps {
  onNavigate: (section: string) => void;
}

const ThankYou: React.FC<ThankYouProps> = ({ onNavigate }) => {
  const [showContent, setShowContent] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 1000);
    setTimeout(() => setShowHearts(true), 2000);
  }, []);

  return (
    <div className="min-h-screen py-20 px-4 flex items-center justify-center relative overflow-hidden">
      {/* Floating Hearts Animation */}
      {showHearts && (
        <>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-up text-pink-400 pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '6s',
                fontSize: `${1 + Math.random()}rem`
              }}
            >
              💖
            </div>
          ))}
        </>
      )}

      {/* Twinkling Stars */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute animate-twinkle text-yellow-300 pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
            fontSize: '1.5rem'
          }}
        >
          ✨
        </div>
      ))}

      <div className="max-w-4xl mx-auto text-center">
        <div className={`transform transition-all duration-2000 ${
          showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          
          {/* Main Thank You Message */}
          <div className="bg-gradient-to-br from-white/80 to-pink-50/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-pink-200 mb-12">
            <div className="text-6xl mb-8">💕</div>
            
            <h1 className="text-5xl md:text-7xl font-script text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 mb-8">
              To Many More Years Together
            </h1>
            
            <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              <p className="font-light">
                My Hangy baby, these two years with you have been the most beautiful chapters of my life. 
                You've turned ordinary moments into my best memories.
              </p>
              
              <p className="font-light">
                Thank you for your terrible jokes that somehow always make me laugh, for your warm hugs, 
                for holding my hand (without me fighting for it :3), and for loving me exactly as I am while inspiring me to become 
                the best version of myself.
              </p>
              
              <p className="font-light">
                Here's to more love, more growth, and more of everything 
                that makes us... us. I can't wait to see what the future holds for our beautiful story.
                I love you Hank. I love you so much. Let's keep making memories together! 💖
              </p>
              
              <div className="text-2xl font-script text-pink-600 mt-8">
                Forever yours,<br />
                With all my love 💕
              </div>
            </div>
          </div>

          {/* Relationship Milestones */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-pink-200">
              <h3 className="text-2xl font-script text-purple-600 mb-6">What We've Built Together</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏠</span>
                  <span className="text-gray-700">Great friendship</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🤝</span>
                  <span className="text-gray-700">An unbreakable partnership</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💭</span>
                  <span className="text-gray-700">Countless inside jokes and memories</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌟</span>
                  <span className="text-gray-700">Dreams we're chasing together</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-purple-200">
              <h3 className="text-2xl font-script text-pink-600 mb-6">Looking Forward To</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✈️</span>
                  <span className="text-gray-700">More adventures around the world</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎭</span>
                  <span className="text-gray-700">Being closer with God</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💍</span>
                  <span className="text-gray-700">Having 2 mini hangys and 2 mini aggies</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👴👵</span>
                  <span className="text-gray-700">Growing old together</span>
                </div>
              </div>
            </div>
          </div>

          {/* Final Interactive Element */}
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-8 border border-pink-200">
            <h3 className="text-3xl font-script text-purple-600 mb-6">Our Love in Numbers</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">730</div>
                <div className="text-gray-600">Days Together</div>
                <div className="text-2xl mt-2">📅</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">∞</div>
                <div className="text-gray-600">Laughs Shared</div>
                <div className="text-2xl mt-2">😂</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">590</div>
                <div className="text-gray-600">Kisses Given</div>
                <div className="text-2xl mt-2">💋</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">1</div>
                <div className="text-gray-600">Perfect Love</div>
                <div className="text-2xl mt-2">💕</div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-center mt-12 flex-wrap">
            <button
              onClick={() => onNavigate('landing')}
              className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-pink-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Start Over 💕
            </button>
            <button
              onClick={() => onNavigate('timeline')}
              className="bg-gradient-to-r from-purple-400 to-blue-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-purple-500 hover:to-blue-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Relive Our Journey ✨
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 text-4xl animate-bounce">🌸</div>
      <div className="absolute top-20 right-20 text-3xl animate-pulse">🦋</div>
      <div className="absolute bottom-20 right-16 text-2xl animate-spin-slow">💫</div>
    </div>
  );
};

export default ThankYou;