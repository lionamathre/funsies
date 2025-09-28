import React, { useState } from 'react';
import { Camera, Heart, Star, Smile } from 'lucide-react';
import p1 from "../assets/images/p1.jpg";
import p2 from "../assets/images/p2.jpg";
import p3 from "../assets/images/p3.jpg";
import p4 from "../assets/images/p4.jpg";
import p5 from "../assets/images/p5.jpg";
import p6 from "../assets/images/p6.jpg";
import p7 from "../assets/images/p7.jpg";
import p8 from "../assets/images/p8.jpg";
import p9 from "../assets/images/p9.jpg";
import p10 from "../assets/images/p10.jpg";
import p11 from "../assets/images/p11.jpg";
import p12 from "../assets/images/p12.jpg";
import p13 from "../assets/images/p13.jpg";
import p14 from "../assets/images/p14.jpg";
import p15 from "../assets/images/p15.jpg";
import p16 from "../assets/images/p16.jpg";
import p17 from "../assets/images/p17.jpg";
import p18 from "../assets/images/p18.jpg";


interface Photo {
  id: number;
  src: string;
  caption: string;
  funnyCaption: string;
  date: string;
  rotation: number;
}

const photos: Photo[] = [
  {
    id: 1,
    src: p1,
    caption: "Our First Picture?",
    funnyCaption: "When you came sat next to me, My heart jumped out of my chest!! ",
    date: "August 2023",
    rotation: -2
  },
  {
    id: 2,
    src: p4,
    caption: "Our Date Selfie",
    funnyCaption: "I was so excited and nervous, I wanted to hold your hand the whole time! ",
    date: "October 2023",
    rotation: 3
  },
  {
    id: 3,
    src: p2,
    caption: "First Intimate Time",
    funnyCaption: "You made me feel so special and loved, I never wanted that Car ride to end! ",
    date: "May 2023",
    rotation: -1
  },
  {
    id: 4,
    src: p16,
    caption: "My first time hugging a male-",
    funnyCaption: "When you hugged me, I felt like I was in heaven. Your arms are my favorite place to be. I wanted to look into your eyes forever. ",
    date: "October 2023",
    rotation: 2
  },
  {
    id: 5,
    src: p5,
    caption: "Naughty Hangy",
    funnyCaption: "It was my first time recieving affection from a guy, so I was nervous and embarrassed. But now that I look back, This is a part of you that I love the most. A little puppy <3 ",
    date: "December 2023",
    rotation: -3
  },
  {
    id: 6,
    src: p11,
    caption: "Our first? hehe",
    funnyCaption: "I remember that day like it was yesterday. You were so cute trying to lead on. I loved you more on this day. I wanted to care for you and love you forever. ",
    date: "January 2024",
    rotation: 1
  },
  {
    id: 9,
    src: p9,
    caption: "Our last? )):",
    funnyCaption: "Never thought that would be the last time I could come to ur house. I loved everthing about that day. My Boy looked so Handsome <33",
    date: "May 2024",
    rotation: -2
  },
  {
    id: 8,
    src: p10,
    caption: "Our first Trip Together",
    funnyCaption: "Happiest day ever. I never wanted that day to end. I loved every second of it and I still cherish the memories we all made. ",
    date: "July 2024",
    rotation: 3
  },
  {
    id: 9,
    src: p8,
    caption: "Our First onam",
    funnyCaption: "You were Handsome as ever. I loved seeing you in traditional clothes. Wish I looked prettier that day. >:",
    date: "September 2024",
    rotation: -2
  },
  {
    id: 10,
    src: p17,
    caption: "IV Day",
    funnyCaption: "Love this photo of us. The way you look at me ¬_¬  ",
    date: "September 2024",
    rotation: 3
  }
];

interface PhotoGalleryProps {
  onNavigate: (section: string) => void;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ onNavigate }) => {
  const [hoveredPhoto, setHoveredPhoto] = useState<number | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-script text-pink-600 mb-4">Our Memory Wall</h2>
          <p className="text-xl text-gray-600">Every picture tells our story 📸💕</p>
          <div className="flex justify-center gap-2 mt-4">
            <Camera className="text-pink-400 animate-pulse" size={24} />
            <Heart className="text-red-400 animate-bounce" size={24} fill="currentColor" />
            <Star className="text-yellow-400 animate-ping" size={24} fill="currentColor" />
          </div>
        </div>

        {/* Polaroid Gallery */}
        <div className="flex flex-wrap justify-center gap-8">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className={`bg-white p-4 pb-16 shadow-xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 relative group ${
                hoveredPhoto === photo.id ? 'z-10' : ''
              }`}
              style={{
                transform: `rotate(${photo.rotation}deg)`,
                maxWidth: '280px'
              }}
              onMouseEnter={() => setHoveredPhoto(photo.id)}
              onMouseLeave={() => setHoveredPhoto(null)}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Polaroid Image */}
              <div className="w-64 h-48 overflow-hidden bg-gray-100">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Polaroid Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-handwriting text-gray-700 text-center text-lg">
                  {photo.caption}
                </p>
                <p className="text-gray-500 text-center text-sm mt-1">
                  {photo.date}
                </p>
              </div>

              {/* Hover Effects */}
              {hoveredPhoto === photo.id && (
                <>
                  <div className="absolute -top-2 -right-2 animate-bounce">
                    <div className="bg-pink-400 text-white rounded-full p-2">
                      <Heart size={16} fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to see more! ✨
                  </div>
                </>
              )}

              {/* Decorative Tape */}
              <div className="absolute -top-1 left-8 w-8 h-4 bg-yellow-200 opacity-70 rotate-12"></div>
              <div className="absolute -top-1 right-8 w-8 h-4 bg-pink-200 opacity-70 -rotate-12"></div>
            </div>
          ))}
        </div>

        {/* Photo Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full relative">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
              
              <div className="text-center">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-2xl font-script text-pink-600 mb-2">
                  {selectedPhoto.caption}
                </h3>
                <p className="text-gray-600 mb-2">{selectedPhoto.date}</p>
                <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-4">
                  <p className="text-lg text-gray-700 italic">
                    "{selectedPhoto.funnyCaption}"
                  </p>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl animate-pulse" style={{animationDelay: `${i * 0.2}s`}}>
                      💖
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Memory Stats */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-8 mt-16 border border-pink-200">
          <h3 className="text-3xl font-script text-center text-purple-600 mb-8">
            Our Photo Journey 📊
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/70 rounded-xl p-6">
              <div className="text-4xl mb-2">📸</div>
              <div className="text-3xl font-bold text-pink-600">{photos.length}</div>
              <div className="text-gray-600">Memories Captured</div>
            </div>
            <div className="bg-white/70 rounded-xl p-6">
              <div className="text-4xl mb-2">😂</div>
              <div className="text-3xl font-bold text-purple-600">1000+</div>
              <div className="text-gray-600">Silly Faces Made</div>
            </div>
            <div className="bg-white/70 rounded-xl p-6">
              <div className="text-4xl mb-2">🌍</div>
              <div className="text-3xl font-bold text-blue-600">12</div>
              <div className="text-gray-600">Places Explored</div>
            </div>
            <div className="bg-white/70 rounded-xl p-6">
              <div className="text-4xl mb-2">💕</div>
              <div className="text-3xl font-bold text-red-600">∞</div>
              <div className="text-gray-600">Love Shared</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('thanks')}
            className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-pink-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Final Surprise! ✨
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoGallery;