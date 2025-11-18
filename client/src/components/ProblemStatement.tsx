import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import householdSurveyImage from '@assets/generated_images/Household_water_survey_research_060f07a2.png';
import satelliteDataImage from '@assets/generated_images/Satellite_water_data_monitoring_06ab4c8d.png';
import predictiveModelingImage from '@assets/generated_images/Predictive_water_modeling_analysis_aaab11ef.png';

export default function ProblemStatement() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const dataApproaches = [
    { 
      label: 'Household Surveys', 
      description: 'Traditional data collection through field research',
      image: householdSurveyImage
    },
    { 
      label: 'Satellite Data', 
      description: 'Remote sensing technology for water monitoring',
      image: satelliteDataImage
    },
    { 
      label: 'Predictive Modelling', 
      description: 'Advanced statistical analysis and forecasting',
      image: predictiveModelingImage
    }
  ];

  return (
    <section className="py-24 bg-background" id="problem-statement">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Behind the Numbers
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Progress toward SDG 6.1 has been slowed by <strong className="text-foreground">weak and fragmented data systems</strong>.
              </p>
              <p>
                The new <strong className="text-foreground italic">Science</strong> study (<a href="https://www.science.org/doi/10.1126/science.adh9578" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Greenwood et al. 2024</a>) combines household surveys, satellite data and machine learning to model safely managed drinking water access in <strong className="text-foreground">135 low- and middle- income countries (LMICs)</strong>.
              </p>
            
            </div>

            {/* Key Statistics */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-serif font-bold text-chart-1 mb-1">135</div>
                  <div className="text-sm text-muted-foreground">Countries Analyzed</div>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-serif font-bold text-chart-3 mb-1">6.5 billion people </div>
                  <div className="text-sm text-muted-foreground">Global Population Covered</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Data Integration Approach */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-6 text-center">Data Integration Approach</h3>
            <div className="grid grid-cols-3 gap-6">
              {dataApproaches.map((approach, index) => {
                const isHouseholdSurveys = approach.label === 'Household Surveys';
                const isHovered = hoveredCard === approach.label;
                const overlayClass = isHouseholdSurveys && isHovered ? 'bg-gray-600' : 'bg-black/40';
                
                return (
                  <div key={index} className="relative">
                    <Card 
                      className="hover-elevate h-80 overflow-hidden transition-all duration-300"
                      onMouseEnter={() => setHoveredCard(approach.label)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <CardContent className="p-0 h-full relative">
                        {/* Background Image */}
                        <div 
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url(${approach.image})` }}
                        />
                        {/* Overlay - Conditional based on hover */}
                        <div className={`absolute inset-0 transition-all duration-300 ${overlayClass}`} />
                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col justify-end p-6">
                          <div className="text-white">
                            {isHouseholdSurveys && isHovered ? (
                              <>
                                <h4 className="font-mono text-lg mb-2">27 MICS surveys</h4>
                                <p className="font-mono text-sm">covering 64,723 households</p>
                              </>
                            ) : (
                              <>
                                <h4 className="font-semibold text-lg mb-2">{approach.label}</h4>
                                <p className="text-sm opacity-90">{approach.description}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}