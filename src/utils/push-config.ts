// Public half of the web push key pair. It is meant to be public (browsers need it to subscribe),
// so it lives in the code as a fallback. The private half, VAPID_PRIVATE_KEY, must stay secret
// and is only read from the server environment.
const builtInVapidPublicKey = 'BOqAiKWvLZW_BubCrEdKFwAsHzeRdwglz-b3Ib0d-Tg6Q5fzhsDS2A9TZeU94qt8epbPalkPC2WdnoOsQttxKTk'

export const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() || builtInVapidPublicKey
