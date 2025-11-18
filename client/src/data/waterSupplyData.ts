import type { WaterSupplyData } from '@shared/schema';

// Helper function to convert percentage string to number
function parsePercentage(value: string): number {
  return parseFloat(value.replace('%', ''));
}

// Raw data from the JSON file, processed and cleaned
export const rawWaterSupplyData: WaterSupplyData[] = [
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kinshasa",
    GID_1: "COD.10_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("80.6%"),
    accessOnPremise: parsePercentage("40.1%"),
    availableWhenNeeded: parsePercentage("82.3%"),
    contamination: parsePercentage("40.1%"),
    safelyManagedDrinkingWater: parsePercentage("14.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kongo-Central",
    GID_1: "COD.11_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("68.3%"),
    accessOnPremise: parsePercentage("27.0%"),
    availableWhenNeeded: parsePercentage("84.5%"),
    contamination: parsePercentage("28.3%"),
    safelyManagedDrinkingWater: parsePercentage("7.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kwango",
    GID_1: "COD.12_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.9%"),
    accessOnPremise: parsePercentage("31.3%"),
    availableWhenNeeded: parsePercentage("79.2%"),
    contamination: parsePercentage("27.1%"),
    safelyManagedDrinkingWater: parsePercentage("8.8%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kwilu",
    GID_1: "COD.13_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("64.5%"),
    accessOnPremise: parsePercentage("35.9%"),
    availableWhenNeeded: parsePercentage("83.1%"),
    contamination: parsePercentage("28.0%"),
    safelyManagedDrinkingWater: parsePercentage("11.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Lomami",
    GID_1: "COD.14_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.2%"),
    accessOnPremise: parsePercentage("24.3%"),
    availableWhenNeeded: parsePercentage("79.0%"),
    contamination: parsePercentage("27.8%"),
    safelyManagedDrinkingWater: parsePercentage("7.1%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Lualaba",
    GID_1: "COD.15_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("59.8%"),
    accessOnPremise: parsePercentage("26.2%"),
    availableWhenNeeded: parsePercentage("73.9%"),
    contamination: parsePercentage("28.6%"),
    safelyManagedDrinkingWater: parsePercentage("8.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Mai-Ndombe",
    GID_1: "COD.16_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("70.1%"),
    accessOnPremise: parsePercentage("66.6%"),
    availableWhenNeeded: parsePercentage("82.8%"),
    contamination: parsePercentage("31.0%"),
    safelyManagedDrinkingWater: parsePercentage("19.3%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Maniema",
    GID_1: "COD.17_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("67.9%"),
    accessOnPremise: parsePercentage("63.7%"),
    availableWhenNeeded: parsePercentage("78.9%"),
    contamination: parsePercentage("25.2%"),
    safelyManagedDrinkingWater: parsePercentage("13.9%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Mongala",
    GID_1: "COD.18_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("85.7%"),
    accessOnPremise: parsePercentage("74.6%"),
    availableWhenNeeded: parsePercentage("80.8%"),
    contamination: parsePercentage("31.9%"),
    safelyManagedDrinkingWater: parsePercentage("26.1%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Nord-Kivu",
    GID_1: "COD.19_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("70.1%"),
    accessOnPremise: parsePercentage("48.1%"),
    availableWhenNeeded: parsePercentage("82.7%"),
    contamination: parsePercentage("30.0%"),
    safelyManagedDrinkingWater: parsePercentage("21.0%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Bas-Uele",
    GID_1: "COD.1_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("65.3%"),
    accessOnPremise: parsePercentage("43.0%"),
    availableWhenNeeded: parsePercentage("77.6%"),
    contamination: parsePercentage("27.4%"),
    safelyManagedDrinkingWater: parsePercentage("11.9%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Nord-Ubangi",
    GID_1: "COD.20_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.2%"),
    accessOnPremise: parsePercentage("27.5%"),
    availableWhenNeeded: parsePercentage("78.7%"),
    contamination: parsePercentage("25.6%"),
    safelyManagedDrinkingWater: parsePercentage("9.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Sankuru",
    GID_1: "COD.21_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("73.1%"),
    accessOnPremise: parsePercentage("62.9%"),
    availableWhenNeeded: parsePercentage("78.8%"),
    contamination: parsePercentage("30.8%"),
    safelyManagedDrinkingWater: parsePercentage("16.2%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Sud-Kivu",
    GID_1: "COD.22_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("70.1%"),
    accessOnPremise: parsePercentage("78.9%"),
    availableWhenNeeded: parsePercentage("85.7%"),
    contamination: parsePercentage("20.2%"),
    safelyManagedDrinkingWater: parsePercentage("13.0%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Sud-Ubangi",
    GID_1: "COD.23_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("66.9%"),
    accessOnPremise: parsePercentage("64.6%"),
    availableWhenNeeded: parsePercentage("82.5%"),
    contamination: parsePercentage("23.8%"),
    safelyManagedDrinkingWater: parsePercentage("14.0%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Tanganyika",
    GID_1: "COD.24_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.6%"),
    accessOnPremise: parsePercentage("30.3%"),
    availableWhenNeeded: parsePercentage("75.6%"),
    contamination: parsePercentage("25.4%"),
    safelyManagedDrinkingWater: parsePercentage("5.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Tshopo",
    GID_1: "COD.25_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("85.2%"),
    accessOnPremise: parsePercentage("73.6%"),
    availableWhenNeeded: parsePercentage("78.3%"),
    contamination: parsePercentage("30.6%"),
    safelyManagedDrinkingWater: parsePercentage("25.5%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Tshuapa",
    GID_1: "COD.26_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("86.5%"),
    accessOnPremise: parsePercentage("73.3%"),
    availableWhenNeeded: parsePercentage("80.2%"),
    contamination: parsePercentage("31.4%"),
    safelyManagedDrinkingWater: parsePercentage("24.7%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Equateur",
    GID_1: "COD.2_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("86.9%"),
    accessOnPremise: parsePercentage("75.6%"),
    availableWhenNeeded: parsePercentage("84.3%"),
    contamination: parsePercentage("33.0%"),
    safelyManagedDrinkingWater: parsePercentage("29.7%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Haut-Katanga",
    GID_1: "COD.3_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.9%"),
    accessOnPremise: parsePercentage("25.6%"),
    availableWhenNeeded: parsePercentage("74.6%"),
    contamination: parsePercentage("27.8%"),
    safelyManagedDrinkingWater: parsePercentage("6.9%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Haut-Lomami",
    GID_1: "COD.4_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("62.7%"),
    accessOnPremise: parsePercentage("27.5%"),
    availableWhenNeeded: parsePercentage("75.4%"),
    contamination: parsePercentage("26.5%"),
    safelyManagedDrinkingWater: parsePercentage("6.7%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Haut-Uele",
    GID_1: "COD.5_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("64.1%"),
    accessOnPremise: parsePercentage("57.3%"),
    availableWhenNeeded: parsePercentage("76.5%"),
    contamination: parsePercentage("26.9%"),
    safelyManagedDrinkingWater: parsePercentage("12.1%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Ituri",
    GID_1: "COD.6_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("70.5%"),
    accessOnPremise: parsePercentage("73.5%"),
    availableWhenNeeded: parsePercentage("79.6%"),
    contamination: parsePercentage("27.0%"),
    safelyManagedDrinkingWater: parsePercentage("18.7%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kasai-Central",
    GID_1: "COD.7_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("67.9%"),
    accessOnPremise: parsePercentage("30.6%"),
    availableWhenNeeded: parsePercentage("81.7%"),
    contamination: parsePercentage("26.6%"),
    safelyManagedDrinkingWater: parsePercentage("10.2%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kasai-Oriental",
    GID_1: "COD.8_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("81.3%"),
    accessOnPremise: parsePercentage("39.9%"),
    availableWhenNeeded: parsePercentage("83.4%"),
    contamination: parsePercentage("35.4%"),
    safelyManagedDrinkingWater: parsePercentage("14.3%")
  },
  {
    country: "Democratic Republic of the Congo",
    GID_0: "COD",
    region: "Kasai",
    GID_1: "COD.9_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("68.1%"),
    accessOnPremise: parsePercentage("48.2%"),
    availableWhenNeeded: parsePercentage("79.2%"),
    contamination: parsePercentage("26.9%"),
    safelyManagedDrinkingWater: parsePercentage("13.4%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Southern Nations, Nationalities and Peoples",
    GID_1: "ETH.10_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("66.6%"),
    accessOnPremise: parsePercentage("64.2%"),
    availableWhenNeeded: parsePercentage("87.4%"),
    contamination: parsePercentage("31.1%"),
    safelyManagedDrinkingWater: parsePercentage("13.8%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Tigray",
    GID_1: "ETH.11_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("65.9%"),
    accessOnPremise: parsePercentage("59.4%"),
    availableWhenNeeded: parsePercentage("88.2%"),
    contamination: parsePercentage("29.8%"),
    safelyManagedDrinkingWater: parsePercentage("12.4%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Addis Abeba",
    GID_1: "ETH.1_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("92.3%"),
    accessOnPremise: parsePercentage("67.1%"),
    availableWhenNeeded: parsePercentage("83.5%"),
    contamination: parsePercentage("61.0%"),
    safelyManagedDrinkingWater: parsePercentage("35.1%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Afar",
    GID_1: "ETH.2_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("72.1%"),
    accessOnPremise: parsePercentage("42.1%"),
    availableWhenNeeded: parsePercentage("83.5%"),
    contamination: parsePercentage("30.8%"),
    safelyManagedDrinkingWater: parsePercentage("24.1%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Amhara",
    GID_1: "ETH.3_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("68.3%"),
    accessOnPremise: parsePercentage("61.7%"),
    availableWhenNeeded: parsePercentage("89.0%"),
    contamination: parsePercentage("29.3%"),
    safelyManagedDrinkingWater: parsePercentage("13.1%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Benshangul-Gumaz",
    GID_1: "ETH.4_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("59.5%"),
    accessOnPremise: parsePercentage("56.0%"),
    availableWhenNeeded: parsePercentage("83.5%"),
    contamination: parsePercentage("19.2%"),
    safelyManagedDrinkingWater: parsePercentage("6.1%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Dire Dawa",
    GID_1: "ETH.5_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("86.6%"),
    accessOnPremise: parsePercentage("59.2%"),
    availableWhenNeeded: parsePercentage("82.4%"),
    contamination: parsePercentage("53.1%"),
    safelyManagedDrinkingWater: parsePercentage("33.2%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Gambela Peoples",
    GID_1: "ETH.6_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("61.8%"),
    accessOnPremise: parsePercentage("54.5%"),
    availableWhenNeeded: parsePercentage("75.2%"),
    contamination: parsePercentage("20.1%"),
    safelyManagedDrinkingWater: parsePercentage("4.7%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Harari People",
    GID_1: "ETH.7_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("85.4%"),
    accessOnPremise: parsePercentage("63.2%"),
    availableWhenNeeded: parsePercentage("84.9%"),
    contamination: parsePercentage("50.3%"),
    safelyManagedDrinkingWater: parsePercentage("28.9%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Oromia",
    GID_1: "ETH.8_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("69.2%"),
    accessOnPremise: parsePercentage("61.4%"),
    availableWhenNeeded: parsePercentage("84.6%"),
    contamination: parsePercentage("29.6%"),
    safelyManagedDrinkingWater: parsePercentage("12.4%")
  },
  {
    country: "Ethiopia",
    GID_0: "ETH",
    region: "Somali",
    GID_1: "ETH.9_1",
    incomeGroup: "Low income",
    improvedSource: parsePercentage("71.9%"),
    accessOnPremise: parsePercentage("46.2%"),
    availableWhenNeeded: parsePercentage("73.7%"),
    contamination: parsePercentage("40.5%"),
    safelyManagedDrinkingWater: parsePercentage("18.6%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Thaba-Tseka",
    GID_1: "LSO.10_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("80.2%"),
    accessOnPremise: parsePercentage("8.3%"),
    availableWhenNeeded: parsePercentage("85.6%"),
    contamination: parsePercentage("65.8%"),
    safelyManagedDrinkingWater: parsePercentage("8.2%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Berea",
    GID_1: "LSO.1_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("88.9%"),
    accessOnPremise: parsePercentage("38.5%"),
    availableWhenNeeded: parsePercentage("86.2%"),
    contamination: parsePercentage("63.1%"),
    safelyManagedDrinkingWater: parsePercentage("33.2%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Butha-Buthe",
    GID_1: "LSO.2_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("78.6%"),
    accessOnPremise: parsePercentage("17.4%"),
    availableWhenNeeded: parsePercentage("87.5%"),
    contamination: parsePercentage("66.7%"),
    safelyManagedDrinkingWater: parsePercentage("11.9%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Leribe",
    GID_1: "LSO.3_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("87.6%"),
    accessOnPremise: parsePercentage("35.1%"),
    availableWhenNeeded: parsePercentage("83.2%"),
    contamination: parsePercentage("64.5%"),
    safelyManagedDrinkingWater: parsePercentage("24.1%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Mafeteng",
    GID_1: "LSO.4_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("80.5%"),
    accessOnPremise: parsePercentage("26.0%"),
    availableWhenNeeded: parsePercentage("84.5%"),
    contamination: parsePercentage("70.1%"),
    safelyManagedDrinkingWater: parsePercentage("19.7%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Maseru",
    GID_1: "LSO.5_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("94.2%"),
    accessOnPremise: parsePercentage("54.8%"),
    availableWhenNeeded: parsePercentage("82.6%"),
    contamination: parsePercentage("68.9%"),
    safelyManagedDrinkingWater: parsePercentage("37.8%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Mohale's Hoek",
    GID_1: "LSO.6_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("85.9%"),
    accessOnPremise: parsePercentage("21.3%"),
    availableWhenNeeded: parsePercentage("80.9%"),
    contamination: parsePercentage("61.0%"),
    safelyManagedDrinkingWater: parsePercentage("17.6%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Mokhotlong",
    GID_1: "LSO.7_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("83.2%"),
    accessOnPremise: parsePercentage("17.2%"),
    availableWhenNeeded: parsePercentage("88.8%"),
    contamination: parsePercentage("64.3%"),
    safelyManagedDrinkingWater: parsePercentage("12.7%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Qacha's Nek",
    GID_1: "LSO.8_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("77.2%"),
    accessOnPremise: parsePercentage("26.8%"),
    availableWhenNeeded: parsePercentage("82.3%"),
    contamination: parsePercentage("69.7%"),
    safelyManagedDrinkingWater: parsePercentage("19.3%")
  },
  {
    country: "Lesotho",
    GID_0: "LSO",
    region: "Quthing",
    GID_1: "LSO.9_1",
    incomeGroup: "Lower middle income",
    improvedSource: parsePercentage("86.9%"),
    accessOnPremise: parsePercentage("17.4%"),
    availableWhenNeeded: parsePercentage("82.8%"),
    contamination: parsePercentage("60.4%"),
    safelyManagedDrinkingWater: parsePercentage("14.8%")
  }
];

// Available countries for selection
export const availableCountries = Array.from(new Set(rawWaterSupplyData.map(d => d.country))).sort();

// Helper function to get data for a specific country
export function getCountryData(country: string): WaterSupplyData[] {
  return rawWaterSupplyData.filter(d => d.country === country);
}

// Component indicators with proper labels
export const componentIndicators = [
  { key: 'improvedSource', label: 'Improved Source', color: '#2563eb' },
  { key: 'accessOnPremise', label: 'Access on Premise', color: '#10b981' },
  { key: 'availableWhenNeeded', label: 'Available when Needed', color: '#f59e0b' },
  { key: 'contamination', label: 'No Contamination', color: '#ef4444' },
  { key: 'safelyManagedDrinkingWater', label: 'Safely Managed Drinking Water', color: '#8b5cf6' }
] as const;