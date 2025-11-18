import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define Sub-Saharan African countries by ISO 3-letter codes
const SUB_SAHARAN_AFRICA_COUNTRIES = [
  'AGO', 'BEN', 'BWA', 'BFA', 'BDI', 'CMR', 'CPV', 'CAF', 'TCD', 'COM',
  'COG', 'COD', 'CIV', 'DJI', 'GNQ', 'ERI', 'SWZ', 'ETH', 'GAB', 'GMB',
  'GHA', 'GIN', 'GNB', 'KEN', 'LSO', 'LBR', 'MDG', 'MWI', 'MLI', 'MRT',
  'MUS', 'MOZ', 'NAM', 'NER', 'NGA', 'RWA', 'STP', 'SEN', 'SYC', 'SLE',
  'SOM', 'ZAF', 'SSD', 'SDN', 'TZA', 'TGO', 'UGA', 'ZMB', 'ZWE'
];

// Read the original GeoJSON file
const inputPath = path.join(__dirname, '../client/public/world-boundaries.geojson');
const outputPath = path.join(__dirname, '../client/public/sub-saharan-africa.geojson');

console.log('Reading world boundaries GeoJSON...');

fs.readFile(inputPath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  try {
    const geojson = JSON.parse(data);
    console.log(`Total countries in original file: ${geojson.features.length}`);

    // Filter for Sub-Saharan African countries
    const ssaFeatures = geojson.features.filter(feature => {
      const iso3 = feature.properties.ISO_A3;
      const countryName = feature.properties.NAM_0;
      const isSSA = SUB_SAHARAN_AFRICA_COUNTRIES.includes(iso3);
      
      if (isSSA) {
        console.log(`Including: ${countryName} (${iso3})`);
      }
      
      return isSSA;
    });

    // Create new GeoJSON with only SSA countries
    const ssaGeoJSON = {
      type: 'FeatureCollection',
      name: 'Sub-Saharan Africa Boundaries',
      crs: geojson.crs,
      features: ssaFeatures
    };

    console.log(`Sub-Saharan Africa countries found: ${ssaFeatures.length}`);

    // Write the filtered GeoJSON
    fs.writeFile(outputPath, JSON.stringify(ssaGeoJSON, null, 2), 'utf8', (err) => {
      if (err) {
        console.error('Error writing file:', err);
        return;
      }
      console.log(`Successfully created Sub-Saharan Africa GeoJSON with ${ssaFeatures.length} countries`);
      console.log(`Output saved to: ${outputPath}`);
    });

  } catch (parseErr) {
    console.error('Error parsing JSON:', parseErr);
  }
});