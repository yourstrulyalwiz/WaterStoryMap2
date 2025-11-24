import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// GeoJSON type definitions
interface GeoJSONFeature {
  type: 'Feature';
  properties: {
    ISO_A3: string;
    NAM_0: string;
    [key: string]: any;
  };
  geometry: any;
}

interface GeoJSONFeatureCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

// Fix for default markers in Leaflet - use local package icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// SMDW Data interface from Excel file
interface SMDWCountryData {
  country: string;
  CountryCode: string;
  incomegroup: string;
  unregionname: string;
  unsubregionname: string;
  smdwcoverage_meanpredictionacros: number;
  improved_pop: number;
  access_pop: number;
  available_pop: number;
  ecoli_pop: number;
  smdw_pop: number;
}

// Legacy interface for backward compatibility
interface Country {
  id: string;
  name: string;
  smdwCoverage: number;
  improvedSource: number;
  reliability: number;
  onPremises: number;
  microbialSafety: number;
}

interface AfricaStoryMapProps {
  countries?: Country[]; // Made optional since we're now using Excel data
}

const storySteps = [
  {
    id: 'overview',
    title: 'Sub-Saharan Africa Water Crisis',
    content: 'Across Sub-Saharan Africa, millions lack safely managed drinking water. While infrastructure has improved, water quality remains a critical challenge.',
    zoom: 4,
    center: [0, 20] as [number, number],
    showLabel: false,
    showLegend: true
  },
  {
    id: 'south-africa',
    title: 'South Africa: Upper-Middle Income Success',
    content: 'South Africa demonstrates relatively high safely managed drinking water coverage at 29.7%, reflecting better infrastructure and water quality management among countries in the region.',
    zoom: 6,
    center: [-29.5, 24.5] as [number, number],
    countryCode: 'ZAF',
    showLabel: true,
    showLegend: true
  },
  {
    id: 'central-africa',
    title: 'Central African Republic: Extreme Challenge',
    content: 'Central African Republic shows the severe SMDW coverage gap at only 6.7%, highlighting the challenges faced by low-income countries in the region.',
    zoom: 6,
    center: [6.6, 20.9] as [number, number],
    countryCode: 'CAF',
    showLabel: true,
    showLegend: false
  },
  {
    id: 'regional-overview',
    title: 'Improved Sources Coverage Success Story',
    content: 'While coverage to safely managed water lags behind, the region shows remarkable progress in coverage to improved water infrastructure. Most countries have achieved 60-85% improved water source coverage.',
    zoom: 4,
    center: [0, 20] as [number, number],
    showLabel: false,
    displayVariable: 'improved_pop',
    showLegend: true
  },
  {
    id: 'ecoli-contamination',
    title: 'Water Quality Challenge: E. coli Contamination',
    content: 'Despite the infrastructure improvements, water quality remains a major binding constraint. E. coli contamination affects millions, with significant variation across countries in the region.',
    zoom: 4,
    center: [0, 20] as [number, number],
    showLabel: false,
    displayVariable: 'ecoli_pop',
    showLegend: true
  }
];

