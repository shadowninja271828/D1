/**
 * Utilities for in-app browser (Instagram, Facebook, Messenger, LinkedIn, WhatsApp WebView)
 * detection and resilient external link navigation (`mailto:`, `tel:`, WhatsApp, Google Maps).
 */

const IN_APP_UA_REGEX = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|FBSS|Messenger|Line\/|LinkedInApp|Snapchat|Twitter|MicroMessenger/i

export function isInAppBrowser() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || navigator.vendor || ''
  return IN_APP_UA_REGEX.test(ua)
}

/**
 * Safely opens an external URL (WhatsApp, Google Maps, social links, or mailto/tel)
 * without failing silently when `window.open(..., '_blank')` is blocked by an
 * in-app WebView popup blocker (Instagram / Facebook / iOS WebView).
 */
export function openExternalUrl(url, { newTab = true } = {}) {
  if (typeof window === 'undefined' || !url) return

  const isSchemeLink = /^(mailto:|tel:|sms:|whatsapp:)/i.test(url)
  if (isSchemeLink || !newTab) {
    try {
      window.location.assign(url)
    } catch {
      window.location.href = url
    }
    return
  }

  // Try opening via a temporary anchor with rel="noopener noreferrer" or window.open,
  // and fall back to top-level navigation if the WebView blocks popups.
  try {
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.assign(url)
    }
  } catch {
    window.location.href = url
  }
}
