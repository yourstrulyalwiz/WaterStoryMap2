import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Country {
  id: string;
  name: string;
  smdwCoverage: number;
  improvedSource: number;
  reliability: number;
  onPremises: number;
  microbialSafety: number;
}

interface WaterMapProps {
  title: string;
  description?: string;
  countries: Country[];
  selectedCountry?: string;
  onCountrySelect?: (countryId: string) => void;
  showComparison?: boolean;
}

export default function WaterMap({ 
  title, 
  description, 
  countries, 
  selectedCountry, 
  onCountrySelect,
  showComparison = false 
}: WaterMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const getColor = (coverage: number) => {
    if (coverage >= 80) return 'bg-chart-3';
    if (coverage >= 60) return 'bg-chart-5';
    if (coverage >= 40) return 'bg-chart-4';
    return 'bg-chart-2';
  };

  const selectedCountryData = countries.find(c => c.id === selectedCountry);
  const hoveredCountryData = countries.find(c => c.id === hoveredCountry);
  const displayCountry = hoveredCountryData || selectedCountryData;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        {description && (
          <p className="text-muted-foreground">{description}</p>
        )}
      </div>

      {/* Interactive Map Placeholder */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-0">
          {/* Map Grid - Simplified representation */}
          <div className="grid grid-cols-8 gap-1 p-6 min-h-[400px] bg-muted/10">
            {countries.map((country) => (
              <div
                key={country.id}
                className={`
                  ${getColor(country.smdwCoverage)} 
                  rounded cursor-pointer transition-all duration-200 p-2 text-xs text-white font-medium
                  hover:scale-105 hover:shadow-lg
                  ${selectedCountry === country.id ? 'ring-2 ring-primary ring-offset-2' : ''}
                `}
                onMouseEnter={() => setHoveredCountry(country.id)}
                onMouseLeave={() => setHoveredCountry(null)}
                onClick={() => onCountrySelect?.(country.id)}
                data-testid={`map-country-${country.id}`}
                title={`${country.name}: ${country.smdwCoverage}%`}
              >
                <div className="text-center">
                  <div className="truncate">{country.name}</div>
                  <div className="font-bold">{country.smdwCoverage}%</div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3">
            <div className="text-sm font-semibold mb-2">SMDW Coverage</div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-chart-3 rounded"></div>
                <span>80%+</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-chart-5 rounded"></div>
                <span>60-79%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-chart-4 rounded"></div>
                <span>40-59%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-chart-2 rounded"></div>
                <span>&lt;40%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Country Details */}
      {displayCountry && (
        <Card className="hover-elevate" data-testid="card-country-details">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-xl font-semibold">{displayCountry.name}</h4>
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-primary">
                  {displayCountry.smdwCoverage}%
                </div>
                <div className="text-sm text-muted-foreground">SMDW Coverage</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-lg font-mono font-bold text-chart-1">
                  {displayCountry.improvedSource}%
                </div>
                <div className="text-sm text-muted-foreground">Improved Source</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-mono font-bold text-chart-2">
                  {displayCountry.reliability}%
                </div>
                <div className="text-sm text-muted-foreground">Reliability</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-mono font-bold text-chart-3">
                  {displayCountry.onPremises}%
                </div>
                <div className="text-sm text-muted-foreground">On-premises</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-mono font-bold text-chart-4">
                  {displayCountry.microbialSafety}%
                </div>
                <div className="text-sm text-muted-foreground">Microbial Safety</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}