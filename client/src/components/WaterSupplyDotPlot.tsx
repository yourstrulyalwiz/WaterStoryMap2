import { useState, useEffect } from 'react';
import * as React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Droplet } from 'lucide-react';
import { getCountryData, availableCountries, componentIndicators } from '@/data/waterSupplyData';
import type { WaterSupplyData } from '@shared/schema';

interface ComponentDataPoint {
  region: string;
  value: number;
  incomeGroup: string;
  allMetrics: {
    improvedSource: number;
    accessOnPremise: number;
    availableWhenNeeded: number;
    contamination: number;
    safelyManagedDrinkingWater: number;
  };
}

interface SeriesData {
  regions: string[];
  seriesByComponent: Record<string, ComponentDataPoint[]>;
  dynamicHeight: number;
}

const chartConfig = {
  improvedSource: {
    label: "Improved Source",
    color: "#1B5E20",
  },
  accessOnPremise: {
    label: "Accessible on Premise", 
    color: "#DC2626",
  },
  availableWhenNeeded: {
    label: "Available when Needed",
    color: "hsl(32, 95%, 44%)",
  },
  contamination: {
    label: "Free from Contamination",
    color: "#6A1B9A",
  },
  safelyManagedDrinkingWater: {
    label: "Safely Managed Drinking Water",
    color: "#0288D1",
  },
};

const componentKeys = Object.keys(chartConfig);

// Data transformation utility
function deriveSeries(countryData: WaterSupplyData[]): SeriesData {
  // Sort regions alphabetically
  const sortedData = [...countryData].sort((a, b) => 
    a.region.localeCompare(b.region)
  );
  
  const regions = sortedData.map(d => d.region);
  const seriesByComponent: Record<string, ComponentDataPoint[]> = {};
  
  // Create series for each component
  componentKeys.forEach(componentKey => {
    seriesByComponent[componentKey] = sortedData.map(data => {
      let value: number;
      switch (componentKey) {
        case 'improvedSource':
          value = data.improvedSource;
          break;
        case 'accessOnPremise':
          value = data.accessOnPremise;
          break;
        case 'availableWhenNeeded':
          value = data.availableWhenNeeded;
          break;
        case 'contamination':
          // Use original contamination values (already represents "No contamination")
          value = data.contamination;
          break;
        case 'safelyManagedDrinkingWater':
          value = data.safelyManagedDrinkingWater;
          break;
        default:
          value = 0;
      }
      
      return {
        region: data.region,
        value,
        incomeGroup: data.incomeGroup,
        allMetrics: {
          improvedSource: data.improvedSource,
          accessOnPremise: data.accessOnPremise,
          availableWhenNeeded: data.availableWhenNeeded,
          contamination: data.contamination,
          safelyManagedDrinkingWater: data.safelyManagedDrinkingWater,
        }
      };
    });
  });
  
  const dynamicHeight = Math.max(400, regions.length * 24 + 120);
  
  return { regions, seriesByComponent, dynamicHeight };
}

