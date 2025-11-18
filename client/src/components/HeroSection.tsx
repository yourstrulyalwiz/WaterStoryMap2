import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroImage from '@assets/generated_images/African_water_collection_scene_3bc9b080.png';

interface HeroSectionProps {
  onScrollToNext: () => void;
}

export default function HeroSection({ onScrollToNext }: HeroSectionProps) {
  const [currentStat, setCurrentStat] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    { number: '4.4 billion', label: 'people lack safely managed drinking water', highlight: true },
    { number: '2.1 billion', label: 'official JMP estimate', highlight: false },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary/40" />
      </div>
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
          <div>Uncovering Constraints to</div>
          <div className="pt-[10px] pb-[10px]">Universal Safely Managed Water</div>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Access to clean water is a human right.
        </p>

        {/* Animated Statistics */}
        <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8 border border-white/20">
            <div className="text-[45px] font-serif font-bold mb-2 transition-all duration-500">
              {stats[currentStat].number}
            </div>
            <div className="text-lg md:text-xl">
              {stats[currentStat].label}
            </div>
            <div className="text-sm mt-2 h-5">
              {stats[currentStat].highlight && (
                <span className="text-yellow-200">— more than half the world's population, new Science study estimate</span>
              )}
            </div>
          </div>
        </div>

        <Button 
          onClick={onScrollToNext}
          variant="outline" 
          size="lg"
          className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
          data-testid="button-explore-story"
        >
          Explore the Story
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/60" />
      </div>
    </section>
  );
}