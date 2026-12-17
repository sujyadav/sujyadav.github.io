import type { Metadata } from 'next'
import { profile } from '@/content'

export const metadata: Metadata = {
  title: 'We Are Giving AI Agents Power Faster Than We Can Secure Them',
  description:
    'An opinion on AI agent security and prompt injection, by Sujeet Yadav. Why staying in control of AI means designing systems that are safe even when the model is fooled.',
}

const references = [
  {
    text:
      'Greshake, K., Abdelnabi, S., Mishra, S., Endres, C., Holz, T., & Fritz, M. (2023). Not what you’ve signed up for: Compromising real-world LLM-integrated applications with indirect prompt injection. ACM Workshop on Artificial Intelligence and Security (AISec ’23).',
    href: 'https://arxiv.org/abs/2302.12173',
  },
  {
    text: 'OWASP (2025). Top 10 for LLM Applications 2025. LLM01: Prompt Injection. OWASP GenAI Security Project.',
    href: 'https://genai.owasp.org/llm-top-10/',
  },
  {
    text:
      'Debenedetti, E., Zhang, J., Balunović, M., Beurer-Kellner, L., Fischer, M., & Tramèr, F. (2024). AgentDojo: A dynamic environment to evaluate prompt injection attacks and defenses for LLM agents. NeurIPS 2024 Datasets and Benchmarks.',
    href: 'https://arxiv.org/abs/2406.13352',
  },
  {
    text:
      'Debenedetti, E., Shumailov, I., Fan, T., Hayes, J., Carlini, N., et al. (2025). Defeating prompt injections by design (CaMeL). Google DeepMind.',
    href: 'https://arxiv.org/abs/2503.18813',
  },
]

