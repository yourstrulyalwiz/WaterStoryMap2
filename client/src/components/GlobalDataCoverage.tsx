import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface CountryData {
  country: string;
  CountryCode: string; // Changed to match the JSON structure
  CountryISO3Code?: string; // Keep for backward compatibility
  incomegroup: string;
  smdw_pop: number;
  improved_pop: number;
  ecoli_pop: number;
}

interface GeoJsonFeature {
  type: string;
  properties: {
    ISO_A3: string;
    NAM_0: string;
    country: string;
    CountryISO3Code: string;
    incomegroup: string;
    smdw_pop: number;
    improved_pop: number;
    ecoli_pop: number;
    [key: string]: any;
  };
  geometry: any;
}

export default function GlobalDataCoverage() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [geoJsonData, setGeoJsonData] = useState<any>(null);
  const [smdwData, setSmdwData] = useState<CountryData[]>([]);
  const [isLoadingGeoJson, setIsLoadingGeoJson] = useState(true);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);

  // Load ultra-optimized global GeoJSON (boundaries only)
  useEffect(() => {
    console.log('🗺️ Loading ultra-optimized global country boundaries...');
    fetch('/global-smdw-optimized.geojson')
      .then(response => {
        console.log(`📡 GeoJSON Response Status: ${response.status} ${response.statusText}`);
        console.log(`📡 GeoJSON Response URL: ${response.url}`);
        if (!response.ok) {
          throw new Error(`Failed to load GeoJSON: ${response.status} ${response.statusText} from ${response.url}`);
        }
        return response.json();
      })
      .then(data => {
        setGeoJsonData(data);
        setIsLoadingGeoJson(false);
        console.log(`✅ Loaded ultra-optimized boundaries for ${data.features?.length || 0} countries`);
      })
      .catch(error => {
        console.error('❌ ERROR loading global boundaries:', error);
        console.error('❌ This is likely why choropleth maps are not showing when published!');
        setIsLoadingGeoJson(false);
      });
  }, []);

  // Load ultra-optimized global SMDW data (separate JSON file)
  useEffect(() => {
    console.log('📊 Loading ultra-optimized global SMDW data...');
    fetch('/global-smdw-optimized.json')
      .then(response => {
        console.log(`📡 SMDW Data Response Status: ${response.status} ${response.statusText}`);
        console.log(`📡 SMDW Data Response URL: ${response.url}`);
        if (!response.ok) {
          throw new Error(`Failed to load SMDW data: ${response.status} ${response.statusText} from ${response.url}`);
        }
        return response.json();
      })
      .then(data => {
        setSmdwData(data);
        setIsLoadingData(false);
        console.log(`✅ Loaded ultra-optimized SMDW data for ${data.length} countries`);
      })
      .catch(error => {
        console.error('❌ ERROR loading global SMDW data:', error);
        console.error('❌ This is likely why choropleth colors are not showing when published!');
        setIsLoadingData(false);
      });
  }, []);

  // Get SMDW data for a country by ISO3 code from the separate data array
  const getSmdwDataForCountry = (iso3: string): CountryData | null => {
    if (!iso3 || smdwData.length === 0) return null;
    return smdwData.find(country => country.CountryCode === iso3) || null;
  };

  // Color scale for SMDW population percentage (quintile-based distribution)
  const getSmdwColor = (smdwPop: number): string => {
    if (smdwPop > 45.1) return '#0288D1'; // Q5 - Highest (45.2-64.7%)
    if (smdwPop > 31.8) return '#42A5F5'; // Q4 - High (31.9-45.1%)
    if (smdwPop > 24.5) return '#90CAF9'; // Q3 - Medium (24.6-31.8%)
    if (smdwPop > 18.1) return '#FFCC80'; // Q2 - Low (18.2-24.5%)
    return '#FFB300'; // Q1 - Lowest (6.7-18.1%)
  };

  // Get country style based on SMDW data from separate data file
  const getCountryStyle = (feature?: any) => {
    if (!feature?.properties) {
      return {
        fillColor: '#cccccc',
        weight: 1,
        opacity: 1,
        color: '#999999',
        dashArray: '3,3',
        fillOpacity: 0.3
      };
    }
    
    const iso3 = feature.properties.ISO_A3 || feature.properties.ISO3 || feature.properties.iso3;
    const countryData = getSmdwDataForCountry(iso3);
    const smdwPop = (countryData?.smdw_pop || 0) * 100; // Convert from 0-1 scale to percentage
    
    if (!countryData) {
      return {
        fillColor: '#cccccc',
        weight: 1,
        opacity: 1,
        color: '#999999',
        dashArray: '3,3',
        fillOpacity: 0.3
      };
    }
    
    return {
      fillColor: getSmdwColor(smdwPop),
      weight: 0.8,
      opacity: 1,
      color: '#ffffff',
      dashArray: '',
      fillOpacity: 0.7
    };
  };

  // Handle country click (data comes from separate data file)
  const onEachCountry = (feature: any, layer: L.Layer) => {
    if (!feature?.properties) return;
    
    const iso3 = feature.properties.ISO_A3 || feature.properties.ISO3 || feature.properties.iso3;
    const countryData = getSmdwDataForCountry(iso3);
    
    layer.on('click', () => {
      if (countryData) {
        setSelectedCountry({
          ...countryData,
          CountryISO3Code: countryData.CountryCode,
          smdw_pop: countryData.smdw_pop * 100,
          improved_pop: countryData.improved_pop * 100,
          ecoli_pop: countryData.ecoli_pop * 100
        });
      }
    });

    const countryName = feature.properties.NAM_0 || countryData?.country || 'Unknown';
    
    if (countryData) {
      layer.bindTooltip(`
        <div style="font-family: 'Merriweather', serif; font-weight: bold; font-size: 14px; margin-bottom: 4px;">${countryName}</div>
        SMDW Coverage: ${(countryData.smdw_pop * 100).toFixed(1)}%<br/>
        Income Group: ${countryData.incomegroup}
      `);
    }
  };

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [20, 0],
      zoom: 2,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    // Add tile layer - using Esri World Street Map with blue oceans and seam mitigation
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles © Esri — Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012',
      maxZoom: 10,
      minZoom: 2,
      tileSize: 512,
      zoomOffset: -1,
      detectRetina: true
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Add GeoJSON layer when both boundary and data files are loaded
  useEffect(() => {
    if (!mapRef.current || !geoJsonData || smdwData.length === 0) return;

    // Remove existing layer
    if (geoJsonLayerRef.current) {
      mapRef.current.removeLayer(geoJsonLayerRef.current);
    }

    // Add new GeoJSON layer
    const geoJsonLayer = L.geoJSON(geoJsonData, {
      style: getCountryStyle,
      onEachFeature: onEachCountry
    });

    geoJsonLayer.addTo(mapRef.current);
    geoJsonLayerRef.current = geoJsonLayer;

    console.log('✅ Added global choropleth map with optimized SMDW data');
    console.log(`📊 Displaying ${geoJsonData.features?.length || 0} countries with SMDW data`);
  }, [geoJsonData, smdwData]);

  const totalCountries = geoJsonData?.features?.length || 0;

  return (
    <section className="py-24 bg-background" id="global-data-coverage">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Global Safely Managed Drinking Water Coverage
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            Visualizing safely managed drinking water (SMDW) coverage percentages across 135 LMIC countries. 
          </p>
          {(isLoadingGeoJson || isLoadingData) && (
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center gap-3">
                <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
                <span className="text-muted-foreground">
                  {isLoadingGeoJson && isLoadingData ? 'Loading global map data...' :
                   isLoadingGeoJson ? 'Loading country boundaries...' : 'Loading SMDW data...'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Map with reduced width */}
        <div className="grid grid-cols-12 gap-4 mb-8">
          <div className="col-span-10 col-start-2">
            <Card className="h-[600px]">
              <CardContent className="p-0 h-full">
                <div ref={mapContainerRef} className="w-full h-full rounded-lg" />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center mb-8">
          <Card className="bg-background/95 backdrop-blur-sm border-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-center">SMDW Population Coverage (%)</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{backgroundColor: '#0288D1'}}></div>
                  <span className="text-sm">45.2-64.7% (Highest)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{backgroundColor: '#42A5F5'}}></div>
                  <span className="text-sm">31.9-45.1% (High)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{backgroundColor: '#90CAF9'}}></div>
                  <span className="text-sm">24.6-31.8% (Medium)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{backgroundColor: '#FFCC80'}}></div>
                  <span className="text-sm">18.2-24.5% (Low)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{backgroundColor: '#FFB300'}}></div>
                  <span className="text-sm">6.7-18.1% (Lowest)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm border-2 border-dashed" style={{backgroundColor: '#cccccc', borderColor: '#999999'}}></div>
                  <span className="text-sm">No Data</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Country Details */}
        {selectedCountry && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">{selectedCountry.country} - Water Coverage Indicators</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium mb-2">SMDW Coverage</h4>
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedCountry.smdw_pop.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Safely Managed Drinking Water</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Improved Water Source</h4>
                  <div className="text-2xl font-bold text-green-600">
                    {selectedCountry.improved_pop.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Access to improved water sources</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">E. coli Safe</h4>
                  <div className="text-2xl font-bold text-purple-600">
                    {selectedCountry.ecoli_pop.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Water free from E. coli contamination</p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-background rounded-lg">
                <div className="text-sm text-muted-foreground">
                  <strong>Country Code:</strong> {selectedCountry.CountryISO3Code}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}