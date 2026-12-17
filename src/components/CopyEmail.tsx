'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
      window.setTimeout(() => setState('idle'), 2400)
    } catch {
      setState('failed')
    }
  }

  return (
    <span className="inline-flex flex-col gap-2">
      <button type="button" onClick={copy} className="btn-glass min-h-11 px-4 text-[0.95rem]">
        {state === 'copied' ? (
          <>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="text-teal"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            Copied
          </>
        ) : (
          <>
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M5 15V5a2 2 0 0 1 2-2h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            Copy
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="text-sm text-brass">
        {state === 'failed' ? 'Couldn’t copy. Select the address and copy it yourself.' : ''}
      </span>
    </span>
  )
}