export default function AfricaStoryMap({ countries = [] }: AfricaStoryMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [geoJsonData, setGeoJsonData] = useState<GeoJSONFeatureCollection | null>(null);
  const [smdwData, setSmdwData] = useState<SMDWCountryData[]>([]);
  const [countryLabelRef, setCountryLabelRef] = useState<L.Marker | null>(null);
  const labelTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load SMDW data from processed Excel file
  useEffect(() => {
    const loadSmdwData = async () => {
      try {
        console.log('📊 Loading SSA SMDW data...');
        const response = await fetch('/ssa-smdw-data.json');
        console.log(`📡 SSA Data Response Status: ${response.status} ${response.statusText}`);
        console.log(`📡 SSA Data Response URL: ${response.url}`);
        if (!response.ok) {
          throw new Error(`Failed to load SSA SMDW data: ${response.status} ${response.statusText} from ${response.url}`);
        }
        const data: SMDWCountryData[] = await response.json();
        setSmdwData(data);
        console.log(`✅ Loaded SMDW data for ${data.length} countries`);
      } catch (error) {
        console.error('❌ ERROR loading SSA SMDW data:', error);
        console.error('❌ This is likely why SSA choropleth colors are not showing when published!');
      }
    };

    loadSmdwData();
  }, []);

  // Get color based on SMDW population coverage (0-1 scale) using blue gradient
  // Darker blue (higher values) to orange (lower values) with 5 categories
  // Based on actual data distribution: 6.7% to 34.0% (Mauritius highest, South Africa 29.7%)
  const getSmdwColor = (smdwPop: number) => {
    // Convert 0-1 scale to percentage for color mapping
    const percentage = smdwPop * 100;
    if (percentage >= 26) return '#0288D1'; // darkest blue - highest tier (includes South Africa)
    if (percentage >= 20) return '#42A5F5'; // dark blue - high coverage
    if (percentage >= 15) return '#90CAF9'; // medium blue - medium coverage  
    if (percentage >= 10) return '#FFCC80'; // light orange - low coverage
    return '#FFB300'; // orange - lowest coverage
  };

  // Get color based on improved water source coverage (0-1 scale) using green gradient
  // Green colors (higher values) to orange-yellow (lower values) with 5 categories
  // Based on actual data distribution: 47.6% to 87.0%
  const getImprovedColor = (improvedPop: number) => {
    // Convert 0-1 scale to percentage for color mapping
    const percentage = improvedPop * 100;
    if (percentage >= 80) return '#1B5E20'; // dark green - highest coverage
    if (percentage >= 75) return '#388E3C'; // medium-dark green - high coverage
    if (percentage >= 70) return '#66BB6A'; // medium green - medium coverage  
    if (percentage >= 65) return '#FFA726'; // orange - low coverage
    return '#FF6F00'; // dark orange - lowest coverage
  };

  // Get color based on E. coli contamination (0-1 scale) using purple gradient
  // Purple (higher values = cleaner) to orange-yellow (lower values = more contaminated) with 5 categories
  // Based on actual data distribution: 16.3% to 65.7% (E. coli free)
  const getEcoliColor = (ecoliPop: number) => {
    // Convert 0-1 scale to percentage for color mapping
    const percentage = ecoliPop * 100;
    if (percentage >= 55) return '#6A1B9A'; // dark purple - least contamination (cleanest)
    if (percentage >= 45) return '#8E24AA'; // medium purple - low contamination
    if (percentage >= 35) return '#AB47BC'; // light purple - medium contamination
    if (percentage >= 25) return '#FFCC80'; // light orange - high contamination
    return '#FFB300'; // orange - most contamination (dirtiest)
  };

  // Get SMDW data for a specific country by ISO code
  const getSmdwDataForCountry = (countryCode: string): SMDWCountryData | null => {
    return smdwData.find(data => data.CountryCode === countryCode) || null;
  };

  // Load GeoJSON data for Sub-Saharan Africa boundaries
  useEffect(() => {
    const loadGeoJsonData = async () => {
      try {
        console.log('🔍 ATTEMPTING to fetch Sub-Saharan Africa GeoJSON from:', '/sub-saharan-africa.geojson');
        const response = await fetch('/sub-saharan-africa.geojson');
        console.log(`📡 SSA GeoJSON Response Status: ${response.status} ${response.statusText}`);
        console.log(`📡 SSA GeoJSON Response URL: ${response.url}`);
        if (!response.ok) {
          throw new Error(`Failed to load SSA GeoJSON: ${response.status} ${response.statusText} from ${response.url}`);
        }
        const data: GeoJSONFeatureCollection = await response.json();
        setGeoJsonData(data);
        console.log(`✅ Loaded ${data.features.length} Sub-Saharan African countries`);
      } catch (error) {
        console.error('❌ CRITICAL ERROR loading Sub-Saharan Africa GeoJSON:', error);
        console.error('❌ This is likely why SSA choropleth maps are not showing when published!');
      }
    };

    loadGeoJsonData();
  }, []);

  // Style function for country boundaries with dynamic variable coloring
  const getCountryStyle = (feature?: GeoJSONFeature) => {
    if (!feature) {
      return {
        fillColor: '#f0f0f0',
        weight: 1.5,
        opacity: 1,
        color: '#666666',
        dashArray: '',
        fillOpacity: 0.3
      };
    }

    const countryCode = feature.properties.ISO_A3;
    const countryInfo = getSmdwDataForCountry(countryCode);
    const currentStepData = storySteps[currentStep];
    const displayVariable = currentStepData?.displayVariable || 'smdw_pop';
    
    if (countryInfo) {
      let fillColor;
      if (displayVariable === 'improved_pop') {
        fillColor = getImprovedColor(countryInfo.improved_pop);
      } else if (displayVariable === 'ecoli_pop') {
        fillColor = getEcoliColor(countryInfo.ecoli_pop);
      } else {
        fillColor = getSmdwColor(countryInfo.smdw_pop);
      }
      
      return {
        fillColor: fillColor,
        weight: 0.8,
        opacity: 1,
        color: '#ffffff',
        dashArray: '',
        fillOpacity: 0.7
      };
    }

    // Countries without data
    return {
      fillColor: '#cccccc',
      weight: 1,
      opacity: 1,
      color: '#999999',
      dashArray: '3,3',
      fillOpacity: 0.3
    };
  };

  // Function to handle country boundary interactions with dynamic variable data
  const onEachCountry = (feature: GeoJSONFeature, layer: L.Layer) => {
    if (feature.properties) {
      const countryName = feature.properties.NAM_0;
      const iso3 = feature.properties.ISO_A3;
      const countryInfo = getSmdwDataForCountry(iso3);
      const currentStepData = storySteps[currentStep];
      const displayVariable = currentStepData?.displayVariable || 'smdw_pop';
      
      // Steps 2 and 3 (indices 1 and 2) should use regular Tailwind fonts
      const isStep2or3 = (currentStep === 1 || currentStep === 2);
      
      // Use serif font for country name in Steps 1, 4, and 5 (SMDW, Improved Water, E. coli) but NOT Steps 2 and 3
      const countryNameHtml = (!isStep2or3 && (displayVariable === 'smdw_pop' || displayVariable === 'improved_pop' || displayVariable === 'ecoli_pop'))
        ? `<div style="font-family: 'Merriweather', serif; font-weight: bold; font-size: 14px; margin-bottom: 4px;">${countryName}</div>`
        : `<strong>${countryName}</strong><br/>`;
      
      let tooltipContent = countryNameHtml;
      
      if (countryInfo) {
        if (displayVariable === 'improved_pop') {
          const improvedPercentage = (countryInfo.improved_pop * 100).toFixed(1);
          tooltipContent += `Improved Water Source: ${improvedPercentage}%<br/>`;
        } else if (displayVariable === 'ecoli_pop') {
          const ecoliPercentage = (countryInfo.ecoli_pop * 100).toFixed(1);
          tooltipContent += `Free from E. coli: ${ecoliPercentage}%<br/>`;
        } else {
          const smdwPercentage = (countryInfo.smdw_pop * 100).toFixed(1);
          tooltipContent += `SMDW Coverage: ${smdwPercentage}%<br/>`;
        }
        tooltipContent += `Income Group: ${countryInfo.incomegroup}`;
      } else {
        tooltipContent += `No data available`;
      }
      
      layer.bindTooltip(tooltipContent, { 
        permanent: false, 
        direction: 'center',
        className: 'custom-tooltip'
      });

      layer.on({
        mouseover: (e) => {
          const layer = e.target;
          layer.setStyle({
            weight: 1.5,
            color: '#333333',
            fillOpacity: 0.9
          });
        },
        mouseout: (e) => {
          // Use current dynamic style instead of resetStyle to preserve correct colors
          const currentStyle = getCountryStyle(feature);
          e.target.setStyle(currentStyle);
        }
      });
    }
  };

  useEffect(() => {
    if (!mapRef.current) return;

    // Clean up existing map instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      if (!mapRef.current) return;

      try {
        // Initialize map
        const map = L.map(mapRef.current, {
          zoomControl: false,
          scrollWheelZoom: false,
          doubleClickZoom: false,
          dragging: false
        });

        // Add tile layer - using Esri World Street Map with blue oceans
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Tiles © Esri — Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012',
          maxZoom: 19,
          tileSize: 512,
          zoomOffset: -1,
          detectRetina: true
        }).addTo(map);

        mapInstanceRef.current = map;

        // Add GeoJSON layer for country boundaries if available
        if (geoJsonData && smdwData.length > 0) {
          const geoJsonLayer = L.geoJSON(geoJsonData, {
            style: getCountryStyle,
            onEachFeature: onEachCountry
          });
          
          geoJsonLayer.addTo(map);
          geoJsonLayerRef.current = geoJsonLayer;
          
          // Set view based on current step (use fixed zoom instead of fitBounds)
          if (storySteps[currentStep]) {
            const step = storySteps[currentStep];
            if (step?.center && step?.zoom) {
              map.setView(step.center, step.zoom);
            }
          }
          
          console.log('Added country boundaries with SMDW data to map');
        } else if (geoJsonData) {
          // Add boundaries without SMDW styling if data not loaded yet
          const geoJsonLayer = L.geoJSON(geoJsonData, {
            style: () => ({
              fillColor: '#f0f0f0',
              weight: 1.5,
              opacity: 1,
              color: '#666666',
              dashArray: '',
              fillOpacity: 0.1
            }),
            onEachFeature: onEachCountry
          });
          
          geoJsonLayer.addTo(map);
          geoJsonLayerRef.current = geoJsonLayer;
          
          // Set view based on current step (use fixed zoom instead of fitBounds)
          if (storySteps[currentStep]) {
            const step = storySteps[currentStep];
            if (step?.center && step?.zoom) {
              map.setView(step.center, step.zoom);
            }
          }
          
          console.log('Added country boundaries (waiting for SMDW data)');
        }

        // Note: Circle markers have been removed - we now visualize data via country fill colors
      } catch (error) {
        console.warn('Map initialization error:', error);
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      
      // Clear label timeout if exists
      if (labelTimeoutRef.current) {
        clearTimeout(labelTimeoutRef.current);
        labelTimeoutRef.current = null;
      }
      
      if (mapInstanceRef.current) {
        try {
          // Clean up country label before removing map
          if (countryLabelRef) {
            mapInstanceRef.current.removeLayer(countryLabelRef);
            setCountryLabelRef(null);
          }
          mapInstanceRef.current.remove();
        } catch (error) {
          console.warn('Map cleanup error:', error);
        }
        mapInstanceRef.current = null;
      }
    };
  }, []); // Initialize map only once

  // Force refresh styles on existing layer
  const refreshLayerStyles = () => {
    if (geoJsonLayerRef.current) {
      geoJsonLayerRef.current.eachLayer((layer: any) => {
        if (layer.feature) {
          const newStyle = getCountryStyle(layer.feature);
          layer.setStyle(newStyle);
        }
      });
      console.log('Refreshed map layer styles');
    }
  };

  // Update GeoJSON layer when data changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Remove existing layer if present
    if (geoJsonLayerRef.current) {
      mapInstanceRef.current.removeLayer(geoJsonLayerRef.current);
      geoJsonLayerRef.current = null;
    }

    // Add GeoJSON layer for country boundaries if available
    if (geoJsonData && smdwData.length > 0) {
      const geoJsonLayer = L.geoJSON(geoJsonData, {
        style: getCountryStyle,
        onEachFeature: onEachCountry
      });
      
      geoJsonLayer.addTo(mapInstanceRef.current);
      geoJsonLayerRef.current = geoJsonLayer;
      
      console.log('Updated country boundaries with SMDW data');
    } else if (geoJsonData) {
      // Add boundaries without SMDW styling if data not loaded yet
      const geoJsonLayer = L.geoJSON(geoJsonData, {
        style: () => ({
          fillColor: '#f0f0f0',
          weight: 1.5,
          opacity: 1,
          color: '#666666',
          dashArray: '',
          fillOpacity: 0.3
        })
      });
      
      geoJsonLayer.addTo(mapInstanceRef.current);
      geoJsonLayerRef.current = geoJsonLayer;
      
      console.log('Updated country boundaries (waiting for SMDW data)');
    }
  }, [geoJsonData, smdwData]);

  // Refresh styles when step changes
  useEffect(() => {
    if (geoJsonLayerRef.current && geoJsonData && smdwData.length > 0) {
      refreshLayerStyles();
    }
  }, [currentStep]);

  // Update map view when current step changes
  useEffect(() => {
    if (mapInstanceRef.current && storySteps[currentStep]) {
      const step = storySteps[currentStep];
      
      // Clear any pending label timeout from previous step
      if (labelTimeoutRef.current) {
        clearTimeout(labelTimeoutRef.current);
        labelTimeoutRef.current = null;
      }
      
      // Remove previous country label if exists
      if (countryLabelRef) {
        mapInstanceRef.current.removeLayer(countryLabelRef);
        setCountryLabelRef(null);
      }
      
      // Smooth map view transition first
      if (step.zoom && step.center) {
        mapInstanceRef.current.setView(step.center, step.zoom, {
          animate: true,
          duration: 1.8, // Slightly longer for smoother feel
          easeLinearity: 0.1 // Smoother easing
        });
      }
      
      // Delay color updates to allow map movement to start first
      setTimeout(() => {
        // Update map styling and recreate tooltips when display variable changes
        if (geoJsonLayerRef.current && geoJsonData) {
          // Smooth transition: temporarily reduce opacity during color change
          geoJsonLayerRef.current.setStyle({
            fillOpacity: 0.3,
            opacity: 0.5
          });
          
          // Update colors after brief transition
          setTimeout(() => {
            // Remove and recreate the entire GeoJSON layer to ensure tooltips are updated
            if (mapInstanceRef.current && geoJsonLayerRef.current) {
              mapInstanceRef.current.removeLayer(geoJsonLayerRef.current);
              
              const geoJsonLayer = L.geoJSON(geoJsonData, {
                style: getCountryStyle,
                onEachFeature: onEachCountry
              });
              
              geoJsonLayer.addTo(mapInstanceRef.current);
              geoJsonLayerRef.current = geoJsonLayer;
            }
          }, 200);
        }
      }, 300);
      
      // Show country label if required (delay to allow map animation to complete)
      if (step.showLabel && step.countryCode && smdwData.length > 0) {
        labelTimeoutRef.current = setTimeout(() => {
          // Double-check that we're still on the same step (prevent race conditions)
          if (storySteps[currentStep]?.countryCode === step.countryCode) {
            const countryData = getSmdwDataForCountry(step.countryCode);
            if (countryData && mapInstanceRef.current) {
              // Remove any existing label before adding new one (extra safety)
              if (countryLabelRef) {
                mapInstanceRef.current.removeLayer(countryLabelRef);
                setCountryLabelRef(null);
              }
              
              const smdwPercentage = (countryData.smdw_pop * 100).toFixed(1);
              
              // Create custom label HTML
              const labelHtml = `
                <div style="
                  background: white;
                  border: 2px solid #333;
                  border-radius: 8px;
                  padding: 12px 16px;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                  font-family: 'Merriweather', serif;
                  min-width: 200px;
                  text-align: center;
                ">
                  <div style="font-weight: bold; font-size: 16px; margin-bottom: 8px; color: #333;">
                    ${countryData.country}
                  </div>
                  <div style="font-size: 14px; color: #666; margin-bottom: 4px;">
                    SMDW Coverage
                  </div>
                  <div style="font-size: 24px; font-weight: bold; color: #333;">
                    ${smdwPercentage}%
                  </div>
                  <div style="font-size: 12px; color: #666; margin-top: 4px;">
                    ${countryData.incomegroup}
                  </div>
                </div>
              `;
              
              const label = L.marker(step.center, {
                icon: L.divIcon({
                  html: labelHtml,
                  className: 'country-label',
                  iconSize: [200, 100],
                  iconAnchor: [100, 50]
                })
              });
              
              label.addTo(mapInstanceRef.current);
              setCountryLabelRef(label);
            }
          }
          labelTimeoutRef.current = null;
        }, 1600); // Delay slightly longer than animation duration
      }
    }
  }, [currentStep, smdwData]);

  // Ensure currentStep is always within bounds
  useEffect(() => {
    if (currentStep < 0) {
      setCurrentStep(0);
    } else if (currentStep >= storySteps.length) {
      setCurrentStep(storySteps.length - 1);
    }
  }, [currentStep]);

  // Navigation functions for arrow controls
  const goToNextStep = () => {
    if (currentStep < storySteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div 
      ref={containerRef}
      id="africa-story-container" 
      className="relative min-h-screen transition-all duration-300"
    >
      {/* Split Layout */}
      <div className="flex h-screen">
        {/* Map Section - 65% */}
        <div className="w-[65%] relative">
          <div 
            ref={mapRef} 
            className="w-full h-full"
            data-testid="africa-story-map"
          />
          
          {/* Dynamic Legend based on current step */}
          {storySteps[currentStep]?.showLegend && (
            <div 
              className="absolute bottom-6 left-6 w-56 z-[9999] pointer-events-auto"
              style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                zIndex: 9999,
                visibility: 'visible',
                display: 'block'
              }}
            >
              <Card className="bg-white border shadow-lg">
              <CardContent className="p-4">
                {(() => {
                  const currentStepData = storySteps[currentStep];
                  const displayVariable = currentStepData?.displayVariable || 'smdw_pop';
                  
                  if (displayVariable === 'improved_pop') {
                    return (
                      <>
                        <div className="text-sm font-semibold mb-3">Improved Water Source Coverage</div>
                        <div className="space-y-2 text-xs">
                          {[
                            { color: '#1B5E20', label: '≥80% (Highest)' },
                            { color: '#388E3C', label: '75-79% (High)' },
                            { color: '#66BB6A', label: '70-74% (Medium)' },
                            { color: '#FFA726', label: '65-69% (Low)' },
                            { color: '#FF6F00', label: '<65% (Lowest)' },
                            { color: '#cccccc', label: 'No Data', style: 'dashed' }
                          ].map(item => (
                            <div key={item.label} className="flex items-center space-x-2">
                              <div 
                                className="w-3 h-3"
                                style={{ 
                                  backgroundColor: item.color,
                                  border: item.style === 'dashed' ? '1px dashed #999' : 'none'
                                }}
                              />
                              <span>{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    );
                  } else if (displayVariable === 'ecoli_pop') {
                    return (
                      <>
                        <div className="text-sm font-semibold mb-3">Free from E. coli Contamination</div>
                        <div className="space-y-2 text-xs">
                          {[
                            { color: '#6A1B9A', label: '≥55% (Highest)' },
                            { color: '#8E24AA', label: '45-54% (High)' },
                            { color: '#AB47BC', label: '35-44% (Medium)' },
                            { color: '#FFCC80', label: '25-34% (Low)' },
                            { color: '#FFB300', label: '<25% (Lowest)' },
                            { color: '#cccccc', label: 'No Data', style: 'dashed' }
                          ].map(item => (
                            <div key={item.label} className="flex items-center space-x-2">
                              <div 
                                className="w-3 h-3"
                                style={{ 
                                  backgroundColor: item.color,
                                  border: item.style === 'dashed' ? '1px dashed #999' : 'none'
                                }}
                              />
                              <span>{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    );
                  } else {
                    return (
                      <>
                        <div className="text-sm font-semibold mb-3">SMDW Population Coverage</div>
                        <div className="space-y-2 text-xs">
                          {[
                            { color: '#0288D1', label: '≥26% (Highest)' },
                            { color: '#42A5F5', label: '20-25% (High)' },
                            { color: '#90CAF9', label: '15-19% (Medium)' },
                            { color: '#FFCC80', label: '10-14% (Low)' },
                            { color: '#FFB300', label: '<10% (Lowest)' },
                            { color: '#cccccc', label: 'No Data', style: 'dashed' }
                          ].map(item => (
                            <div key={item.label} className="flex items-center space-x-2">
                              <div 
                                className="w-3 h-3"
                                style={{ 
                                  backgroundColor: item.color,
                                  border: item.style === 'dashed' ? '1px dashed #999' : 'none'
                                }}
                              />
                              <span>{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    );
                  }
                })()}
                <div className="mt-3 pt-2 border-t border-border text-xs text-muted-foreground">
                  Data: {smdwData.length} countries
                </div>
              </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Content Section - 35% */}
        <div className="w-[35%] bg-background border-l border-border relative">
          {/* Navigation arrows */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20">
            <Button
              onClick={goToPrevStep}
              variant="outline"
              size="icon"
              disabled={currentStep === 0}
              className="bg-background/80 backdrop-blur-sm border-border"
              aria-label="Previous step"
              data-testid="button-prev-step"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20">
            <Button
              onClick={goToNextStep}
              variant="outline"
              size="icon"
              disabled={currentStep === storySteps.length - 1}
              className="bg-background/80 backdrop-blur-sm border-border"
              aria-label="Next step"
              data-testid="button-next-step"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="sticky top-0 h-screen flex items-center px-16 py-8">
            <div className="space-y-6 w-full">
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold">
                  {storySteps[currentStep]?.title || 'Loading...'}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {storySteps[currentStep]?.content || 'Loading content...'}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="flex space-x-2">
                {storySteps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === currentStep ? 'bg-primary w-8' : 'bg-muted w-4'
                    }`}
                  />
                ))}
              </div>

              {/* Step Counter */}
              <div className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {storySteps.length}
              </div>

              {/* Navigation Hint */}
              <div className="flex items-center space-x-2 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                <div className="flex items-center space-x-1">
                  <ChevronLeft className="h-3 w-3" />
                  <ChevronRight className="h-3 w-3" />
                </div>
                <span>Use arrows to navigate steps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}