// Google Ads tag settings for Generator Gents
export const GOOGLE_ADS_ID = 'AW-16589243361'

export const CONVERSIONS = {
  call: { send_to: `${GOOGLE_ADS_ID}/6HxFCN-ryJEcEOGHr-Y9` },
  whatsapp: { send_to: `${GOOGLE_ADS_ID}/29YqCPTdkcwdEOGHr-Y9`, value: 1.0, currency: 'ZAR' },
  quote: { send_to: `${GOOGLE_ADS_ID}/DtSnCMu7k8wdEOGHr-Y9`, value: 1.0, currency: 'ZAR' },
}

// Tells Google Ads that a lead action happened
export function trackConversion(type: keyof typeof CONVERSIONS) {
  window.gtag?.('event', `${type}_click`, { page_path: window.location.pathname })
  window.gtag?.('event', 'conversion', CONVERSIONS[type])
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}
