import webpush, { WebPushError } from 'web-push'

import db from './db'

export type PushMessage = {
  title: string
  body: string

  // Page to open when the notification is tapped.
  url: string

  // Notifications with the same tag replace each other instead of piling up.
  tag?: string
}

let vapidConfigured: boolean | null = null

const ensureVapidConfigured = () => {
  if (vapidConfigured !== null) return vapidConfigured

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
  const privateKey = process.env.VAPID_PRIVATE_KEY
  const subject = process.env.VAPID_SUBJECT || 'mailto:info@sagiusa.org'

  if (!publicKey || !privateKey) {
    console.warn('Push notifications are off: NEXT_PUBLIC_VAPID_PUBLIC_KEY or VAPID_PRIVATE_KEY is missing.')
    vapidConfigured = false

    return false
  }

  webpush.setVapidDetails(subject, publicKey, privateKey)
  vapidConfigured = true

  return true
}

export const isPushConfigured = () => ensureVapidConfigured()

// Sends one notification to every device of the given users. Never throws: a failed push must
// not break the action that triggered it. Devices that have unsubscribed are removed.
export const sendPushToClerkIds = async (clerkIds: string[], message: PushMessage) => {
  const uniqueClerkIds = [...new Set(clerkIds.filter(Boolean))]

  if (uniqueClerkIds.length === 0 || !ensureVapidConfigured()) return

  try {
    const subscriptions = await db.pushSubscription.findMany({
      where: { clerkId: { in: uniqueClerkIds } }
    })

    const payload = JSON.stringify(message)
    const expiredEndpoints: string[] = []

    await Promise.all(
      subscriptions.map(async subscription => {
        try {
          await webpush.sendNotification(
            { endpoint: subscription.endpoint, keys: { auth: subscription.auth, p256dh: subscription.p256dh } },
            payload,
            { TTL: 60 * 60 * 24 * 3 }
          )
        } catch (error) {
          if (error instanceof WebPushError && (error.statusCode === 404 || error.statusCode === 410)) {
            expiredEndpoints.push(subscription.endpoint)
          } else {
            console.error('Push notification failed', error)
          }
        }
      })
    )

    if (expiredEndpoints.length > 0) {
      await db.pushSubscription.deleteMany({ where: { endpoint: { in: expiredEndpoints } } })
    }
  } catch (error) {
    console.error('Push notifications could not be sent', error)
  }
}

export const sendPushToAdmin = async (message: PushMessage) => {
  const adminUserId = process.env.ADMIN_USER_ID

  if (adminUserId) await sendPushToClerkIds([adminUserId], message)
}

// One message per delegate, built from their group code (for example to show the amount they owe).
export const sendPushToAssociations = async (messagesByAssociationCode: Map<string, PushMessage>) => {
  if (messagesByAssociationCode.size === 0) return

  try {
    const profiles = await db.profile.findMany({
      select: { associationCode: true, clerkId: true },
      where: { associationCode: { in: [...messagesByAssociationCode.keys()] } }
    })

    await Promise.all(
      profiles.map(profile => {
        const message = messagesByAssociationCode.get(profile.associationCode)

        return message ? sendPushToClerkIds([profile.clerkId], message) : undefined
      })
    )
  } catch (error) {
    console.error('Push notifications could not be sent to delegates', error)
  }
}
