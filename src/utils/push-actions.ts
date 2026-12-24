'use server'

import { auth } from '@clerk/nextjs/server'

import db from './db'
import { isPushConfigured } from './push-notifications'

type BrowserPushSubscription = {
  endpoint?: string
  keys?: { auth?: string; p256dh?: string }
}

// Saves this device so the signed-in user can receive push notifications on it.
export const savePushSubscriptionAction = async (
  subscription: BrowserPushSubscription,
  userAgent?: string
): Promise<{ ok: boolean; message: string }> => {
  const { userId } = await auth()

  if (!userId) return { ok: false, message: 'Please sign in to turn on notifications.' }

  if (!isPushConfigured()) {
    return {
      ok: false,
      message:
        'Notifications are not fully set up on the SAGI server yet (missing private key). Please try again later.'
    }
  }

  const endpoint = subscription.endpoint?.trim()
  const p256dh = subscription.keys?.p256dh?.trim()
  const authKey = subscription.keys?.auth?.trim()

  if (!endpoint?.startsWith('https://') || !p256dh || !authKey) {
    return { ok: false, message: 'This device could not be set up for notifications.' }
  }

  await db.pushSubscription.upsert({
    create: { auth: authKey, clerkId: userId, endpoint, p256dh, userAgent: userAgent?.slice(0, 300) },
    update: { auth: authKey, clerkId: userId, p256dh, userAgent: userAgent?.slice(0, 300) },
    where: { endpoint }
  })

  return { ok: true, message: 'Notifications are on for this device.' }
}

export const deletePushSubscriptionAction = async (endpoint: string): Promise<{ ok: boolean }> => {
  const { userId } = await auth()

  if (!userId || !endpoint) return { ok: false }

  await db.pushSubscription.deleteMany({ where: { clerkId: userId, endpoint } })

  return { ok: true }
}
