'use client'

import type { AmplitudeInitializationOptions } from './init'
import { useEffect } from 'react'
import { AMPLITUDE_API_KEY } from '@/config'
import { useAnalyticsConsent } from '@/app/components/base/analytics-consent/consent-store'
import { setAmplitudeOptOut } from './utils'

export type IAmplitudeProps = AmplitudeInitializationOptions & {
  active?: boolean
}

export function AmplitudeProvider({
  active = true,
  sessionReplaySampleRate = 0.5,
}: IAmplitudeProps) {
  const consent = useAnalyticsConsent()

  useEffect(() => {
    if (!active || consent !== 'granted') {
      setAmplitudeOptOut(true)
      return
    }

    if (!AMPLITUDE_API_KEY) return

    // Load the Amplitude SDK (analytics + session replay) only once tracking
    // is actually enabled, keeping it off the initial-load critical path.
    let cancelled = false
    void import('./init').then(({ ensureAmplitudeInitialized }) => {
      if (cancelled) return
      ensureAmplitudeInitialized({
        sessionReplaySampleRate,
      })
      setAmplitudeOptOut(false)
    })

    return () => {
      cancelled = true
    }
  }, [active, consent, sessionReplaySampleRate])

  return null
}
