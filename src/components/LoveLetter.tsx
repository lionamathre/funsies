import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const letterPages = [
  {
    title: "Page 1",
    content: `Hey Love,

Happy 2nd anniversary to us! Can you believe it's been two whole years? Sometimes I still feel like we're those two clueless people just starting out, figuring each other out. And now here we are—two years later— with a bond so much deeper than when we started.

When I look back, I realize we've been through a LOT together. Not just the fun, easy moments, but the messy ones too—the fights, the misunderstandings, the drama, even the friendship breakups from our groups.`
  },
  {
    title: "Page 2", 
    content: `There were times when it felt like everything around us was falling apart, but somehow, we always held on to each other. And that's one of the things I'm most proud of: no matter what life threw at us, we came through it—stronger, wiser, and even more connected.

Sure, we've had our share of fights . But what makes us special is the way we recover. We don't let anger or ego win. Eventually, we sit down, talk it out, forgive, and remind each other why we're in this together.`
  },
  {
    title: "Page 3",
    content: `Those moments, as frustrating as they feel at the time, always end up teaching us patience, respect, and humility. And somehow, after every fight, I fall in love with you a little more, because I see how much you care about making "us" work.

You, my hangy baby, are truly a sweetheart. You're hardworking, and that's something I deeply admire. I respect the way you give your best in everything—whether it's work, responsibilities, or even the way you love me. You're someone I can rely on no matter what.`
  },
  {
    title: "Page 4",
    content: `Honestly, you've become my comfort zone, my safe place in this world. When I'm with you, I don't have to pretend or hide parts of myself—I can just be. And I think that's one of the rarest gifts in a relationship.

I love that our relationship isn't just about romance but also about friendship. You're not just my boyfriend—you're also my biggest supporter, my therapist when I overthink, and my clown when I need to laugh. Even when life gets messy, you find ways to make me smile.`
  },
  {
    title: "Page 5",
    content: `And then there's the other side of our journey—the way we've grown closer to God together. That's something I'll forever be thankful for. It's not just about loving each other—it's about building our love on faith. Every time we remind each other to pray, every time we talk about God and encourage each other spiritually, I feel our relationship being strengthened from the inside out. Though I have to work on this more, I truly believe that a relationship built on faith is unshakable.`
  },
  {
    title: "Page 6",
    content: `It gives me so much peace knowing that our foundation isn't just feelings, but something divine and lasting. I really believe He brought us together for a reason, and I'm so excited to see what His plan for us will unfold into.
Thank you for being you .. for all your quirks, your kindness, your patience, and your love. Thank you for choosing me every day, even when things get tough. I choose you too, now and always.`
  },
  {
    title: "Page 7",
    content: `If I had a dollar for every time I loved you, I'd be a billionaire… but broke, because I'd spend it all spoiling you. sksk

Looking back at these two years, what stands out isn't just the milestones—it's the everyday things. The random talks that last hours, the quiet comfort of just being together, the way you always know how to calm me down when I'm upset. It's in the little things, like your laugh, your encouragement when I doubt myself, and your ability to make even ordinary days feel special.`
  },
  {
    title: "Page 8",
    content: `We've grown so much—individually and as a couple. We've stumbled, we've argued, we've even lost people along the way. But through it all, we chose each other, every single time. And that's what makes me confident about our future. Because if we've survived all this already, imagine what we can conquer together moving forward.

So here's to us, to the lessons we've learned, the countless fights and makeups, the friendships we've lost but the love we've strengthened, the faith we've deepened, and the laughter that never stops.`
  },
  {
    title: "Page 9",
    content: `Here's to two years of loving, growing, and sometimes annoying the life out of each other. And here's to all the years ahead—years where we'll keep building, keep learning, keep laughing, and keep walking with God side by side.

Thank you for being my hardworking, loving, dependable, and sweet boyfriend, ie, soon to be Husband (; Thank you for being someone I can respect, someone I can lean on, and someone who makes me feel at home. I wouldn't trade what we have for anything.

Happy anniversary, my love. Let's keep writing this crazy, beautiful story together—fights, love , forgiveness , faith, and all. I love you more than words can say.

Forever yours,
Aggy 💕`
  }
];

interface LoveLetterProps {
  onNavigate: (section: string) => void;
}

const LoveLetter: React.FC<LoveLetterProps> = ({ onNavigate }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const nextPage = () => {
    if (currentPage < letterPages.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 flex items-center justify-center">
      {/* Floating Hearts */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-float text-pink-300 text-xl"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 30}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: '4s'
          }}
        >
          💖
        </div>
      ))}

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-script text-pink-600 mb-4">A Letter From My Heart</h2>
          <p className="text-gray-600">Pour yourself some tea and settle in, my love 💕</p>
        </div>

        {/* Book Container */}
        <div className="relative bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl shadow-2xl border border-pink-200 overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-pink-200 to-transparent opacity-50"></div>
          <div className="absolute top-4 right-4 text-pink-400 text-xl">🌸</div>

          {/* Page Content */}
          <div className={`p-8 md:p-12 min-h-[500px] transition-all duration-300 ${
            isFlipping ? 'scale-95 opacity-70' : 'scale-100 opacity-100'
          }`}>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-script text-purple-600 mb-4">
                {letterPages[currentPage].title}
              </h3>
              <div className="w-20 h-px bg-gradient-to-r from-pink-300 to-purple-300 mx-auto"></div>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-lg font-light">
              {letterPages[currentPage].content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-justify">
                  {paragraph.trim()}
                </p>
              ))}
            </div>

            {/* Decorative Elements */}
            <div className="flex justify-between items-end mt-8">
              <div className="text-pink-300 text-2xl animate-pulse">✨</div>
              <div className="text-center">
                <span className="text-sm text-gray-500">Page {currentPage + 1} of {letterPages.length}</span>
              </div>
              <div className="text-purple-300 text-2xl animate-pulse">🦋</div>
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-white/50 backdrop-blur-sm px-8 py-4 flex justify-between items-center border-t border-pink-200">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                currentPage === 0 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-pink-600 hover:bg-pink-100 hover:scale-105'
              }`}
            >
              <ChevronLeft size={20} />
              Previous
            </button>

            <div className="flex gap-2">
              {letterPages.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentPage ? 'bg-pink-500 w-6' : 'bg-pink-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextPage}
              disabled={currentPage === letterPages.length - 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                currentPage === letterPages.length - 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-pink-600 hover:bg-pink-100 hover:scale-105'
              }`}
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {currentPage === letterPages.length - 1 && (
          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('photos')}
              className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-pink-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              See Our Memories 📸
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveLetter;