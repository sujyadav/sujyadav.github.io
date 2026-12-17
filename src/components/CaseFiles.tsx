import type { CaseFile, Evidence, LogLine } from '@/content'

const sideLabel: Record<CaseFile['side'], { text: string; color: string }> = {
  attack: { text: 'Offence', color: 'bg-brass' },
  defend: { text: 'Defence', color: 'bg-teal' },
  both: { text: 'Offence + defence', color: 'bg-[linear-gradient(90deg,var(--color-brass)_50%,var(--color-teal)_50%)]' },
  build: { text: 'Security engineering', color: 'bg-ink' },
  research: { text: 'Research', color: 'bg-ink-dim' },
}

/** The hero's detection-log grammar, repeated where the proof is. */
function Log({ lines, caption }: { lines: LogLine[]; caption: string }) {
  return (
    <div className="border-t border-line bg-paper/50 px-4 py-3">
      <p className="sr-only">{caption}</p>
      <ul className="space-y-1.5 font-mono text-[0.76rem] leading-5" translate="no">
        {lines.map((l) => (
          <li key={l.id + l.text} className="grid grid-cols-[3.4rem_3.6rem_minmax(0,1fr)_auto] gap-x-2">
            <span className={l.event === 'attack' ? 'text-brass' : 'text-teal'}>{l.event}</span>
            <span className="text-ink">{l.id}</span>
            <span className="break-words text-ink-dim">{l.text}</span>
            <span className="text-teal">{l.result}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EvidencePanel({ e }: { e: Evidence }) {
  return (
    <figure className="plate overflow-hidden">
      <figcaption className="border-b border-line px-4 py-2.5 text-sm text-ink-dim">{e.title}</figcaption>
      {e.kind === 'findings' && (
        <table className="w-full text-left text-[0.92rem]">
          <thead className="sr-only">
            <tr><th scope="col">Finding</th><th scope="col">OWASP category</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {e.rows.map((r) => (
              <tr key={r.finding} className="align-top">
                <td className="px-4 py-3">{r.finding}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-[0.78rem] leading-6 text-brass" translate="no">
                  {r.category.split(' ')[0]}
                  <span className="sr-only"> {r.category.split(' ').slice(1).join(' ')}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {e.kind === 'query' && (
        <div>
          <pre className="overflow-x-auto px-4 py-4 text-[0.8rem] leading-[1.7] text-ink" translate="no">
            <code>{e.code}</code>
          </pre>
          <p className="border-t border-line px-4 py-3 text-sm text-ink-dim">{e.note}</p>
          {e.log && <Log lines={e.log} caption="Validation: each technique was attacked live and the rule fired." />}
        </div>
      )}
      {e.kind === 'chain' && (
        <ol className="px-4 py-3">
          {e.steps.map((s, i) => (
            <li key={s.step} className="relative grid grid-cols-[1.6rem_1fr] gap-x-3 py-2">
              <span aria-hidden="true" className="font-mono text-[0.78rem] leading-6 text-brass">{i + 1}</span>
              <span>
                <span className="font-semibold">{s.step}</span>
                <span className="text-ink-dim">: {s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
      {e.kind === 'chain' && e.log && <Log lines={e.log} caption={e.logCaption ?? ''} />}
      {e.kind === 'results' && (
        <div>
          <table className="w-full text-left text-[0.92rem]">
            <thead className="sr-only">
              <tr><th scope="col">Category</th><th scope="col">Result</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {e.rows.map((r) => (
                <tr key={r.label}>
                  <td className="px-4 py-2.5">{r.label}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono text-[0.78rem] text-teal tabular-nums">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {e.log && <Log lines={e.log} caption={e.logCaption ?? ''} />}
          {e.note && <p className="border-t border-line px-4 py-3 text-sm text-ink-dim">{e.note}</p>}
        </div>
      )}
      {e.kind === 'threads' && (
        <ul className="divide-y divide-line">
          {e.items.map((it) => (
            <li key={it} className="px-4 py-3 text-[0.95rem]">{it}</li>
          ))}
        </ul>
      )}
    </figure>
  )
}

export function CaseFiles({ files }: { files: CaseFile[] }) {
  return (
    <ol className="border-t border-line">
      {files.map((f) => {
        const side = sideLabel[f.side]
        return (
          <li key={f.id} className="case-row grid gap-x-10 gap-y-6 border-b border-line py-12 sm:py-14 lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,25rem)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-dim lg:flex-col lg:items-start">
              <span className="font-mono text-ink" translate="no">{f.id}</span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className={`side-dot h-2 w-2 rounded-full ${side.color}`} />
                {side.text}
              </span>
              <span className="tabular-nums">{f.year}</span>
            </div>

            <div className="min-w-0">
              <h3 className="text-[clamp(1.4rem,2.3vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.015em]">{f.title}</h3>
              <p className="mt-1 text-ink-dim">{f.kind}</p>
              <p className="mt-5 max-w-[62ch] text-[1.08rem]">{f.summary}</p>
              {f.outcome && <p className="mt-4 max-w-[62ch] font-medium text-teal">{f.outcome}</p>}
              {f.hard && (
                <div className="mt-5 max-w-[62ch] border-l-2 border-brass/60 pl-4">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-brass" translate="no">What was hard</p>
                  <p className="mt-1.5 text-ink-dim">{f.hard}</p>
                </div>
              )}
              {f.credit && <p className="mt-3 max-w-[62ch] text-[0.95rem] text-ink-dim">{f.credit}</p>}

              {f.techniques && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="MITRE ATT&CK techniques detected">
                  {f.techniques.map((t) => (
                    <li key={t.id} className="rounded-md border border-line bg-plate px-2.5 py-1 text-sm">
                      <span className="font-mono text-teal" translate="no">{t.id}</span> {t.name}
                    </li>
                  ))}
                </ul>
              )}

              <details className="group mt-6">
                <summary className="inline-flex min-h-11 items-center gap-2 text-ink-dim transition-colors hover:text-ink">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="transition-transform duration-200 group-open:rotate-90">
                    <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <span className="group-open:hidden">How I did it</span>
                  <span className="hidden group-open:inline">Hide method</span>
                </summary>
                <ul className="mt-3 max-w-[62ch] space-y-2.5 text-ink-dim">
                  {f.did.map((d) => (
                    <li key={d} className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2.5 before:bg-steel">
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-ink-dim">
                  Tools: <span className="text-ink" translate="no">{f.tools.join(', ')}</span>
                </p>
                {f.note && <p className="mt-1 text-sm text-ink-dim">{f.note}</p>}
              </details>
              {f.link && (
                <a href={f.link.href} className="link mt-4 inline-block text-sm">{f.link.label}</a>
              )}
            </div>

            <div className="min-w-0 lg:pt-1">
              <EvidencePanel e={f.evidence} />
            </div>
          </li>
        )
      })}
    </ol>
  )
}
