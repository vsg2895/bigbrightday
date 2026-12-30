'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'

// Persisted consent record. Bump CONSENT_VERSION to re-prompt everyone after a
// material change to the Cookie Policy.
//
// v2 (2026-11-25) — Special Offer pages now record the visiting address and
// look up its country when consent is given. Everyone who answered under v1
// agreed to a banner that said the opposite ("no analytics"), so their answer
// cannot carry over: the bump re-asks them, and until they answer again
// consentChoice() returns null and the tracker stays off.
const STORAGE_KEY = 'cookie-consent'
const CONSENT_VERSION = 2

type Choice = 'all' | 'necessary'

// A tiny external store lets the banner reflect persisted consent without
// running setState inside an effect (and without a hydration mismatch).
const listeners = new Set<() => void>()

// When true the banner is shown even if consent already exists — set by the
// footer "Cookie settings" link so visitors can review or withdraw consent.
let forced = false

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange)
  return () => listeners.delete(onChange)
}

// Global Privacy Control: the browser-level "do not sell or share" signal. The
// Privacy Policy says it is honoured as an opt-out, and nothing read it — so a
// visitor who had already said no was still asked, with Accept All on offer.
// It stands in for a "necessary only" answer until the visitor gives one
// themselves; reopening the banner from the footer still lets them choose.
function gpcOptOut(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
}

// true ⇒ show the banner (first visit, consent version changed, or reopened).
function shouldShow(): boolean {
  if (forced) return true
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return !gpcOptOut()
    const parsed = JSON.parse(raw) as { v?: number }
    return parsed?.v !== CONSENT_VERSION
  } catch {
    return true
  }
}

// On the server the banner never renders — it's a client-only, first-visit UI.
function shouldShowServer(): boolean {
  return false
}

function recordConsent(choice: Choice): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, v: CONSENT_VERSION, ts: Date.now() }))
    // Mirror the choice into a first-party cookie so the server/analytics can read it.
    // `Secure` on https — every live domain — so the record of a visitor's
    // choice never travels over plain http; omitted on a plain-http dev server,
    // where some browsers refuse to set a Secure cookie at all.
    const secure = location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `cookie_consent=${choice}; path=/; max-age=31536000; SameSite=Lax${secure}`
  } catch {
    /* storage unavailable — still dismiss for this session */
  }
  forced = false
  listeners.forEach((notify) => notify())
}

/** Reopen the consent banner — used by the footer "Cookie settings" link. */
/**
 * The visitor's current answer, or null if they have not given one.
 *
 * Exported so that anything consent-gated reads the SAME record the banner
 * writes, rather than parsing localStorage itself and drifting from it the
 * first time CONSENT_VERSION is bumped.
 *
 * GPC is treated as a standing "necessary only": the Privacy Policy says the
 * signal is honoured as an opt-out, so a browser sending it never counts as
 * having accepted, even before the banner is answered.
 */
export function consentChoice(): Choice | null {
  try {
    if (gpcOptOut()) {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return 'necessary'
      const parsed = JSON.parse(raw) as { choice?: Choice; v?: number }
      return parsed?.v === CONSENT_VERSION ? (parsed.choice ?? 'necessary') : 'necessary'
    }

    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { choice?: Choice; v?: number }
    return parsed?.v === CONSENT_VERSION ? (parsed.choice ?? null) : null
  } catch {
    // Storage blocked: treat as "no consent given", never as acceptance.
    return null
  }
}

/** Run `cb` whenever the recorded choice changes. Returns an unsubscribe. */
export function onConsentChange(cb: () => void): () => void {
  return subscribe(cb)
}

export function openCookieSettings(): void {
  forced = true
  listeners.forEach((notify) => notify())
}

export default function CookieConsent() {
  /*
   * THE MECHANISM ABOVE IS UNCHANGED — the store, the GPC opt-out, the
   * versioned record and the `openCookieSettings()` hook all behave exactly
   * as they did. Only the MARKUP was rewritten on 2026-12-30: it was built
   * from the casino theme's tokens (`bg-paper`, `text-ink-soft`, `btn-or`),
   * none of which exist in this site's four-colour palette, so the banner
   * rendered unstyled.
   *
   * It stays SHORT: one line plus two buttons, with what is collected in a
   * <details>. A banner running five lines of prose covers a third of a phone
   * screen and is scrolled past rather than read.
   */
  const show = useSyncExternalStore(subscribe, shouldShow, shouldShowServer)

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-50 p-2"
    >
      <div className="mx-auto max-w-md rounded-2xl border-2 border-[var(--color-ink)] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(42,23,71,.35)] sm:flex sm:items-center sm:gap-3">
        <div className="min-w-0">
          <p id="cookie-consent-desc" className="text-xs leading-snug">
            <b id="cookie-consent-title" className="font-bold">We value your privacy.</b>{' '}
            This site sets no advertising cookies.{' '}
            <Link href="/cookies" className="font-semibold underline">Cookie policy</Link>.
          </p>
          <details className="mt-1 text-xs">
            <summary className="inline-flex min-h-7 cursor-pointer items-center font-semibold">
              What we collect
            </summary>
            <p className="pb-0.5 leading-relaxed">
              Only what the site needs to work, plus the address you type into a form and the
              address your request came from, which is kept to stop abuse. No tracking across
              other websites, and no analytics.
            </p>
          </details>
        </div>

        <div className="mt-2 flex shrink-0 gap-2 sm:mt-0">
          <button
            type="button"
            onClick={() => recordConsent('necessary')}
            className="min-h-8 rounded-full border-2 border-[var(--color-ink)] bg-white px-3 py-1 text-xs font-semibold"
          >
            Necessary only
          </button>
          <button
            type="button"
            onClick={() => recordConsent('all')}
            className="min-h-8 rounded-full bg-[var(--color-red)] px-3 py-1 text-xs font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