export default function Article() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 font-semibold">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-md border border-brass/60 text-[0.8rem] font-bold text-brass [font-stretch:118%]">
              SY
            </span>
            <span>{profile.name}</span>
          </a>
          <a href="/" className="nav-link inline-flex min-h-11 items-center rounded-md px-3 text-ink sm:px-4">
            ← Home
          </a>
        </div>
      </header>

      <main id="main" className="shell pt-[7rem] pb-[clamp(4rem,8vw,6rem)]">
        <article className="mx-auto max-w-[68ch]">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-brass" translate="no">
            Opinion · Emerging technology
          </p>
          <h1 className="stamp mt-4 text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.08]">
            We Are Giving AI Agents Power Faster Than We Can Secure Them
          </h1>
          <p className="mt-5 border-b border-line pb-6 font-mono text-[0.8rem] text-steel">
            {profile.name} · M.S. Cybersecurity, Rowan University
          </p>

          <div className="mt-9 space-y-6 text-[1.06rem] leading-[1.75]">
            <p className="text-[1.18rem] leading-[1.7]">
              My path into cybersecurity started with a scam. While I was in college, a friend of mine, someone
              educated and careful, lost a whole month’s money to a scam call. A few weeks later the same call
              came for me, but I caught it in time. After that, I started paying attention to how easy it has
              become to fool people and take their hard-earned money as technology keeps advancing. I have
              watched people run phishing attacks and take over social media accounts with bad intentions. That
              is what pushed me into cybersecurity: I wanted to do something to make the world a safer place to
              live.
            </p>
            <p>
              Now I see the same gap opening again with AI agents. Technology is moving fast, and most people
              have very little they can do to protect themselves. I think AI agents are useful and they are not
              going away, so refusing to use them does not make sense. But giving them real power while they can
              still be tricked is a mistake. I do not think the fix is to make the AI more trustworthy. I think
              we have to build the system so that a tricked agent still cannot do much damage.
            </p>

            <h2 className="pt-4 text-[1.4rem] font-semibold">What prompt injection is</h2>
            <p>
              To see the problem, you have to understand prompt injection. A large language model cannot
              reliably tell the difference between instructions it is supposed to follow and data it is only
              reading. So if an attacker hides instructions inside a web page, an email, or a file that the AI
              reads later, the model can end up following those hidden instructions instead of its owner’s. This
              has already happened to real products. Greshake and his co-authors showed that hidden instructions
              could take over systems like Bing’s GPT-4 Chat and code-completion tools, and use them to steal
              data or manipulate the output [1]. The industry treats this as the top problem. In the OWASP Top
              10 for LLM Applications, prompt injection is listed as LLM01, the number one risk, in both the 2024
              and 2025 versions [2].
            </p>

            <h2 className="pt-4 text-[1.4rem] font-semibold">Why it is worse now</h2>
            <p>
              For a chatbot that only answers questions, a hijacked answer is a limited problem. It gets worse
              when the AI stops talking and starts doing things. Agents today are given tools. They can send
              email, move money, book travel, and run code for you. At that point a hidden instruction is no
              longer just text. It is an action. An agent told to read your inbox and pay your bills can be
              tricked by one malicious email into paying the wrong person. Researchers built a test for exactly
              this. AgentDojo put agents through 97 realistic tasks with 629 security tests, and found that even
              the best models fail at many of the tasks, and that known attacks still break some of the security
              checks even when defenses are turned on [3]. We are giving agents real power faster than we can
              secure them.
            </p>

            <h2 className="pt-4 text-[1.4rem] font-semibold">The middle path</h2>
            <p>
              This is where I land, somewhere in the middle. Banning agents is not realistic, and I do not think
              it is even the right goal, because they solve real problems. But the idea that we can just make the
              AI smart enough to stop falling for tricks has not worked, after years of people trying. The
              approach that looks more promising is to treat the AI like any other untrusted part of a system and
              limit what it is allowed to do. The clearest example I found is CaMeL, a defense from Google
              DeepMind. CaMeL puts a protective layer around the model and keeps the trusted instructions
              separate from the untrusted data, so the untrusted data cannot change what the program is allowed
              to do, and it does this without changing the model itself [4]. This is just the old security idea
              of least privilege. Do not count on the agent being clever. Assume it can be fooled, and make sure
              a fooled agent still cannot reach anything important.
            </p>

            <p>
              The other half is people. I believe the best way to use AI safely is to educate the people who use
              it: employees, managers, directors, and even educators. Most people only focus on what AI can do
              for them and ignore the downside. That gap is where the danger is, the same way it is with scams.
            </p>

            <h2 className="pt-4 text-[1.4rem] font-semibold">What I learned building it</h2>
            <p>
              I ran into this exact problem in my own project. I built a system where several AI agents work
              together to handle a user’s request. The hard part was building the thing I had in my head. I
              wanted each agent to work like a real employee that is good at one area. For example, a project
              agent would know everything about a project, so you could ask it one question and it would pull the
              information together from the current project and from past projects. The coding and AI side of
              that, we could manage.
            </p>
            <p>
              The harder realization was that if even one agent could be manipulated, the whole system was open.
              So I changed the design. I added a leader agent to coordinate the others, and I added an
              owner-approval step, so a sensitive action cannot go through on the AI’s decision alone. I also
              kept a security agent running in the background to track what is happening. That was my security
              angle. I did not try to make the agents impossible to trick, because I do not think that is
              realistic. I tried to make sure that being tricked was not enough to cause real harm.
            </p>
            <p>
              The part I found hardest of all was the user. Some attacks and security holes will always be out of
              scope, no matter how much you build in. So the user still has to understand the risks. If the user
              has that knowledge, and the system limits what each agent is allowed to touch, those two safeguards
              together go a long way.
            </p>

            <h2 className="pt-4 text-[1.4rem] font-semibold">Where I land</h2>
            <p>
              The future of AI security is not about building one perfect model that can never be fooled. It is
              about building systems that stay safe even when the model does get fooled, the same way we build
              other things to survive their parts failing. Artificial intelligence is a revolutionary
              technology, and I believe it can take humanity to the next level, but only if we stay in control of
              it. If we manage it with the right mindset and proper security, we can make exceptional progress. I
              think that after AI, quantum technology will be the next thing to reshape the world, and the
              progress we make in AI will help us get there faster. There will always be security threats, and
              people with bad intent will try to make things worse, but with the right security measures we can
              keep that risk small. Agents will keep getting more capable and more trusted, and most of the
              people using them will have no idea what prompt injection even is, the same way my friend had no
              idea about that scam call. Protecting those people is the problem I want to work on, and it is why
              I want to build my career in AI security.
            </p>
          </div>

          <section aria-labelledby="refs-h" className="mt-14 border-t border-line pt-7">
            <h2 id="refs-h" className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-steel">
              References
            </h2>
            <ol className="mt-4 space-y-3 text-[0.9rem] text-ink-dim">
              {references.map((r, i) => (
                <li key={r.href} className="grid grid-cols-[1.4rem_1fr] gap-x-1">
                  <span className="font-mono text-steel" translate="no">[{i + 1}]</span>
                  <span>
                    {r.text}{' '}
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="link text-ink" translate="no">
                      {r.href.replace('https://', '')}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <a href="/" className="link mt-12 inline-flex min-h-11 items-center text-ink">← Back to home</a>
        </article>
      </main>
    </>
  )
}
