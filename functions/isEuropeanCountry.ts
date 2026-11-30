import { EUROPEAN_COUNTRY_CODES } from "../../constants/globalConstants";


export const isEuropeanCountry = (countryCode?: string | null): boolean => {
  if (!countryCode) return false;
  return EUROPEAN_COUNTRY_CODES.has(countryCode.trim().toUpperCase());
};