export default function WaterSupplyDotPlot() {
  const [selectedCountry, setSelectedCountry] = useState<string>(availableCountries[0]);
  const [visibleComponents, setVisibleComponents] = useState<{[key: string]: boolean}>({
    improvedSource: true,
    accessOnPremise: true,
    availableWhenNeeded: true,
    contamination: true,
    safelyManagedDrinkingWater: true,
  });
  
  const [highlightedComponents, setHighlightedComponents] = useState<{[key: string]: boolean}>({
    improvedSource: false,
    accessOnPremise: false,
    availableWhenNeeded: false,
    contamination: false,
    safelyManagedDrinkingWater: false,
  });

  const countryData = getCountryData(selectedCountry);
  const { regions, seriesByComponent, dynamicHeight } = deriveSeries(countryData);

  // Reset highlights when switching countries
  useEffect(() => {
    setHighlightedComponents({
      improvedSource: false,
      accessOnPremise: false,
      availableWhenNeeded: false,
      contamination: false,
      safelyManagedDrinkingWater: false,
    });
  }, [selectedCountry]);

  const handleComponentToggle = (componentKey: string) => {
    setVisibleComponents(prev => ({
      ...prev,
      [componentKey]: !prev[componentKey]
    }));
  };

  const handleSelectAll = () => {
    const allVisible = componentKeys.every(key => visibleComponents[key]);
    const newState = componentKeys.reduce((acc, key) => {
      acc[key] = !allVisible;
      return acc;
    }, {} as {[key: string]: boolean});
    setVisibleComponents(newState);
  };

  const allVisible = componentKeys.every(key => visibleComponents[key]);
  const noneVisible = componentKeys.every(key => !visibleComponents[key]);

  // Define binding constraints for each country
  const bindingConstraints: { [key: string]: string } = {
    "Democratic Republic of the Congo": "Poor Water Quality (E. Coli Contamination) and Unequal On-Premise Access",
    "Ethiopia": "Poor Water Quality (E. Coli Contamination)",
    "Lesotho": "Lack of On-Premise Access"
  };

  // Mapping from text phrases to component keys
  const constraintToComponentMap: { [key: string]: string } = {
    "Poor Water Quality (E. Coli Contamination)": "contamination",
    "E. Coli Contamination": "contamination",
    "E. Coli contamination": "contamination", 
    "E Coli Contamination": "contamination",
    "E Coli contamination": "contamination",
    "Unequal On-Premise Access": "accessOnPremise",
    "Lack of On-Premise Access": "accessOnPremise",
    "Accessible on Premise": "accessOnPremise",
    "Access on Premise": "accessOnPremise"
  };

  // Function to render interactive constraint text
  const renderInteractiveConstraintText = (constraintText: string) => {
    const words = constraintText.split(/(\s+)/);
    let result: JSX.Element[] = [];
    let currentPhrase = "";
    
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      currentPhrase += word;
      
      // Check if current phrase matches any constraint
      const matchingComponent = constraintToComponentMap[currentPhrase.trim()];
      
      if (matchingComponent) {
        // Found a match, make it clickable
        const isHighlighted = highlightedComponents[matchingComponent];
        const componentColor = chartConfig[matchingComponent as keyof typeof chartConfig]?.color || '#666666';
        result.push(
          <span
            key={`phrase-${i}`}
            className={`cursor-pointer transition-all duration-200 hover:bg-accent hover:text-accent-foreground px-1 py-0.5 rounded font-bold ${
              isHighlighted ? 'bg-accent text-accent-foreground' : ''
            }`}
            style={{ 
              color: isHighlighted ? undefined : componentColor 
            }}
            onClick={() => {
              setHighlightedComponents(prev => ({
                ...prev,
                [matchingComponent]: !prev[matchingComponent]
              }));
            }}
            data-testid={`constraint-${matchingComponent}`}
          >
            {currentPhrase.trim()}
          </span>
        );
        currentPhrase = "";
      } else if (word.trim() === "and" && currentPhrase.trim() !== "") {
        // Add non-clickable text that was accumulated
        result.push(<span key={`text-${i}`}>{currentPhrase}</span>);
        currentPhrase = "";
      }
    }
    
    // Add any remaining text
    if (currentPhrase.trim()) {
      result.push(<span key="remaining">{currentPhrase}</span>);
    }
    
    return result;
  };

  return (
    <div className="space-y-6">
      {/* Chart */}
      <Card className="bg-card border border-border">
        <CardContent className="pt-6">
          {/* Country Name at Top Left */}
          <div className="mb-4">
            <h3 className="text-2xl font-serif font-bold text-foreground">
              {selectedCountry}
            </h3>
          </div>
          
          <ChartContainer config={chartConfig} className="w-full" style={{ height: `${dynamicHeight}px` }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 120 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis 
                  type="number"
                  dataKey="value"
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  type="category"
                  dataKey="region"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  width={110}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length > 0) {
                      const data = payload[0].payload as ComponentDataPoint;
                      const hoveredComponent = payload[0].dataKey as string;
                      
                      return (
                        <div className="bg-background border border-border rounded-lg p-3 shadow-lg min-w-[280px]">
                          <div className="text-sm font-semibold mb-2 text-foreground">
                            {data.region}
                          </div>
                          <div className="space-y-1">
                            {componentKeys.map((componentKey) => {
                              const config = chartConfig[componentKey as keyof typeof chartConfig];
                              let value: number;
                              // Use original values for all components including contamination
                              value = data.allMetrics[componentKey as keyof typeof data.allMetrics];
                              
                              const isHovered = componentKey === hoveredComponent;
                              
                              return (
                                <div key={componentKey} className={`flex justify-between text-xs ${isHovered ? 'font-semibold' : ''}`}>
                                  <div className="flex items-center space-x-2">
                                    <div 
                                      className="w-2 h-2 rounded-full" 
                                      style={{ backgroundColor: config.color }}
                                    />
                                    <span className={isHovered ? 'text-foreground' : 'text-muted-foreground'}>
                                      {config.label}
                                    </span>
                                  </div>
                                  <span className={isHovered ? 'text-foreground' : 'text-foreground'}>
                                    {value.toFixed(1)}%
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />

                {/* Render scatter series for each visible component */}
                {componentKeys.map((componentKey, index) => {
                  if (!visibleComponents[componentKey]) return null;
                  
                  const config = chartConfig[componentKey as keyof typeof chartConfig];
                  const data = seriesByComponent[componentKey];
                  const isHighlighted = highlightedComponents[componentKey];
                  
                  // Apply small offset to reduce overplotting
                  const xOffset = (index - 2) * 0.75; // Center around 0
                  
                  // For DRC accessOnPremise, only highlight dots < 50%
                  const shouldUseSelectiveHighlighting = 
                    selectedCountry === "Democratic Republic of the Congo" && 
                    componentKey === "accessOnPremise" && 
                    isHighlighted;
                  
                  const offsetData = data.map(point => ({
                    ...point,
                    value: point.value + xOffset
                  }));
                  
                  // Custom shape function for selective highlighting
                  const CustomDot = (props: any) => {
                    const { cx, cy, payload } = props;
                    
                    if (shouldUseSelectiveHighlighting) {
                      // For DRC: highlight dots < 50% with black, dots >= 50% with blue
                      const accessValue = payload.allMetrics.accessOnPremise;
                      const isBelow50 = accessValue < 50;
                      const isAbove50 = accessValue >= 50;
                      
                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={(isBelow50 || isAbove50) ? 6 : 5}
                          fill={config.color}
                          stroke={isBelow50 ? '#000000' : isAbove50 ? '#0066ff' : config.color}
                          strokeWidth={(isBelow50 || isAbove50) ? 3 : 1}
                          fillOpacity={(isBelow50 || isAbove50) ? 1 : 0.8}
                        />
                      );
                    }
                    
                    // Default rendering
                    return (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHighlighted ? 6 : 5}
                        fill={config.color}
                        stroke={isHighlighted ? '#000000' : config.color}
                        strokeWidth={isHighlighted ? 3 : 1}
                        fillOpacity={isHighlighted ? 1 : 0.8}
                      />
                    );
                  };
                  
                  return (
                    <Scatter
                      key={componentKey}
                      dataKey="value"
                      data={offsetData}
                      fill={config.color}
                      shape={<CustomDot />}
                    />
                  );
                })}
              </ScatterChart>
            </ResponsiveContainer>
          </ChartContainer>
          
          {/* Axis Labels */}
          <div className="flex justify-center mt-2">
            <span className="text-xs text-muted-foreground">Coverage (%)</span>
          </div>
          <div className="absolute left-4 top-1/2 transform -rotate-90 origin-center">
            <span className="text-xs text-muted-foreground">Region</span>
          </div>
          
          {/* Binding Constraint Section */}
          <div className="mt-6 pt-4 border-t border-border">
            <h4 className="font-serif font-bold mb-2 text-foreground text-[20px]">
              {selectedCountry === "Democratic Republic of the Congo" ? "Binding Constraints" : "Binding Constraint"}
            </h4>
            <div className="text-muted-foreground mt-[15px] mb-[15px] text-[18px]">
              {bindingConstraints[selectedCountry] 
                ? renderInteractiveConstraintText(bindingConstraints[selectedCountry])
                : "Not specified"
              }
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Controls */}
      <Card className="bg-card border border-border">
        <CardContent className="space-y-6 pt-6">
          {/* Country Selector */}
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-foreground">Country</label>
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-[280px]" data-testid="select-country">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableCountries.map(country => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Badge variant="secondary" className="ml-4">
              {regions.length} regions
            </Badge>
          </div>

          {/* Component Filters */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">Visible Components</label>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSelectAll}
                data-testid="button-toggle-all"
              >
                {allVisible ? 'Hide All' : 'Show All'}
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {componentKeys.map(componentKey => (
                <div key={componentKey} className="flex items-center space-x-2">
                  <Checkbox
                    id={componentKey}
                    checked={visibleComponents[componentKey]}
                    onCheckedChange={() => handleComponentToggle(componentKey)}
                    data-testid={`checkbox-${componentKey}`}
                  />
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: chartConfig[componentKey as keyof typeof chartConfig].color }}
                    />
                    <label 
                      htmlFor={componentKey} 
                      className="text-sm font-medium cursor-pointer"
                    >
                      {chartConfig[componentKey as keyof typeof chartConfig].label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Source Note */}
      <div className="text-xs text-muted-foreground text-center">
        Source: Processed from subnational water supply coverage data. 
        Regions sorted alphabetically.
      </div>
    </div>
  );
}