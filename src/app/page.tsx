import { BadgeStage } from '@/components/BadgeStage'
import { CaseFiles } from '@/components/CaseFiles'
import { CopyEmail } from '@/components/CopyEmail'
import { HeroPortrait } from '@/components/HeroPortrait'
import { ScrollReveal } from '@/components/ScrollReveal'
import { about, caseFiles, credentials, experience, profile } from '@/content'
import { ArrowIcon, CopyIcon, HtbIcon, LinkedInIcon, MailIcon } from '@/components/icons'
import { asset } from '@/site'

const nav = [
  { href: '#about', label: 'About', mobile: false },
  { href: '#work', label: 'Work', mobile: true },
  { href: '/article', label: 'Article', mobile: true },
  { href: '#contact', label: 'Contact', mobile: false },
]

const HTB = 'https://profile.hackthebox.com/profile/01a281cc-66a3-7e56-b85c-432e1e3bc532'

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` })

export default function Home() {
  return (
    <>
      <div className="site-bg" aria-hidden="true" />
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4 text-[#f0e5c8]">
          <a href="#top" className="flex items-center gap-3 font-semibold">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-md border border-lanyard/60 text-[0.8rem] font-bold text-lanyard [font-stretch:118%]">
              SY
            </span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.href} className={n.mobile ? '' : 'hidden sm:block'}>
                  <a href={n.href} className="inline-flex min-h-11 items-center rounded-md px-3 text-[#f0e5c8]/85 transition-colors hover:text-[#f0e5c8] sm:px-4">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ── Hero: the dot portrait ─────────────────────── */}
        <section id="top" aria-labelledby="hero-h" className="hero-dark hero-grain relative isolate overflow-hidden pt-[4.5rem]">
          <HeroPortrait />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#231e19]/85 via-transparent to-[#231e19]/60 lg:hidden" />
          <div className="shell relative z-[3] grid min-h-[calc(100svh-4.5rem)] content-start gap-y-6 pb-16 pt-[9vh] lg:content-center lg:pt-0 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:col-start-1">
              <h1 id="hero-h" className="stamp enter text-[clamp(2.3rem,4.8vw,4.3rem)] leading-[1.02]" style={d(0)}>
                Sujeet Yadav
              </h1>
              <p className="enter mt-6 max-w-[40ch] text-[1.1rem] text-[#d6cba9] sm:text-[1.18rem]" style={d(150)}>
                Security for technology moving faster than we can secure it.
              </p>
              <div className="enter mt-8 flex flex-wrap items-center gap-3" style={d(250)}>
                <a href="#work" className="btn-gold min-h-11 px-5">Read the case files</a>
                <a href="/article" className="btn-glass-dark min-h-11 px-5">
                  Read the article
                  <ArrowIcon className="opacity-80" />
                </a>
              </div>
              <dl className="enter mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#f0e5c8]/20 pt-5 text-sm text-[#d6cba9]" style={d(350)}>
                <div>
                  <dt>Graduating</dt>
                  <dd className="mt-1 font-medium text-[#f0e5c8]">Dec 2026</dd>
                </div>
                <div>
                  <dt>Available</dt>
                  <dd className="mt-1 font-medium text-[#f0e5c8]">Jan 2027</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd className="mt-1 font-medium text-[#f0e5c8]">NJ, or remote</dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="enter absolute inset-x-0 bottom-6 z-[3] text-center font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#f0e5c8]/45" style={d(600)}>
            Move the light
          </p>
        </section>

        {/* ── About ──────────────────────────────────────── */}
        <section id="about" aria-labelledby="about-h" className="border-y border-line bg-plate/40">
          <div className="shell grid gap-10 py-[clamp(4rem,8vw,6rem)] lg:grid-cols-12 lg:gap-x-10">
            <h2 id="about-h" data-reveal className="stamp text-[clamp(2.1rem,3.4vw,3.2rem)] lg:col-span-4">About</h2>
            <div data-reveal className="grid gap-8 lg:col-span-8 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10">
              <div className="order-2 lg:order-1">
                <div className="max-w-[62ch] space-y-5 text-[1.08rem] leading-relaxed">
                  {about.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <a href="/article" className="link mt-8 inline-flex min-h-11 items-center text-ink">
                  Read my article: giving AI agents power faster than we can secure them
                </a>
              </div>
              <div className="order-1 lg:order-2">
                <img
                  src={asset('/headshot.jpg')}
                  alt="Sujeet Yadav"
                  width={900}
                  height={1200}
                  className="w-full max-w-[13rem] rounded-lg border border-line object-cover shadow-sm lg:max-w-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Work ───────────────────────────────────────── */}
        <section id="work" aria-labelledby="work-h" className="shell pb-[clamp(3rem,6vw,4.5rem)] pt-[clamp(3rem,5vw,4rem)]">
          <h2 id="work-h" data-reveal className="stamp mb-12 text-[clamp(2.1rem,3.4vw,3.2rem)]">Case files</h2>
          <CaseFiles files={caseFiles} />
        </section>

        {/* ── Experience ─────────────────────────────────── */}
        <section id="experience" aria-labelledby="experience-h" className="border-y border-line bg-plate/60">
          <div className="shell grid gap-14 py-[clamp(4rem,8vw,6rem)] lg:grid-cols-12 lg:gap-x-10">
            <h2 id="experience-h" data-reveal className="stamp text-[clamp(2.1rem,3.4vw,3.2rem)] lg:col-span-4">Experience</h2>
            <div data-reveal className="lg:col-span-8">
              <ol className="divide-y divide-line border-y border-line">
                {experience.map((r) => (
                  <li key={r.title} className="hover-row -mx-3 grid gap-2 rounded-md px-3 py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                    <p className="text-ink-dim tabular-nums">{r.years}</p>
                    <div>
                      <h3 className="text-xl font-semibold leading-tight">{r.title}</h3>
                      <p className="mt-1">{r.org}</p>
                      <p className="mt-3 max-w-[62ch] text-ink-dim">{r.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3 className="mt-16 text-xl font-semibold">Credentials</h3>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {credentials.map((c) => (
                  <li key={c.name} className="hover-row -mx-3 rounded-md px-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)_auto]">
                    <p className="font-semibold">{c.name}</p>
                    <p className="col-span-2 row-start-2 text-ink-dim sm:col-span-1 sm:row-start-auto">
                      {c.detail}
                      {c.link && (
                        <>
                          {' '}
                          <a href={c.link} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap text-ink">
                            Verify<span className="sr-only"> {c.name} (opens in a new tab)</span>
                          </a>
                        </>
                      )}
                    </p>
                    <span
                      className={`col-start-2 row-start-1 justify-self-end rounded-full px-2.5 py-0.5 text-[0.8rem] sm:col-start-3 ${
                        c.status === 'earned' ? 'bg-teal/10 text-teal' : 'text-brass ring-1 ring-inset ring-brass/50'
                      }`}
                    >
                      {c.status === 'earned' ? `Earned ${c.year}` : 'In progress'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Contact: the badge ─────────────────────────── */}
        <section id="contact" aria-labelledby="contact-h" className="relative overflow-hidden">
          <div className="shell grid items-center lg:grid-cols-12 lg:gap-x-10">
            <div data-reveal className="py-[clamp(5rem,10vw,8rem)] lg:col-span-6">
              <h2 id="contact-h" className="stamp text-[clamp(2.2rem,3.4vw,3.2rem)]">Contact</h2>
              <p className="mt-6 max-w-[48ch] text-ink-dim">
                Open to AI security and research roles from January 2027, and to internships or part-time research before then.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-glass min-h-11 px-4 text-[0.98rem]">
                  <MailIcon className="text-brass" />
                  <span className="font-medium" translate="no">{profile.email}</span>
                </a>
                <CopyEmail email={profile.email} />
              </div>
              <ul className="mt-4 flex flex-wrap gap-3">
                <li>
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glass min-h-11 px-4">
                    <LinkedInIcon className="text-brass" />
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={HTB} target="_blank" rel="noopener noreferrer" className="btn-glass min-h-11 px-4">
                    <HtbIcon className="text-brass" />
                    Hack The Box<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                {profile.resume && (
                  <li>
                    <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer" className="btn-gold min-h-11 px-4">
                      Résumé<span className="sr-only"> (opens the PDF in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-10 max-w-[56ch] text-sm text-ink-dim">
                Based in {profile.location}.
              </p>
            </div>
            <div className="relative -mx-[clamp(1.25rem,4vw,3.5rem)] h-[36rem] lg:col-span-6 lg:mx-0 lg:h-full lg:min-h-[44rem] lg:self-stretch">
              <BadgeStage />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-7 text-sm text-ink-dim sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>
            Badge physics adapted from{' '}
            <a className="link" href="https://reactbits.dev" target="_blank" rel="noopener noreferrer">
              React Bits<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </footer>
      <ScrollReveal />
    </>
  )
}
