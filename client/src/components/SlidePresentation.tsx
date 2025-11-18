import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Target, Shield, Home, LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import slideBackground from '@assets/generated_images/African_clean_water_community_scene_b2ee0a9d.png';

interface CountrySlideData {
  country: string;
  bindingConstraint: string;
  policySolution: string;
}

export default function SlidePresentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [nextSlide, setNextSlide] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const countryData: CountrySlideData[] = [
    {
      country: 'Democratic Republic of the Congo',
      bindingConstraint: 'Poor water quality accross the country and unequal on-premise access',
      policySolution: 'Nationwide water safety initiative and investments for on-premises access in regions lacking household connections',
    },
    {
      country: 'Ethiopia',
      bindingConstraint: 'Poor water quality is the primary binding constraint across the country',
      policySolution: 'Nationwide water safety initiative',
    },
    {
      country: 'Lesotho',
      bindingConstraint: 'Lack of on-premise access throughout the country',
      policySolution: 'Nationwide investment program to expand household connections',
    }
  ];

  const newApproach = [
    'Invest where constraint is binding',
    'Country-specific targeted interventions',
    'Address all four SMDW criteria',
    'Data-driven resource allocation'
  ];

  const recommendations = [
    {
      icon: Shield,
      title: 'Strengthen Water Treatment',
      description: 'Implement comprehensive water safety programs and quality monitoring'
    },
    {
      icon: Home,
      title: 'Expand Household Access',
      description: 'Increase on-premises connections and last-mile infrastructure'
    },
    {
      icon: Target,
      title: 'Enforce Quality Safeguards',
      description: 'Establish and monitor microbial safety standards nationwide'
    }
  ];

  const totalSlides = 5;

  const goToNextSlide = () => {
    if (isTransitioning) return;
    const next = (currentSlide + 1) % totalSlides;
    setSlideDirection('right');
    setNextSlide(next);
    setIsTransitioning(true);
  };

  const goToPrevSlide = () => {
    if (isTransitioning) return;
    const next = (currentSlide - 1 + totalSlides) % totalSlides;
    setSlideDirection('left');
    setNextSlide(next);
    setIsTransitioning(true);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentSlide) return;
    setSlideDirection(index > currentSlide ? 'right' : 'left');
    setNextSlide(index);
    setIsTransitioning(true);
  };

  // Reset transition state after animation
  useEffect(() => {
    if (isTransitioning && nextSlide !== null) {
      const timer = setTimeout(() => {
        setCurrentSlide(nextSlide);
        setNextSlide(null);
        setIsTransitioning(false);
        setSlideDirection(null);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, nextSlide]);

  const renderSlideByIndex = (slideIndex: number) => {
    switch (slideIndex) {
      case 0:
        // Title slide
        return (
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="slide-title">
              Policy Implications: Smarter Investments
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed opacity-90" data-testid="slide-subtitle">
              Moving from broad infrastructure development to targeted, constraint-based interventions
            </p>
          </div>
        );

      case 1:
      case 2:
      case 3:
        // Country slides
        const countryIndex = slideIndex - 1;
        const country = countryData[countryIndex];
        return (
          <div className="max-w-6xl mx-auto">
            <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700 w-[924px] md:w-[1067px] h-[416px] md:h-[480px]">
              <CardContent className="p-8 h-full flex flex-col">
                <h2 className="text-3xl font-serif font-bold mb-8 text-white text-center" data-testid={`slide-country-${countryIndex}`}>
                  {country.country}
                </h2>
                
                <div className="flex-1">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-gray-200">
                        {country.country === "Democratic Republic of the Congo" ? "Binding Constraints" : "Binding Constraint"}
                      </h3>
                      <p className="text-lg text-gray-300 bg-red-900/30 p-6 rounded-lg border border-red-700/50">
                        {country.bindingConstraint}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-gray-200">
                        Policy Solution
                      </h3>
                      <p className="text-lg text-gray-300 bg-green-900/30 p-6 rounded-lg border border-green-700/50">
                        {country.policySolution}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        // New Approach slide
        return (
          <div className="max-w-6xl mx-auto">
            <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700 w-[924px] md:w-[1067px] h-[416px] md:h-[480px]">
              <CardContent className="p-8 h-full flex flex-col">
                <h2 className="text-3xl font-serif font-bold mb-8 text-white text-center" data-testid="slide-new-approach">
                  New Approach: Data-Driven Interventions
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-y-auto">
                  {/* New Approach Principles */}
                  <Card className="bg-green-900/30 border-green-700/50 h-full">
                    <CardContent className="p-6 h-full overflow-auto">
                      <h3 className="text-xl font-semibold mb-4 text-center text-green-200">
                        Strategic Principles
                      </h3>
                      <ul className="space-y-3">
                        {newApproach.map((item, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-200">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Priority Actions */}
                  <Card className="bg-blue-900/30 border-blue-700/50 h-full">
                    <CardContent className="p-6 h-full overflow-auto">
                      <h3 className="text-xl font-semibold mb-4 text-center text-blue-200">
                        Priority Actions for Sub-Saharan Africa
                      </h3>
                      <div className="space-y-4">
                        {recommendations.map((rec, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <div className="inline-flex p-2 rounded-lg bg-blue-800/40">
                              <rec.icon className="h-5 w-5 text-blue-300" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-blue-200">{rec.title}</h4>
                              <p className="text-sm text-gray-300">{rec.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const renderSlide = () => renderSlideByIndex(currentSlide);

  return (
    <section 
      className="relative min-h-screen py-24 flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${slideBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      id="policy-implications"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Navigation arrows */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20">
          <Button
            onClick={goToPrevSlide}
            variant="outline"
            size="icon"
            className="bg-gray-900/80 backdrop-blur-sm border-gray-600 text-white"
            aria-label="Previous slide"
            data-testid="button-prev-slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </div>
        
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20">
          <Button
            onClick={goToNextSlide}
            variant="outline"
            size="icon"
            className="bg-gray-900/80 backdrop-blur-sm border-gray-600 text-white"
            aria-label="Next slide"
            data-testid="button-next-slide"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              data-testid={`indicator-slide-${index}`}
            />
          ))}
        </div>

        {/* Slide content */}
        <div className="flex items-center justify-center min-h-[60vh] relative overflow-hidden">
          {/* Current Slide */}
          <div className={`absolute inset-0 ${isTransitioning ? 'hidden' : ''}`}>
            <div className="flex items-center justify-center h-full w-full">
              {renderSlide()}
            </div>
          </div>
          
          {/* Next Slide (during transition only) */}
          {isTransitioning && nextSlide !== null && (
            <div 
              className={`absolute inset-0 z-10 ${
                slideDirection === 'right' 
                  ? 'animate-slide-in-right' 
                  : 'animate-slide-in-left'
              }`}
            >
              <div className="flex items-center justify-center h-full w-full">
                {renderSlideByIndex(nextSlide)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}