export interface OfferConfig {
  url: string;
  buttonLabel: string;
  openInNewTab: boolean;
}

export const STORAGE_KEY = 'coach_sweepstake_offer_config_v2';

export const DEFAULT_OFFER_CONFIG: OfferConfig = {
  url: 'https://giftclick.org/?offer_id=3634&aff_id=144361',
  buttonLabel: 'Continue to £750 Offer',
  openInNewTab: true,
};

/**
 * Validates that a user-supplied URL uses http: or https: to prevent unsafe schemes.
 */
export function isValidOfferUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Normalizes a URL string by trimming whitespace and returning null if invalid.
 */
export function sanitizeOfferUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (isValidOfferUrl(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Reads saved config from localStorage, allowing ?offer= query param override.
 */
export function loadOfferConfig(): OfferConfig {
  let config: OfferConfig = { ...DEFAULT_OFFER_CONFIG };

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<OfferConfig>;
      config = {
        url: typeof parsed.url === 'string' && isValidOfferUrl(parsed.url) ? parsed.url : '',
        buttonLabel:
          typeof parsed.buttonLabel === 'string' && parsed.buttonLabel.trim().length > 0
            ? parsed.buttonLabel.trim().slice(0, 48)
            : DEFAULT_OFFER_CONFIG.buttonLabel,
        openInNewTab: typeof parsed.openInNewTab === 'boolean' ? parsed.openInNewTab : true,
      };
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const paramOffer = params.get('offer');
    if (paramOffer && isValidOfferUrl(paramOffer)) {
      config.url = paramOffer.trim();
    }
  } catch {
    // Ignore URL parsing errors
  }

  return config;
}

/**
 * Saves config to localStorage.
 */
export function saveOfferConfig(config: OfferConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

/**
 * Builds a shareable URL containing the offer link in a query parameter.
 */
export function buildShareableUrl(offerUrl: string): string {
  try {
    const base = new URL(window.location.href);
    base.searchParams.set('offer', offerUrl.trim());
    return base.toString();
  } catch {
    return window.location.href;
  }
}
