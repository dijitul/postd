import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Share } from 'lucide-react'
import { isIos, isStandalone } from '../../lib/push.js'

/**
 * On phones and tablets, offers to install postd to the home screen.
 *
 *  - Android and other Chromium browsers fire `beforeinstallprompt`, so the
 *    card has a real Install button.
 *  - iPhone and iPad never do, so the card explains the Share sheet. On iOS
 *    that is also the only way to get notifications.
 *
 * "Not now" hides it for 30 days. Nothing shows once it is installed.
 */

const DISMISS_KEY = 'postd.install.dismissedAt'
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000

function isPhoneOrTablet() {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    /Android|iPhone|iPad|iPod|Mobile/.test(navigator.userAgent) ||
    isIos()
  )
}

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) || 0)
    return at > 0 && Date.now() - at < SNOOZE_MS
  } catch {
    return false
  }
}

export default function InstallPrompt() {
  const [mode, setMode] = useState('hidden') // hidden | prompt | ios | menu
  const [deferred, setDeferred] = useState(null)

  useEffect(() => {
    if (isStandalone() || !isPhoneOrTablet() || recentlyDismissed()) return

    if (isIos()) {
      setMode('ios')
      return
    }

    const onPrompt = (e) => {
      e.preventDefault()
      setDeferred(e)
      setMode('prompt')
    }
    const onInstalled = () => setMode('hidden')
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)

    // Firefox and some Android browsers install from their own menu and never
    // fire the event. Give Chrome a moment first so it gets the real button.
    const fallback = setTimeout(() => setMode((m) => (m === 'hidden' ? 'menu' : m)), 4000)

    return () => {
      clearTimeout(fallback)
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()))
    } catch {
      // Private browsing: it comes back next visit.
    }
    setMode('hidden')
  }

  const install = async () => {
    if (!deferred) return
    await deferred.prompt()
    const choice = await deferred.userChoice.catch(() => null)
    setDeferred(null)
    if (choice?.outcome === 'accepted') setMode('hidden')
    else dismiss()
  }

  if (mode === 'hidden') return null

  return (
    <div
      role="dialog"
      aria-labelledby="install-title"
      // Sits above the phone's bottom navigation bar.
      className="fixed inset-x-3 bottom-20 lg:bottom-4 z-40 mx-auto max-w-md bg-white rounded-2xl border border-line shadow-popover p-4"
    >
      <div className="flex items-start gap-3">
        <img src="/app-icons/icon-192.png" alt="" width={44} height={44} className="rounded-xl flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <p id="install-title" className="font-display font-bold text-navy-900">Install postd</p>
          {mode === 'prompt' && (
            <p className="mt-0.5 text-sm text-slate-500">
              Approve posts from your home screen and get notified when something needs you.
            </p>
          )}
          {mode === 'ios' && (
            <p className="mt-0.5 text-sm text-slate-500">
              Tap <Share className="inline w-4 h-4 -mt-0.5" aria-hidden="true" /> <strong>Share</strong>, then{' '}
              <strong>Add to Home Screen</strong>. Open it from there to switch on notifications.
            </p>
          )}
          {mode === 'menu' && (
            <p className="mt-0.5 text-sm text-slate-500">
              Open your browser menu and choose <strong>Install</strong> or <strong>Add to Home screen</strong>.
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2">
        <Link
          to="/settings#push"
          onClick={() => setMode('hidden')}
          className="mr-auto text-sm font-semibold text-cobalt-600 hover:underline"
        >
          Notifications
        </Link>
        <button
          type="button"
          onClick={dismiss}
          className="min-h-[44px] px-4 rounded-full text-sm font-semibold text-slate-500 hover:bg-cloud"
        >
          Not now
        </button>
        {mode === 'prompt' && (
          <button
            type="button"
            onClick={install}
            className="min-h-[44px] px-5 rounded-full text-sm font-semibold bg-cobalt-600 text-white hover:bg-cobalt-700"
          >
            Install
          </button>
        )}
      </div>
    </div>
  )
}
