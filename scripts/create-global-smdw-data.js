import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Input and output paths
const csvPath = path.join(__dirname, '../client/public/smdw_country_profile.csv');
const geoJsonPath = path.join(__dirname, '../client/public/world-boundaries.geojson');
const outputPath = path.join(__dirname, '../client/public/global-smdw-data.geojson');

console.log('🔄 Processing global SMDW data...');

// Read and parse CSV data
function parseCSV(csvText) {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',');
  const countries = new Map();
  
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim()) {
      const values = lines[i].split(',');
      const countryData = {
        country: values[0] || '',
        CountryISO3Code: values[1] || '',
        incomegroup: values[2] || '',
        smdw_pop: parseFloat((values[10] || '0').replace('%', '')),
        improved_pop: parseFloat((values[6] || '0').replace('%', '')),
        ecoli_pop: parseFloat((values[9] || '0').replace('%', ''))
      };
      
      if (countryData.CountryISO3Code) {
        countries.set(countryData.CountryISO3Code, countryData);
      }
    }
  }
  
  return countries;
}

// Process the data
async function processData() {
  try {
    // Read CSV file
    console.log('📊 Reading CSV data...');
    const csvData = fs.readFileSync(csvPath, 'utf8');
    const countryDataMap = parseCSV(csvData);
    console.log(`✅ Loaded data for ${countryDataMap.size} countries from CSV`);
    
    // Read GeoJSON file
    console.log('🗺️  Reading world boundaries GeoJSON...');
    const geoJsonData = fs.readFileSync(geoJsonPath, 'utf8');
    const geojson = JSON.parse(geoJsonData);
    console.log(`✅ Loaded ${geojson.features.length} countries from GeoJSON`);
    
    // Filter and join data
    console.log('🔗 Filtering and joining data...');
    const enrichedFeatures = [];
    let matchedCount = 0;
    
    geojson.features.forEach(feature => {
      // Try different possible ISO3 property names
      const iso3 = feature.properties.ISO_A3 || 
                  feature.properties.ISO3 || 
                  feature.properties.iso3 || 
                  feature.properties.ADM0_A3 || 
                  feature.properties.ISO3_CODE;
      
      const countryData = countryDataMap.get(iso3);
      
      if (countryData && iso3) {
        // Enrich the feature properties with CSV data
        const enrichedFeature = {
          ...feature,
          properties: {
            ...feature.properties,
            ...countryData
          }
        };
        enrichedFeatures.push(enrichedFeature);
        matchedCount++;
        console.log(`✓ Matched: ${countryData.country} (${iso3})`);
      }
    });
    
    // Create the new GeoJSON with enriched data
    const enrichedGeoJSON = {
      type: 'FeatureCollection',
      name: 'Global SMDW Data with Boundaries',
      crs: geojson.crs,
      features: enrichedFeatures
    };
    
    console.log(`✅ Successfully matched ${matchedCount} countries with SMDW data`);
    console.log(`📉 Reduced from ${geojson.features.length} to ${enrichedFeatures.length} countries`);
    
    // Write the output file
    console.log('💾 Writing pre-processed data file...');
    fs.writeFileSync(outputPath, JSON.stringify(enrichedGeoJSON, null, 2), 'utf8');
    
    console.log(`🎉 Successfully created global SMDW data file with ${enrichedFeatures.length} countries`);
    console.log(`📁 Output saved to: ${outputPath}`);
    console.log(`📊 File contains both geographic boundaries and SMDW data for instant loading`);
    
  } catch (error) {
    console.error('❌ Error processing data:', error);
    process.exit(1);
  }
}

processData();