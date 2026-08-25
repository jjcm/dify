import type * as AmplitudeBrowser from '@amplitude/analytics-browser'
import { AMPLITUDE_API_KEY } from '@/config'
import { getAnalyticsConsent } from '@/app/components/base/analytics-consent/consent-store'
import { getAmplitudeInstance, getIsAmplitudeInitialized } from './state'

// The Amplitude SDK is lazy-loaded by `./init` and registered in `./state`,
// so these helpers stay dependency-free until initialization has happened.
const getUsableAmplitude = () => {
  if (getAnalyticsConsent() !== 'granted' || !getIsAmplitudeInitialized()) return null
  return getAmplitudeInstance()
}

/**
 * Track custom event
 * @param eventName Event name
 * @param eventProperties Event properties (optional)
 */
export const trackEvent = (eventName: string, eventProperties?: Record<string, unknown>) => {
  const amplitude = getUsableAmplitude()
  if (!amplitude) return
  return amplitude.track(eventName, eventProperties)
}

export const flushEvents = () => {
  const amplitude = getUsableAmplitude()
  if (!amplitude) return
  return amplitude.flush()
}

/**
 * Set user ID
 * @param userId User ID
 */
export const setUserId = (userId: string) => {
  const amplitude = getUsableAmplitude()
  if (!amplitude) return
  amplitude.setUserId(userId)
}

/**
 * Set user properties
 * @param properties User properties
 */
export const setUserProperties = (
  properties: Record<string, AmplitudeBrowser.Types.ValidPropertyType>,
) => {
  const amplitude = getUsableAmplitude()
  if (!amplitude) return
  const identifyEvent = new amplitude.Identify()
  Object.entries(properties).forEach(([key, value]) => {
    identifyEvent.set(key, value)
  })
  amplitude.identify(identifyEvent)
}

/**
 * Reset user (e.g., when user logs out)
 */
export const resetUser = () => {
  const amplitude = getUsableAmplitude()
  if (!amplitude) return
  amplitude.reset()
}

export const setAmplitudeOptOut = (optOut: boolean) => {
  const amplitude = getAmplitudeInstance()
  if (!AMPLITUDE_API_KEY || !getIsAmplitudeInitialized() || !amplitude) return
  amplitude.setOptOut(optOut)
}
