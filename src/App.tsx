import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Music, ArrowDown, Calendar, Camera, MessageCircle } from 'lucide-react';
import LandingPage from './components/LandingPage';

import LoveLetter from './components/LoveLetter';
import PhotoGallery from './components/PhotoGallery';
import ThankYou from './components/ThankYou';
import CustomCursor from './components/CustomCursor';
import BackgroundAnimations from './components/BackgroundAnimations';
import Navigation from './components/Navigation';

const sections = [
  { id: 'landing', name: 'Home', icon: Heart, component: LandingPage },
  { id: 'loveLetter', name: 'Love Letter', icon: MessageCircle, component: LoveLetter },
  { id: 'photos', name: 'Memories', icon: Camera, component: PhotoGallery },
  { id: 'thanks', name: 'Thank You', icon: Sparkles, component: ThankYou },
];

function App() {
  const [currentSection, setCurrentSection] = useState('landing');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  const CurrentComponent = sections.find(section => section.id === currentSection)?.component || LandingPage;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">💕</div>
          <p className="text-2xl font-script text-pink-600">Creating magic for you...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 relative overflow-hidden">
      <CustomCursor />
      <BackgroundAnimations />
      
      <Navigation 
        sections={sections}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />
      
      <main className="relative z-10">
        <CurrentComponent onNavigate={setCurrentSection} />
      </main>
    </div>
  );
}

export default App;