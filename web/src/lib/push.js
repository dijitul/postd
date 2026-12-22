import { pushApi } from './api.js'

/**
 * Browser side of push notifications. The service worker itself comes from
 * vite-plugin-pwa (registered in production builds only), with our push
 * handlers imported into it from public/push-sw.js.
 */

export const PUSH_LEVELS = [
  { value: 'all', title: 'Everything', detail: 'Every post that goes out and new posts as they are scheduled, plus everything below.' },
  { value: 'approvals', title: 'Approvals and problems', detail: 'New posts waiting for you to approve, plus anything that has gone wrong.' },
  { value: 'problems', title: 'Problems only', detail: 'A post that failed, a platform to reconnect, or a payment that did not go through.' },
]

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
}

export function isIos() {
  const ua = navigator.userAgent
  // iPadOS reports itself as a Mac; the touch screen gives it away.
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
}

export function pushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
}

async function registration() {
  // In dev there is no generated worker, so nothing will ever be "ready".
  const reg = await navigator.serviceWorker.getRegistration()
  if (!reg) throw new Error('Notifications need the installed app or the live site.')
  return navigator.serviceWorker.ready
}

export async function currentSubscription() {
  if (!pushSupported()) return null
  const reg = await navigator.serviceWorker.getRegistration()
  return reg ? reg.pushManager.getSubscription() : null
}

export async function subscribe(publicKey, level) {
  const permission = await Notification.requestPermission()
  if (permission !== 'granted') {
    throw new Error('Notifications are blocked for this site. Allow them in your browser or phone settings, then try again.')
  }
  const reg = await registration()
  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64UrlToBytes(publicKey) }))
  await pushApi.subscribe({ subscription: sub.toJSON(), level })
  return sub
}

export async function unsubscribe() {
  const sub = await currentSubscription()
  if (!sub) return
  await pushApi.unsubscribe(sub.endpoint).catch(() => {})
  await sub.unsubscribe()
}

/**
 * Browsers rotate subscriptions now and then. Re-send the current one on each
 * app load (keys only, the level is left alone) so pushes keep arriving.
 */
export async function resyncSubscription() {
  try {
    if (!pushSupported() || Notification.permission !== 'granted') return
    const sub = await currentSubscription()
    if (sub) await pushApi.subscribe({ subscription: sub.toJSON() })
  } catch {
    // Not signed in yet, offline, or push not configured: nothing to do.
  }
}

function base64UrlToBytes(value) {
  const padded = (value + '='.repeat((4 - (value.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(padded)
  return Uint8Array.from(raw, (c) => c.charCodeAt(0))
}
