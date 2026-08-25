'use client'

import { useSyncExternalStore } from 'react'
import { getIsAmplitudeInitialized, subscribeAmplitudeInitialization } from './state'

const getServerAmplitudeInitialized = () => false

export function useAmplitudeInitialized() {
  return useSyncExternalStore(
    subscribeAmplitudeInitialization,
    getIsAmplitudeInitialized,
    getServerAmplitudeInitialized,
  )
}
