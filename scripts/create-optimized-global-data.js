import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Input and output paths
const csvPath = path.join(__dirname, '../client/public/smdw_country_profile.csv');
const geoJsonPath = path.join(__dirname, '../client/public/world-boundaries.geojson');
const outputGeoJsonPath = path.join(__dirname, '../client/public/global-countries-with-smdw.geojson');
const outputDataPath = path.join(__dirname, '../client/public/global-smdw-data.json');

console.log('🔄 Creating optimized global SMDW data files...');

// Read and parse CSV data
function parseCSV(csvText) {
  const lines = csvText.split('\n');
  const data = [];
  const countryISO3Set = new Set();
  
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim()) {
      const values = lines[i].split(',');
      const countryData = {
        country: values[0] || '',
        CountryCode: values[1] || '', // Using CountryCode to match SSA format
        incomegroup: values[2] || '',
        smdw_pop: parseFloat((values[10] || '0').replace('%', '')) / 100, // Convert to 0-1 scale like SSA
        improved_pop: parseFloat((values[6] || '0').replace('%', '')) / 100,
        ecoli_pop: parseFloat((values[9] || '0').replace('%', '')) / 100
      };
      
      if (countryData.CountryCode) {
        data.push(countryData);
        countryISO3Set.add(countryData.CountryCode);
      }
    }
  }
  
  return { data, countryISO3Set };
}

// Process the data
async function processData() {
  try {
    // Read CSV file
    console.log('📊 Reading CSV data...');
    const csvData = fs.readFileSync(csvPath, 'utf8');
    const { data: smdwData, countryISO3Set } = parseCSV(csvData);
    console.log(`✅ Parsed data for ${smdwData.length} countries from CSV`);
    
    // Read GeoJSON file
    console.log('🗺️  Reading world boundaries GeoJSON...');
    const geoJsonData = fs.readFileSync(geoJsonPath, 'utf8');
    const geojson = JSON.parse(geoJsonData);
    console.log(`✅ Loaded ${geojson.features.length} countries from GeoJSON`);
    
    // Filter GeoJSON to only include countries with SMDW data (keep boundaries lightweight)
    console.log('🔗 Filtering GeoJSON to countries with SMDW data...');
    const filteredFeatures = [];
    let matchedCount = 0;
    
    geojson.features.forEach(feature => {
      // Try different possible ISO3 property names
      const iso3 = feature.properties.ISO_A3 || 
                  feature.properties.ISO3 || 
                  feature.properties.iso3 || 
                  feature.properties.ADM0_A3 || 
                  feature.properties.ISO3_CODE;
      
      if (countryISO3Set.has(iso3)) {
        filteredFeatures.push(feature);
        matchedCount++;
        console.log(`✓ Including boundaries for: ${feature.properties.NAM_0 || iso3}`);
      }
    });
    
    // Create optimized GeoJSON (boundaries only, no embedded data)
    const optimizedGeoJSON = {
      type: 'FeatureCollection',
      name: 'Global Countries with SMDW Data - Boundaries Only',
      crs: geojson.crs,
      features: filteredFeatures
    };
    
    console.log(`✅ Filtered to ${matchedCount} countries with SMDW data`);
    console.log(`📉 Reduced from ${geojson.features.length} to ${filteredFeatures.length} countries`);
    
    // Write the optimized GeoJSON file (boundaries only)
    console.log('💾 Writing optimized GeoJSON file...');
    fs.writeFileSync(outputGeoJsonPath, JSON.stringify(optimizedGeoJSON, null, 2), 'utf8');
    
    // Write the separate SMDW data file (following SSA format)
    console.log('💾 Writing separate SMDW data file...');
    fs.writeFileSync(outputDataPath, JSON.stringify(smdwData, null, 2), 'utf8');
    
    // Calculate file sizes
    const geoJsonStats = fs.statSync(outputGeoJsonPath);
    const dataStats = fs.statSync(outputDataPath);
    const geoJsonSizeMB = (geoJsonStats.size / (1024 * 1024)).toFixed(2);
    const dataSizeKB = (dataStats.size / 1024).toFixed(2);
    
    console.log(`🎉 Successfully created optimized global SMDW files:`);
    console.log(`📁 GeoJSON (boundaries): ${outputGeoJsonPath} (${geoJsonSizeMB}MB)`);
    console.log(`📁 Data (SMDW): ${outputDataPath} (${dataSizeKB}KB)`);
    console.log(`📊 Total size: ${(parseFloat(geoJsonSizeMB) + parseFloat(dataSizeKB)/1024).toFixed(2)}MB`);
    console.log(`🚀 This should load much faster than the previous ${(216).toFixed(0)}MB single file!`);
    
  } catch (error) {
    console.error('❌ Error processing data:', error);
    process.exit(1);
  }
}

processData();