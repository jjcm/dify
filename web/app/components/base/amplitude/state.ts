import type * as AmplitudeBrowser from '@amplitude/analytics-browser'

/**
 * Lightweight initialization state shared between the lazy-loaded Amplitude
 * SDK module (`./init`) and always-loaded consumers (`./utils`,
 * `./use-amplitude-initialized`). Keeping this module free of runtime SDK
 * imports keeps the Amplitude bundles off the initial-load critical path.
 */
export type AmplitudeInstance = typeof AmplitudeBrowser

let isAmplitudeInitialized = false
let amplitudeInstance: AmplitudeInstance | null = null
const initializationListeners = new Set<() => void>()

export const getIsAmplitudeInitialized = () => isAmplitudeInitialized

export const getAmplitudeInstance = () => amplitudeInstance

export const subscribeAmplitudeInitialization = (listener: () => void) => {
  initializationListeners.add(listener)
  return () => initializationListeners.delete(listener)
}

export const notifyAmplitudeInitialized = () => {
  initializationListeners.forEach((listener) => listener())
}

export const markAmplitudeInitializing = () => {
  isAmplitudeInitialized = true
}

export const setAmplitudeInstance = (instance: AmplitudeInstance) => {
  amplitudeInstance = instance
}

export const resetAmplitudeInitialization = () => {
  isAmplitudeInitialized = false
  amplitudeInstance = null
}
