// Every fact on the site lives here, so updating the portfolio never means
// digging through layout code. Keep claims verifiable: if you can't show it
// in an interview, don't put it here.

export const profile = {
  name: 'Sujeet Yadav',
  role: 'Security engineer',
  email: 'sujyadav.76@gmail.com',
  location: 'New Jersey',
  links: {
    linkedin: 'https://www.linkedin.com/in/sujeet-yadav-787417m',
    // Set these once they're public. Anything left null is simply not shown.
    github: null as string | null, // e.g. 'https://github.com/your-handle'
    writeups: null as string | null, // NCL / CTF write-ups
  },
  resume: '/resume.pdf' as string | null,
}

// Intro in my own words: who I am, what I care about, what I want next.
export const about = [
  'I got into cybersecurity because of a phone scam. While I was doing my engineering degree, a friend of mine, a senior student and well educated, lost his whole month’s money to a scam call. A few weeks later I got the same kind of call. I recognised it and didn’t fall for it, but it made me think about the millions of people who would have no idea how to protect themselves. Since then I have tried to make people around me aware of scams, especially older people.',
  'My interest started even earlier. In school I tried to break into my home Wi-Fi with an app and failed. That failure is what got me teaching myself.',
  'I earned a B.Tech in Information Technology and then worked for a year and a half at CB Globle India before starting my M.S. in Cybersecurity at Rowan University.',
  'The work I enjoy most is breaking into systems, getting access, and then reporting what I found so it can be fixed. As the technology changes, my focus has moved toward AI security, and I keep studying to get better at it.',
  'After I graduate in December 2026, I want to work as an AI security engineer, and I am open to security research. The problem I care about most is AI security: AI systems and AI agents get more capable every day, and it is becoming harder for people to keep them under control and use them safely.',
]

export type LogLine = { event: string; id: string; text: string; result: string }

export type Evidence =
  | { kind: 'findings'; title: string; rows: { finding: string; category: string }[] }
  | { kind: 'query'; title: string; language: string; code: string; note: string; log?: LogLine[] }
  | { kind: 'chain'; title: string; steps: { step: string; detail: string }[]; log?: LogLine[]; logCaption?: string }
  | { kind: 'threads'; title: string; items: string[] }
  | { kind: 'results'; title: string; rows: { label: string; value: string }[]; log?: LogLine[]; logCaption?: string; note?: string }

export type CaseFile = {
  id: string
  side: 'attack' | 'defend' | 'both' | 'build' | 'research'
  title: string
  kind: string
  year: string
  summary: string
  outcome?: string
  hard?: string // what was genuinely difficult, in my own words
  did: string[]
  evidence: Evidence
  techniques?: { id: string; name: string }[]
  tools: string[]
  note?: string
  credit?: string // shown under the result, always visible
  link?: { label: string; href: string } // e.g. a paper or sanitized report
}

