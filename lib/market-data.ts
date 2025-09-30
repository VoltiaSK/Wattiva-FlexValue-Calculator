// This file is kept for compatibility but is no longer used in the new calculation logic
// The new grid rewards function uses a standardized formula with hardcoded constants

export interface CountryData {
  country: string;
  currency: string;
}

export const ALL_COUNTRY_DATA: Record<string, CountryData> = {
  slovakia: {
    country: "slovakia",
    currency: "EUR",
  },
  "europe-north-east": {
    country: "europe-north-east", 
    currency: "EUR",
  },
};

export function getCountryData(country: string): CountryData | null {
  return ALL_COUNTRY_DATA[country] || null;
}
