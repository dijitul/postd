import { useEffect, useState } from 'react'
import { pushApi } from '../../lib/api.js'
import {
  PUSH_LEVELS, currentSubscription, isIos, isStandalone, pushSupported, subscribe, unsubscribe,
} from '../../lib/push.js'

/**
 * Push notifications for the device in your hand. Each phone, tablet and
 * computer is switched on separately and keeps its own level.
 */
export default function PushNotifications() {
  const [state, setState] = useState({ kind: 'loading' })
  const [level, setLevel] = useState('approvals')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [note, setNote] = useState(null)

  useEffect(() => {
    ;(async () => {
      if (!pushSupported()) {
        // iPhone Safari only offers push to apps added to the home screen.
        setState({ kind: isIos() && !isStandalone() ? 'ios-install' : 'unsupported' })
        return
      }
      const sub = await currentSubscription()
      const { data } = await pushApi.status(sub?.endpoint)
      if (!data.configured || !data.public_key) {
        setState({ kind: 'not-configured' })
        return
      }
      if (data.level) setLevel(data.level)
      setState({ kind: 'ready', on: Boolean(sub && data.level), endpoint: sub?.endpoint ?? null, publicKey: data.public_key })
    })().catch(() => setState({ kind: 'unsupported' }))
  }, [])

  const run = async (fn) => {
    setBusy(true)
    setError(null)
    setNote(null)
    try {
      await fn()
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }

  const turnOn = () => run(async () => {
    const sub = await subscribe(state.publicKey, level)
    setState({ ...state, on: true, endpoint: sub.endpoint })
    setNote('Notifications are on for this device.')
  })

  const turnOff = () => run(async () => {
    await unsubscribe()
    setState({ ...state, on: false, endpoint: null })
    setNote('Notifications are off for this device.')
  })

  const changeLevel = (next) => {
    const previous = level
    setLevel(next)
    if (state.kind !== 'ready' || !state.on) return
    run(async () => {
      try {
        await pushApi.setLevel(state.endpoint, next)
        setNote('Saved.')
      } catch (e) {
        setLevel(previous)
        throw e
      }
    })
  }

  const sendTest = () => run(async () => {
    await pushApi.test(state.endpoint)
    setNote('Test sent. It should arrive in a few seconds.')
  })

  return (
    <div id="push" className="scroll-mt-24">
      <p className="text-sm text-slate-500 mb-4">Set each phone, tablet and computer separately.</p>

      {state.kind === 'loading' && <p className="text-sm text-slate-500">Checking…</p>}

      {state.kind === 'ios-install' && (
        <p className="text-sm bg-cobalt-50 rounded-xl p-3">
          On iPhone and iPad, add postd to your home screen first: tap <strong>Share</strong>, then{' '}
          <strong>Add to Home Screen</strong>. Open it from there and come back to Settings.
        </p>
      )}

      {state.kind === 'unsupported' && (
        <p className="text-sm text-slate-500">
          This browser can't receive push notifications. Try Chrome, Edge, Firefox or Safari.
        </p>
      )}

      {state.kind === 'not-configured' && (
        <p className="text-sm text-amber-700">Push notifications aren't switched on yet.</p>
      )}

      {state.kind === 'ready' && (
        <>
          <fieldset disabled={busy}>
            <legend className="text-sm font-semibold text-navy-900 mb-2">Tell me about</legend>
            <div className="space-y-1">
              {PUSH_LEVELS.map(({ value, title, detail }) => (
                <label key={value} className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer">
                  <input
                    type="radio"
                    name="push-level"
                    value={value}
                    checked={level === value}
                    onChange={() => changeLevel(value)}
                    className="mt-1 w-4 h-4 flex-shrink-0 accent-cobalt-600"
                  />
                  <span className="text-sm">
                    <span className="font-semibold text-navy-900">{title}</span>
                    <span className="block text-xs text-slate-500 leading-relaxed mt-0.5">{detail}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-wrap gap-2">
            {state.on ? (
              <>
                <button
                  type="button"
                  onClick={sendTest}
                  disabled={busy}
                  className="min-h-[44px] px-4 rounded-full border border-line text-sm font-semibold text-navy-900 hover:bg-cloud disabled:opacity-50"
                >
                  Send a test
                </button>
                <button
                  type="button"
                  onClick={turnOff}
                  disabled={busy}
                  className="min-h-[44px] px-4 rounded-full text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  Turn off on this device
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={turnOn}
                disabled={busy}
                className="min-h-[44px] px-5 rounded-full text-sm font-semibold bg-cobalt-600 text-white hover:bg-cobalt-700 disabled:opacity-50"
              >
                Turn on notifications
              </button>
            )}
          </div>
        </>
      )}

      {error && <p role="alert" className="mt-3 text-xs text-red-700">{error}</p>}
      {note && !error && <p className="mt-3 text-xs text-emerald-700" aria-live="polite">{note}</p>}
    </div>
  )
}
