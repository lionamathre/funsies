import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface Section {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
}

interface NavigationProps {
  sections: Section[];
  currentSection: string;
  onSectionChange: (sectionId: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ sections, currentSection, onSectionChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="fixed top-6 right-6 z-50 md:hidden bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg border border-pink-200 hover:bg-white/90 transition-all duration-300"
      >
        {isOpen ? <X size={24} className="text-pink-600" /> : <Menu size={24} className="text-pink-600" />}
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-8 left-1/2 transform -translate-x-1/2 z-40">
        <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-pink-200">
          <div className="flex gap-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => onSectionChange(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                    currentSection === section.id
                      ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md'
                      : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium">{section.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${
        isOpen ? 'visible' : 'invisible'
      }`}>
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`} onClick={toggleMenu}></div>
        
        <div className={`absolute top-0 right-0 h-full w-80 max-w-xs bg-gradient-to-br from-pink-50 to-purple-50 shadow-2xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-8 pt-20">
            <h3 className="text-2xl font-script text-pink-600 mb-8 text-center">Navigate Our Story</h3>
            <div className="space-y-3">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      onSectionChange(section.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 hover:scale-102 ${
                      currentSection === section.id
                        ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-lg'
                        : 'text-gray-700 hover:text-pink-600 hover:bg-white/70 border-2 border-transparent hover:border-pink-200'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{section.name}</span>
                  </button>
                );
              })}
            </div>
            
            <div className="mt-12 text-center">
              <div className="text-4xl mb-4">💕</div>
              <p className="text-sm text-gray-600 italic">Made with love for you</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;