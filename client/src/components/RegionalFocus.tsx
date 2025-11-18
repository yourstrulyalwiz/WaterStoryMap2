import { Card, CardContent } from '@/components/ui/card';
import AfricaStoryMap from './AfricaStoryMap';
import infraImage from '@assets/generated_images/Modern_water_infrastructure_Africa_45860560.png';

export default function RegionalFocus() {
  // todo: remove mock functionality  
  const africaCountries = [
    { id: 'chad', name: 'Chad', smdwCoverage: 12, improvedSource: 63, reliability: 85, onPremises: 18, microbialSafety: 25 },
    { id: 'gambia', name: 'Gambia', smdwCoverage: 45, improvedSource: 87, reliability: 89, onPremises: 65, microbialSafety: 55 },
    { id: 'togo', name: 'Togo', smdwCoverage: 22, improvedSource: 78, reliability: 82, onPremises: 25, microbialSafety: 40 },
    { id: 'car', name: 'CAR', smdwCoverage: 18, improvedSource: 65, reliability: 80, onPremises: 22, microbialSafety: 30 },
    { id: 'lesotho', name: 'Lesotho', smdwCoverage: 26, improvedSource: 85, reliability: 88, onPremises: 35, microbialSafety: 68 },
    { id: 'mauritius', name: 'Mauritius', smdwCoverage: 78, improvedSource: 95, reliability: 92, onPremises: 88, microbialSafety: 85 },
    { id: 'drc', name: 'DRC', smdwCoverage: 14, improvedSource: 73, reliability: 80, onPremises: 50, microbialSafety: 30 },
    { id: 'kenya', name: 'Kenya', smdwCoverage: 35, improvedSource: 82, reliability: 85, onPremises: 45, microbialSafety: 52 },
  ];

  return (
    <>
      {/* Hero-style transition section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden" id="regional-focus">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: `url(${infraImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary/40" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Sub-Saharan Africa, Infrastructure vs Water Quality
          </h2>
          <p className="text-lg md:text-xl opacity-90">
            In Sub-Saharan Africa, the mismatch is clear: the pipes exist, 
            but the water is often unsafe to drink.
          </p>
        </div>
      </section>

      {/* Interactive StoryMap Section */}
      <AfricaStoryMap countries={africaCountries} />
    </>
  );
}