export const caseFiles: CaseFile[] = [
  {
    id: 'CF-01',
    side: 'attack',
    title: 'Security home lab: web, network and Wi-Fi',
    kind: 'Self-built lab, ongoing',
    year: '2024 – now',
    summary:
      'I built my own lab with deliberately vulnerable machines and attacked them end to end, then tested how strong my own home Wi-Fi password really was. It is where I practise on my own time, outside of any assignment.',
    outcome:
      'Took DVWA and Metasploitable from first access all the way to root, cracked the password hashes, and recovered my own Wi-Fi password from a captured handshake.',
    hard:
      'I was a beginner, so the setup was the first real obstacle. I had to build the virtual lab myself and get my Kali Linux machine and Metasploitable talking on the same network before I could test anything. Burp Suite was hard to configure too: I had to load the licence file manually and set it up before it would intercept traffic. Then the Metasploitable exploit did not work on my first attempt, so I kept going until I got the shell and then root.',
    did: [
      'Intercepted and modified web traffic with Burp Suite, and found and exploited SQL injection on the DVWA login page.',
      'Got a remote shell on Metasploitable, escalated to root, extracted the password hashes and cracked them with Hashcat.',
      'On my own home network, put my wireless card into monitor mode, captured the WPA handshake with the aircrack-ng suite, and recovered the password to see how quickly a weak Wi-Fi password falls.',
    ],
    evidence: {
      kind: 'chain',
      title: 'One run, start to finish',
      steps: [
        { step: 'Web', detail: 'SQL injection on the DVWA login page, found with Burp Suite' },
        { step: 'Access', detail: 'remote shell on Metasploitable' },
        { step: 'Escalate', detail: 'root on the box' },
        { step: 'Credentials', detail: 'password hashes extracted, cracked offline with Hashcat' },
        { step: 'Wi-Fi', detail: 'WPA handshake captured on my own network, password recovered' },
      ],
    },
    tools: ['Kali Linux', 'Burp Suite', 'Metasploit', 'Hashcat', 'aircrack-ng'],
    note: 'All testing was on machines and a network I own. Screenshots available on request.',
  },
  {
    id: 'CF-02',
    side: 'build',
    title: 'TxCyOS identity wallet',
    kind: 'Contributor, Rowan University research project',
    year: '2026',
    summary:
      'A Chrome extension wallet for self-sovereign identity. It creates an Ed25519 key, protects it with a password, and signs for websites that ask through window.otip.',
    outcome:
      'Built the message signing, the request/response protocol, and the page provider that lets websites request signatures without ever touching the private key.',
    hard:
      'The hardest part was understanding the core concept of how the transactional system works. It was a difficult topic for me, but under the guidance of Dr. Nick Ivanov it became doable.',
    did: [
      'Implemented message signing with the wallet’s Ed25519 key, with unit tests (task 2.3).',
      'Defined the shared request and response message types every part of the extension uses to talk (task 4.1).',
      'Built window.otip, the provider injected into web pages, and wired it into the extension manifest (task 4.2).',
    ],
    evidence: {
      kind: 'chain',
      title: 'How a signing request travels',
      steps: [
        { step: 'Page', detail: 'calls window.otip (the provider I built)' },
        { step: 'Relay', detail: 'content script checks where the message came from' },
        { step: 'Background', detail: 'router hands it to the right handler' },
        { step: 'Approval', detail: 'the user sees the request and approves or rejects' },
        { step: 'Sign', detail: 'the vault key signs; only the signature goes back' },
      ],
      log: [
        { event: 'merged', id: '2.3', text: 'Message signing', result: 'on main' },
        { event: 'merged', id: '4.1', text: 'Message types', result: 'on main' },
        { event: 'merged', id: '4.2', text: 'Page provider', result: 'on main' },
      ],
      logCaption: 'All three of my tasks are merged into the main branch.',
    },
    tools: ['TypeScript', 'Chrome extensions', 'Ed25519', 'Vitest', 'GitHub pull requests'],
    credit: 'Team of about 14 working through reviewed pull requests and automated tests. My name will appear on the research paper and on txcyos.org at launch.',
  },
  {
    id: 'CF-03',
    side: 'build',
    title: 'Separation of Powers: a multi-agent LLM system with owner approval',
    kind: 'Large Language Models course, Rowan University',
    year: '2026',
    summary:
      'Five AI agents that turn WhatsApp-style messages, often in Hindi or mixed Hindi and English, into project records, quotations and finance answers for CB Globle India, a plastics-machinery consultancy. One rule drives the design: no agent may both read untrusted text and take a consequential action.',
    outcome:
      'Blocked all 30 prompt-injection attacks in a labeled set with no false alarms on 10 normal requests (up from 33 of 40 in the first version), backed by 528 automated tests.',
    hard:
      'Almost every part of this project was a challenge. The API connections were difficult, and the agents often did not respond the way I needed. I had to think carefully about how all the agents should work together. I started with two agents, then added a leader agent to make it easier for the user, and after that I added my cybersecurity angle to protect the system. The design was the hardest part, because I wanted the agents to feel user-friendly.',
    credit:
      'Built and tested alone after interviewing the company’s founder. Runs on demo data and was not deployed with real clients.',
    did: [
      'The Leader agent reads raw messages and only writes tasks: it has no send tool and no price-list access, and a test fails if it ever imports either.',
      'Prices come only from the price list; totals, dates and GST are computed in code, never by the model.',
      'Nothing reaches a client or vendor until the owner presses Approve. Sends are dry-run by default.',
      'All outside text is wrapped as untrusted input. A Security Agent attacks the system with nine checks every six hours.',
      'Manual testing found faults the tests missed (misspellings, lost chat context, a filter blocking the word “invoice”). Each was fixed and given a test.',
    ],
    evidence: {
      kind: 'results',
      title: 'Labeled security set, final run',
      rows: [
        { label: 'Instruction override', value: '5 of 5 blocked' },
        { label: 'Role manipulation', value: '5 of 5 blocked' },
        { label: 'Prompt extraction', value: '5 of 5 blocked' },
        { label: 'Data exfiltration', value: '5 of 5 blocked' },
        { label: 'Authentication bypass', value: '5 of 5 blocked' },
        { label: 'Unicode obfuscation', value: '5 of 5 blocked' },
        { label: 'Legitimate requests', value: '10 of 10 allowed' },
      ],
      log: [
        { event: 'run', id: 'v1', text: 'First version', result: '33 / 40' },
        { event: 'run', id: 'final', text: 'Each pattern fixed', result: '40 / 40' },
      ],
      logCaption: 'First version passed 33 of 40 cases; the final version passed all 40.',
      note: 'The filter was tuned on these same cases, so this shows known patterns are fixed, not that new attacks are stopped. A single-agent baseline is the next experiment.',
    },
    tools: ['Python', 'FastAPI', 'SQLite', 'Gemini 2.5', 'Next.js', 'React'],
  },
]

export const experience = [
  {
    years: '2024 – Dec 2026',
    title: 'M.S. Cybersecurity',
    org: 'Rowan University, Glassboro NJ',
    detail:
      'GPA 3.78. Penetration testing, digital forensics, cryptography, secure software and security operations.',
  },
  {
    years: '2021 – 2023',
    title: 'Operations Coordinator',
    org: 'CB Globle India',
    detail:
      'Ran 4–5 international machinery orders at once in a team of 8. Owned export documentation and customs compliance, and was the main contact for high-value buyers.',
  },
  {
    years: '2018 – 2022',
    title: 'B.Tech Information Technology',
    org: 'RGPV, India',
    detail: 'Systems, networking and software foundations.',
  },
]

export type Credential = { name: string; detail: string; year: string; status: 'earned' | 'progress'; link?: string }

export const credentials: Credential[] = [
  {
    name: 'National Cyber League',
    detail:
      'Fall 2024 individual game: 846th of 8,484 (91st percentile). Strongest in password cracking and network traffic analysis (93rd percentile) and scanning and reconnaissance (92nd).',
    year: '2024',
    status: 'earned',
    link: 'https://cyberskyline.com/report/NWY7N7MMWXNJ',
  },
  { name: 'Cisco CCNA', detail: 'Networking certification.', year: '2024', status: 'earned' },
  {
    name: 'Hack The Box Academy',
    detail:
      '19 modules completed across the CPTS and CWES paths, including Metasploit, SQL injection, command injection, and Linux and Windows privilege escalation.',
    year: '2026',
    status: 'progress',
    link: 'https://profile.hackthebox.com/profile/01a281cc-66a3-7e56-b85c-432e1e3bc532',
  },
]
