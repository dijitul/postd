/*
 * Push handling, pulled into the Workbox service worker with importScripts
 * (see workbox.importScripts in vite.config.js). Kept as a plain file so the
 * generated worker stays as it was.
 */

self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data ? event.data.json() : {}
  } catch {
    data = { title: 'postd', body: event.data ? event.data.text() : '' }
  }

  event.waitUntil(
    self.registration.showNotification(data.title || 'postd', {
      body: data.body || '',
      icon: '/app-icons/icon-192.png',
      badge: '/app-icons/badge-96.png',
      // Same tag replaces the earlier notification rather than stacking.
      tag: data.tag || undefined,
      renotify: Boolean(data.tag),
      data: { url: data.url || '/dashboard' },
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const target = new URL(event.notification.data?.url || '/dashboard', self.location.origin).href

  event.waitUntil(
    (async () => {
      const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      for (const client of open) {
        if (new URL(client.url).origin === self.location.origin && 'focus' in client) {
          await client.focus()
          if ('navigate' in client) await client.navigate(target).catch(() => {})
          return
        }
      }
      await self.clients.openWindow(target)
    })()
  )
})
