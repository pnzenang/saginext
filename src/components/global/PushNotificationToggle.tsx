'use client'

import { useEffect, useState } from 'react'

import { Bell, BellOff, BellRing, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import type { AppLanguage } from '@/lib/i18n'
import { deletePushSubscriptionAction, savePushSubscriptionAction } from '@/utils/push-actions'

type PushState = 'loading' | 'unsupported' | 'not-configured' | 'needs-install' | 'blocked' | 'off' | 'on'

const text = {
  en: {
    blocked:
      'Notifications are blocked for SAGI. Allow them in your phone or browser settings, then tap the bell again.',
    failed: 'Notifications could not be turned on. Please try again.',
    needsInstall:
      'On iPhone, first add SAGI to your Home Screen (Share, then "Add to Home Screen"), open it from there, and tap the bell again.',
    off: 'Notifications are off for this device.',
    on: 'Notifications are on for this device.',
    titleOff: 'Turn on notifications',
    titleOn: 'Notifications are on (tap to turn off)',
    notConfigured: 'Notifications are not set up on the SAGI server yet (missing public key).',
    unsupported: 'This browser does not support notifications.'
  },
  fr: {
    blocked:
      'Les notifications sont bloquées pour SAGI. Autorisez-les dans les réglages du téléphone ou du navigateur, puis touchez la cloche à nouveau.',
    failed: "Les notifications n'ont pas pu être activées. Veuillez réessayer.",
    needsInstall:
      "Sur iPhone, ajoutez d'abord SAGI à l'écran d'accueil (Partager, puis « Sur l'écran d'accueil »), ouvrez-le depuis l'icône, puis touchez la cloche à nouveau.",
    off: 'Les notifications sont désactivées sur cet appareil.',
    on: 'Les notifications sont activées sur cet appareil.',
    titleOff: 'Activer les notifications',
    titleOn: 'Notifications activées (toucher pour désactiver)',
    notConfigured: 'Les notifications ne sont pas encore configurées sur le serveur SAGI (clé publique manquante).',
    unsupported: 'Ce navigateur ne prend pas en charge les notifications.'
  }
} satisfies Record<AppLanguage, Record<string, string>>

const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? ''

const urlBase64ToUint8Array = (base64: string) => {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4)
  const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'))

  return Uint8Array.from(raw, character => character.charCodeAt(0))
}

const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

const isInstalledApp = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

const getServiceWorker = async () =>
  (await navigator.serviceWorker.getRegistration('/')) ?? navigator.serviceWorker.register('/sw.js')

const readPushState = async (): Promise<PushState> => {
  const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

  if (!supported) return isIos() && !isInstalledApp() ? 'needs-install' : 'unsupported'
  if (!vapidPublicKey) return 'not-configured'
  if (Notification.permission === 'denied') return 'blocked'

  const registration = await navigator.serviceWorker.getRegistration('/')
  const subscription = await registration?.pushManager.getSubscription()

  return subscription && Notification.permission === 'granted' ? 'on' : 'off'
}

export const PushNotificationToggle = ({ language }: { language: AppLanguage }) => {
  const copy = text[language]
  const [state, setState] = useState<PushState>('loading')
  const [isBusy, setIsBusy] = useState(false)

  useEffect(() => {
    let isMounted = true

    readPushState()
      .then(nextState => {
        if (isMounted) setState(nextState)
      })
      .catch(error => {
        if (isMounted) setState('unsupported')
        console.error('Could not read the notification status', error)
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (state === 'loading') return null

  const turnOn = async () => {
    const permission = await Notification.requestPermission()

    if (permission !== 'granted') {
      setState(permission === 'denied' ? 'blocked' : 'off')
      toast(copy.blocked)

      return
    }

    const registration = await getServiceWorker()

    await navigator.serviceWorker.ready

    const subscription =
      (await registration.pushManager.getSubscription()) ??
      (await registration.pushManager.subscribe({
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        userVisibleOnly: true
      }))

    const result = await savePushSubscriptionAction(subscription.toJSON(), navigator.userAgent)

    if (!result.ok) {
      toast(result.message)

      return
    }

    setState('on')
    toast(copy.on)
  }

  const turnOff = async () => {
    const registration = await navigator.serviceWorker.getRegistration('/')
    const subscription = await registration?.pushManager.getSubscription()

    if (subscription) {
      await deletePushSubscriptionAction(subscription.endpoint)
      await subscription.unsubscribe()
    }

    setState('off')
    toast(copy.off)
  }

  const handleClick = async () => {
    if (state === 'not-configured' || state === 'unsupported') {
      toast(state === 'not-configured' ? copy.notConfigured : copy.unsupported)

      return
    }

    if (state === 'needs-install') {
      toast(copy.needsInstall)

      return
    }

    if (state === 'blocked') {
      toast(copy.blocked)

      return
    }

    setIsBusy(true)

    try {
      await (state === 'on' ? turnOff() : turnOn())
    } catch {
      toast(copy.failed)
    } finally {
      setIsBusy(false)
    }
  }

  const title = state === 'on' ? copy.titleOn : copy.titleOff

  const Icon = isBusy
    ? Loader2
    : state === 'on'
      ? BellRing
      : state === 'blocked' || state === 'not-configured' || state === 'unsupported'
        ? BellOff
        : Bell

  return (
    <Button
      type='button'
      variant='outline'
      size='icon'
      className='size-8'
      onClick={handleClick}
      disabled={isBusy}
      title={title}
      aria-label={title}
      aria-pressed={state === 'on'}
    >
      <Icon className={isBusy ? 'size-4 animate-spin' : state === 'on' ? 'text-primary size-4' : 'size-4'} />
    </Button>
  )
}
