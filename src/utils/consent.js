import { SITE } from '../data/site.js'

const CONSENT_RECORDS_KEY = 'ironpeak-dpdp-consent-records'
const TRACKER_PREFS_KEY = 'ironpeak-dpdp-tracker-prefs'
const EVENT_NAME = 'ironpeak:dpdp-consent-change'

/**
 * Generates a unique verifiable consent receipt ID per DPDP Act Section 6
 * (Consent Manager / Data Fiduciary audit trail).
 */
function makeConsentId() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `DPDP-${Date.now().toString(36).toUpperCase()}-${rand}`
}

export function getConsentRecords() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(CONSENT_RECORDS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/**
 * Appends an immutable, timestamped consent receipt to the local audit ledger
 * and returns the newly created record.
 */
export function recordConsent({ source, purposes, dataCategories = [], status = 'granted' }) {
  const entry = {
    consentId: makeConsentId(),
    timestamp: new Date().toISOString(),
    noticeVersion: SITE.privacyNoticeVersion,
    source,
    status,
    purposes,
    dataCategories,
  }
  const existing = getConsentRecords()
  const updated = [entry, ...existing].slice(0, 50)
  try {
    localStorage.setItem(CONSENT_RECORDS_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota errors in restricted WebViews
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: entry }))
  return entry
}

export function getTrackerPrefs() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(TRACKER_PREFS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveTrackerPrefs({ thirdPartyMaps = false, analytics = false }) {
  const prefs = {
    decided: true,
    updatedAt: new Date().toISOString(),
    noticeVersion: SITE.privacyNoticeVersion,
    essential: true, // Theme toggle & consent receipts (strictly necessary)
    thirdPartyMaps: Boolean(thirdPartyMaps),
    analytics: Boolean(analytics),
  }
  try {
    localStorage.setItem(TRACKER_PREFS_KEY, JSON.stringify(prefs))
  } catch {
    // Ignore storage errors
  }
  recordConsent({
    source: 'cookie_tracker_banner',
    status: thirdPartyMaps || analytics ? 'granted' : 'rejected_non_essential',
    purposes: {
      essential_storage: true,
      third_party_google_maps_embed: Boolean(thirdPartyMaps),
      optional_analytics: Boolean(analytics),
    },
    dataCategories: ['IP address (if third-party embeds enabled)', 'Device/browser headers'],
  })
  return prefs
}

export function withdrawAllConsents() {
  const prefs = {
    decided: true,
    updatedAt: new Date().toISOString(),
    noticeVersion: SITE.privacyNoticeVersion,
    essential: true,
    thirdPartyMaps: false,
    analytics: false,
  }
  try {
    localStorage.setItem(TRACKER_PREFS_KEY, JSON.stringify(prefs))
  } catch {
    // Ignore storage errors
  }
  return recordConsent({
    source: 'user_withdrawal_action',
    status: 'withdrawn',
    purposes: {
      trial_booking_contact: false,
      promotional_updates: false,
      third_party_google_maps_embed: false,
      optional_analytics: false,
    },
  })
}

export function onConsentChange(callback) {
  window.addEventListener(EVENT_NAME, callback)
  return () => window.removeEventListener(EVENT_NAME, callback)
}
