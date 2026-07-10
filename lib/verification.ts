import { CountryCode, getCountry } from "./config/countries";

export type ProviderType = "doctor" | "nurse" | "pharmacy";

export interface LicenseCheckResult {
  ok: boolean;
  body: string;
  message: string;
}

/**
 * License verification seam. In production this calls the national registry
 * API for the country + provider type (MDCN/NMCN/PCN for Nigeria, KMPDC/NCK/PPB
 * for Kenya, etc.). In demo mode it validates the format and simulates a
 * registry lookup so the whole verification flow is exercisable end-to-end.
 *
 * To go live in a market: replace the body of `lookupRegistry` with a real
 * API call for that country's licensing authority.
 */
export function checkLicense(
  country: CountryCode,
  type: ProviderType,
  licenseNumber: string
): LicenseCheckResult {
  const body = getCountry(country).licensing[type];
  const trimmed = licenseNumber.trim();

  if (trimmed.length < 4)
    return {
      ok: false,
      body,
      message: `License number looks too short for ${body}. Enter the full registration number.`,
    };

  const result = lookupRegistry(country, type, trimmed);
  return {
    ok: result,
    body,
    message: result
      ? `Verified against ${body} registry.`
      : `No active record found in the ${body} registry. Manual review required.`,
  };
}

/** DEMO stand-in for a national registry API call. */
function lookupRegistry(
  _country: CountryCode,
  _type: ProviderType,
  licenseNumber: string
): boolean {
  // Demo rule: any alphanumeric license with at least one digit "verifies".
  return /[a-zA-Z]/.test(licenseNumber) && /\d/.test(licenseNumber);
}
