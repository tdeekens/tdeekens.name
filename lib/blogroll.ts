export type TBlogrollEntry = {
  title: string;
  href: string;
  author: string;
  teaser: string;
  tags?: string[];
  addedAt: string;
};

export const blogroll: TBlogrollEntry[] = [
  {
    title: 'Turbulence, My Word For 2026',
    href: 'https://www.patkua.com/blog/turbulence-my-word-for-2026/',
    author: 'Pat Kua',
    teaser:
      'Pat Kua traces AI milestones from the 2017 Transformer paper to the spread of Claude Code, noting how fast agentic coding moved from a few early adopters to everyday work. Buzzwords such as software factories and spec-driven development remain loosely defined.',
    tags: ['ai', 'career'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'AI and the chickens of technical debt',
    href: 'https://katecarruthers.com/ai-and-the-chickens-of-technical-debt/',
    author: 'Kate Carruthers',
    teaser:
      "Deferred maintenance, messy data, and undocumented systems are surfacing as AI projects arrive. The post argues that AI budgets finally fund the infrastructure leaders declined to pay for, and that generative tools repeat a sloppy codebase's patterns at machine speed.",
    tags: ['ai', 'architecture'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: "What I tell new execs who can't decide",
    href: 'https://jennywanger.com/articles/what-i-tell-new-execs-who-cant-decide/',
    author: 'Jenny Wanger',
    teaser:
      'A new head of product stalls between four options for handling a peer who gives her project too little support. The coach argues that being stuck signals she is wearing the wrong hat, since each option fits either her department or the executive team.',
    tags: ['leadership'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'The Ultimate List of Best Software Architecture Books (2027)',
    href: 'https://www.workingsoftware.dev/the-ultimate-list-of-software-architecture-books/',
    author: 'Working Software',
    teaser:
      'A curated list of software architecture books for 2027, covering patterns, antipatterns, evolutionary architecture, and facilitation. The list also flags titles scheduled for publication that year.',
    tags: ['architecture'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'Challenge Is Gone',
    href: 'https://blog.alxgsv.com/challenge-is-gone/',
    author: 'alxgsv',
    teaser:
      'A developer who spent years building side products says AI agents now solve any engineering problem he can imagine, so the challenge that drove him is gone. He is left asking what purpose to pursue once building stops being hard.',
    tags: ['ai-impact', 'career'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'How to find meaning in large tech companies',
    href: 'https://www.seangoedecke.com/how-to-find-meaning-in-large-tech-companies/',
    author: 'Sean Goedecke',
    teaser:
      'Engineers who dislike large companies often hate the mess itself rather than the dysfunction blocking their work. Goedecke argues that acting invested in OKRs and hype can alienate people, and suggests ways to find meaning anyway.',
    tags: ['career', 'leadership'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'How can I recognise when stress is affecting my judgement?',
    href: 'https://andiroberts.com/leadership-questions/recognise-stress-affecting-judgement',
    author: 'Andi Roberts',
    teaser:
      'Stress narrows thinking, speeds up decisions, and makes certainty feel like evidence. The post lists five signs to watch for, including shrinking options and rising urgency, so leaders can test a decision before stress makes it for them.',
    tags: ['wellbeing', 'leadership'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'Did AI rediscover a cryptographic attack NSA had known since 2015?',
    href: 'https://an.dywa.ng/ecc.html',
    author: 'an.dywa.ng',
    teaser:
      "The NSA's recent warning about elliptic curve cryptography may be a rediscovery of a weakness the agency has likely known about since 2015. The author argues that LLMs can now reproduce the attack, which makes widely used 256-bit curves such as Curve25519 a risk.",
    tags: ['security', 'ai'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: '5 Months Building With AI: Both the Doomers & Hype Crowd Are Wrong',
    href: 'https://drawsolve.com/blog/building-with-ai',
    author: 'DrawSolve',
    teaser:
      'A product design engineer spent five months building a broad engineering calculator with AI agents, producing over 300,000 lines of code. The takeaways argue that agents clear the repetitive plumbing but leave hard architectural decisions to the human, so AI will not take most jobs.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'What Is the Riemann Hypothesis? Explained Visually',
    href: 'https://www.kirupa.com/ai_fundamentals/riemann_hypothesis.htm',
    author: 'kirupa',
    teaser:
      'An explainer of the Riemann Hypothesis uses LEGO bricks and coin flips to show how the zeros of the zeta function control how primes are distributed. The post reports that Levent Alpöge and Claude proved the conjecture in November 2026, with Lean experts certifying the proof.',
    tags: ['ai'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'Introducing Function-Level Reachability for Rust',
    href: 'https://socket.dev/blog/rust-function-level-reachability',
    author: 'Jeppe Fredsgaard Blaabjerg',
    teaser:
      "Socket's new reachability analysis for Rust is build-aware and traces execution paths through dependencies and generated code to vulnerable functions. The post frames it as a way to tell which vulnerable functions a project can actually reach.",
    tags: ['security'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'External sandboxes for coding agents',
    href: 'https://blog.primeradiant.com/external-sandboxes-for-coding-agents/',
    author: 'Prime Radiant',
    teaser:
      'The post describes running Claude Code, Codex, and Pi inside a sandbox outside the host, with prototypes built on WebAssembly, Apple Containers, and QEMU. Mounted folders, proxy-restricted network access, and credential replacement keep API keys away from the agent.',
    tags: ['agents', 'security'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'Shipping 100+ PRs to production in a week',
    href: 'https://lethain.com/passing-100-prs-in-a-week/',
    author: 'Will Larson',
    teaser:
      'Will Larson reports shipping over 100 production pull requests in a week, most written by an internal cloud agent harness. The post walks through the development loop and the bottleneck that each step from 5 to 100 PRs per week exposed.',
    tags: ['agents', 'delivery'],
    addedAt: '2026-12-06T19:30:25.000Z',
  },
  {
    title: 'Tech predictions for 2027 and beyond',
    href: 'https://www.allthingsdistributed.com/2026/11/tech-predictions-for-2027-and-beyond.html',
    author: 'Werner Vogels',
    teaser:
      'The post pairs AI with robotics, space exploration, and biotech as converging forces. It balances that optimism with a reality check on bad actors and geopolitics, then argues computing is returning to biology, with memory and processing sharing space the way neurons do.',
    tags: ['ai', 'engineering'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Building an unpopular world',
    href: 'https://www.writingruxandrabio.com/p/building-an-unpopular-world',
    author: 'Ruxandra Bio',
    teaser:
      'Blue Rose Research polled over 2,000 Americans on the hopeful futures AI labs describe as success. Large majorities rejected a world without work, AI-run decisions, and an AI-run future, suggesting the vision coming out of San Francisco is one most people do not want.',
    tags: ['ai'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Seeing the bottlenecks in the software factory',
    href: 'https://cate.blog/2026/11/17/seeing-the-bottlenecks-in-the-software-factory/',
    author: 'Cate Huston',
    teaser:
      'An AI-assisted pipeline ships about 50 PRs a day, so the bottleneck shifts from output to flow. Fixes include pushing work stuck at 80 percent to completion, spec-driven development for large features, and a board view that makes stalled work visible.',
    tags: ['agents', 'delivery'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Why I can’t sell you a €1 email inbox',
    href: 'https://www.jannis.io/why-i-cant-sell-you-a-eur1-email-inbox/',
    author: 'Jannis Hanke',
    teaser:
      'A survey showed small publishers wanted cheap European email inboxes, and a working prototype was built. The author then found that the NIS2 directive would require registering the service in 25 countries, which makes selling it impractical for a small company.',
    tags: ['security'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'If you want failover to work, use it often',
    href: 'https://bencane.com/posts/2026-11-25-failover-often/',
    author: 'Benjamin Cane',
    teaser:
      'A warm standby can pass health checks while stale database connections, changed firewall rules, or expired credentials go unnoticed. Active-active setups carry their own risk, since the remaining environment may not absorb the full traffic. The fix is exercising failover during normal changes.',
    tags: ['infrastructure'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'An Engineering Manager’s crazy year',
    href: 'https://www.manager.dev/newsletter/an-engineering-manager-s-crazy-year',
    author: 'Lazar Nikolov',
    teaser:
      'A new engineering manager at a 13-year-old startup moves a team from classic Shape Up cycles to AI-assisted vibe coding, then to a zero-to-one initiative. The post recounts rebuilding how the team works three times in a year, beginning with a 10,000-line designer PR full of dummy data.',
    tags: ['ai-impact', 'leadership'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Which Future?',
    href: 'https://michaelnotebook.com/whichfuture/index.html',
    author: 'Michael Nielsen',
    teaser:
      'The essay opens with the 1954 Castle Bravo test, where designers misjudged a lithium isotope and the bomb yielded 15 megatons instead of 6. It uses that failure to argue for humility about transformative technology, especially artificial superintelligence.',
    tags: ['ai'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'The Explorer Pattern for product invention and development',
    href: 'https://lethain.com/explorer-pattern/',
    author: 'Will Larson',
    teaser:
      'One person or team builds a working prototype with minimal cross-team impact, then reconciles the details with others afterward. Larson argues that once code and rework are cheap, processes built to avoid rework, such as bringing engineering in late, no longer make sense.',
    tags: ['delivery', 'leadership'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Reorganized',
    href: 'https://mikefisher.substack.com/p/reorganized',
    author: 'Mike Fisher',
    teaser:
      'The post traces the “we would be reorganized” quote to a 1957 Harper’s piece and its misattribution to Petronius. It then asks whether change is speeding up or only feels that way, since technology spreads faster while its underlying ideas are harder to measure.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Invisible engineering teams',
    href: 'https://www.manager.dev/newsletter/invisible-engineering-teams',
    author: 'Lazar Nikolov',
    teaser:
      'Each team has a default visibility level based on its work, with DevOps and platform teams near the bottom and CEO-favorite projects at the top. Low visibility shows up as blame without credit, heavy operations work, and weak promotion cases in calibration sessions.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Ladybird’s first alpha release',
    href: 'https://simonwillison.net/2026/Nov/23/ladybird/',
    author: 'Simon Willison',
    teaser:
      'Ladybird’s first alpha runs on macOS and Linux with its own HTML, CSS, layout, JavaScript, and WebAssembly engines. The author finds it fast and mostly compatible, with per-tab processes like other browsers, while still relying on HarfBuzz, Skia, and ffmpeg.',
    tags: ['frontend', 'open-source'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'Why I Switched to Vite+',
    href: 'https://www.bencodezen.io/blog/why-i-switched-to-vite-plus',
    author: 'Ben Codezen',
    teaser:
      'Vite+ 1.0 bundles a package manager, bundler, linting, and formatting into one toolchain, replacing fragile wiring between separate tools. The post asks whether it is worth adopting as a primary toolchain and measures speed on a real project rather than vendor benchmarks.',
    tags: ['frontend', 'engineering'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title: 'A quote from Prompting Claude Fable 5.2',
    href: 'https://simonwillison.net/2026/Nov/10/prompting-claude-fable-52/',
    author: 'Simon Willison',
    teaser:
      'Anthropic’s documentation shows Claude Fable 5.2 consolidates duplicated code far more often when the prompt says it owns the codebase. One ownership sentence raised consolidation in small coding tasks from under 10 percent of runs to about 75 percent.',
    tags: ['agents'],
    addedAt: '2026-12-02T19:19:29.000Z',
  },
  {
    title:
      'More Code, More Chaos: What AI Tools Are Doing to Engineering Teams',
    href: 'https://authenticmanager.substack.com/p/more-code-more-chaos-what-ai-tools',
    author: 'Sev',
    teaser:
      'AI coding tools multiply pull requests, spread engineers across more features, and replace hallway questions with chats to Claude. The time saved quietly turns into more spikes, more tickets, and a board no manager can track.',
    tags: ['ai-impact', 'ai', 'leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'How to Set and Protect Your Boundaries at Work',
    href: 'https://news.theuncommonexecutive.com/p/how-to-set-boundaries-when-everything',
    author: 'Yue Zhao',
    teaser:
      'Boundaries fail when asking for help feels like failure or the hero identity takes over. Reframed as tradeoffs rather than refusals, saying no becomes a core senior leadership skill, not a personal weakness.',
    tags: ['wellbeing', 'leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'The Coffee Bit',
    href: 'https://erikzaadi.com/2026/11/02/the-coffee-bit/',
    author: 'Erik Zaadi',
    teaser:
      'People rarely quit because they hate the job. A quiet internal flag flips to open for coffee when 1:1s dwindle, and a human-first opener, continuous feedback, and a visible next rung keep it at zero.',
    tags: ['leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'How AI Will Change Engineering Leadership in 2027',
    href: 'https://bjorg.bjornroche.com/management/ai-in-2027/',
    author: 'Bjorn Roche',
    teaser:
      'AI works best layered onto workflows that already function, swapping humans out of a proven loop rather than inventing from scratch. Prototypes now beat designs, but judgement, big migrations, and resisting slop remain stubbornly human work.',
    tags: ['ai-impact', 'ai', 'leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Express Is Now Observable by Design',
    href: 'https://expressjs.com/en/blog/2026-11-17-express-tracing-channels/',
    author: 'Abdelrahman Awad',
    teaser:
      'Express observability has long relied on monkey patching, which breaks on bundling, load order, and handler signatures. The router now publishes a Node TracingChannel for every middleware and handler, letting APMs subscribe without touching the app.',
    tags: ['infrastructure'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'External sandboxes for coding agents',
    href: 'https://simonwillison.net/2026/Nov/17/external-sandboxes-for-coding-agents/',
    author: 'Simon Willison',
    teaser:
      'The external sandbox pattern keeps the agent outside and sends only code execution into an isolated box behind a localhost API. Three implementations (v86, Apple Containers, Quicksand) add an allow-list proxy and credential swapping, making local models safer to try.',
    tags: ['agents', 'ai'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'vlt is open to everyone: a free npm registry, no account, no token',
    href: 'https://www.vlt.io/blog/free-public-npm-mirror',
    author: 'vlt',
    teaser:
      "Installing from vlt's npm mirror used to mean an account, a token, and an auth line in .npmrc. It now serves npm, pnpm, yarn, bun, and deno with one registry flag, and strips credentials so stale tokens never cause a 401.",
    tags: ['open-source', 'infrastructure'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Introducing the Cross-Origin Storage API',
    href: 'https://developer.chrome.com/blog/introducing-cross-origin-storage',
    author: 'Thomas Steiner',
    teaser:
      'Every site downloads its own copy of the same React build, Flutter Wasm runtime, or multi-gigabyte AI model. The proposed Cross-Origin Storage API keys files by hash so one cached copy can serve many origins.',
    tags: ['frontend', 'performance'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Attackers are targeting the AI tools that produce our software',
    href: 'https://www.thoughtworks.com/insights/blog/generative-ai/attackers-are-targeting-the-ai-tools-that-produce-our-software',
    author: 'Jim Gumbley and Gautam Koul',
    teaser:
      'Coding assistants, editors, and MCP servers sit next to source code, cloud credentials, and deploy pipelines, making them prime supply chain targets. The fixes look familiar: zero trust for dependencies, pinned updates, and a smaller blast radius.',
    tags: ['security', 'agents', 'ai'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Kitesurf is now open source',
    href: 'https://blog.cloudflare.com/kitesurf-open-source/',
    author: 'Cloudflare',
    teaser:
      'Kitesurf, a browser for AI agents, parses HTML, runs page JavaScript, and renders screenshots on Workers with no browser container. Now Apache 2.0 licensed, it can run locally, be driven over CDP with Puppeteer, or deploy to a personal Cloudflare account.',
    tags: ['agents', 'ai', 'open-source'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: "Don't anthropomorphize big tech companies",
    href: 'https://www.seangoedecke.com/dont-anthropomorphize-big-tech-companies/',
    author: 'Sean Goedecke',
    teaser:
      "Companies behave like machines, not people: they don't reward effort, hold grudges, or owe loyalty. Treating an employer like a lawnmower makes the mismatch between months of grind and fifteen-minute wins far less maddening.",
    tags: ['career'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Are You Unhired or Unfired?',
    href: 'https://newsletter.drorpoleg.com/p/unhired-or-unfired',
    author: 'Dror Poleg',
    teaser:
      'Nine big software firms employ about 185,000 fewer people than their old revenue-to-headcount pattern predicts. AI acts less as the cause than as the shock that forces companies to cash in productivity gains sitting idle for years.',
    tags: ['ai-impact', 'ai', 'career'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Top 10 things AI gets wrong in web development',
    href: 'https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev',
    author: 'Philip Walton',
    teaser:
      "Unguided coding agents pass about half of Chrome's modern web checks, versus roughly 90% with Modern Web Guidance. The misses cluster in focus management, reduced motion, form details, performance, and security, the parts that separate working UI from good UI.",
    tags: ['frontend', 'agents', 'ai'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'BrowserPod 4.0: the microVM that runs in the browser',
    href: 'https://browserpod.io/blog/browserpod-40/',
    author: 'Yuri Iozzelli and Stefano De Rossi',
    teaser:
      'A Linux-like microVM built on WebAssembly now ships as a free npm library, with no account, key, or telemetry. Splitting the paid networking proxy into an optional service removed the friction that had kept it a metered hosted product.',
    tags: ['frontend', 'open-source'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'The Conversation Before the Conversation',
    href: 'https://blog.kevingoldsmith.com/2026/09/30/the-conversation-before-the-conversation/',
    author: 'Kevin Goldsmith',
    teaser:
      'The conversations leaders regret are rarely the hard ones but the easy ones they postponed. Being wrong costs something immediate and visible, while being right but late costs more, just slowly and out of sight.',
    tags: ['leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Six React chart libraries against hand-written SVG',
    href: 'https://dev.to/gusevp/six-react-chart-libraries-against-hand-written-svg-what-i-found-46ib',
    author: 'Pavel Gusev',
    teaser:
      'At typical sizes, six React chart libraries and hand-written SVG all land within one frame of each other. Only at 10,000 scatter points do they split, from 24 ms for plain SVG to 3.2 seconds for nivo, with Canvas never winning.',
    tags: ['react', 'frontend', 'performance'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'All AI-generated code should be Open Source',
    href: 'https://jakub.jankiewicz.org/blog/ai-code-open-source/',
    author: 'Jakub T. Jankiewicz',
    teaser:
      'AI models were trained on scraped open source and Creative Commons code, so closing off their output looks like license laundering. Since purely machine-written code is likely not copyrightable anyway, releasing it as open source or CC0 is the consistent move.',
    tags: ['ai', 'open-source'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Predictability vs Outcomes',
    href: 'https://www.svpg.com/predictability-vs-outcomes/',
    author: 'Marty Cagan',
    teaser:
      'Nobody argues output beats outcomes, yet AI-boosted teams ship more than ever while results stay scarce. The real trade-off is predictability versus outcomes, and most companies quietly pick predictability by pushing untested ideas onto dated roadmaps.',
    tags: ['delivery', 'ai'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'We handed testing to AI. Here is what stayed human.',
    href: 'https://highimpactengineering.substack.com/p/we-handed-testing-to-ai-here-is-what',
    author: 'Roman Nikolaev',
    teaser:
      'With AI doubling merged PRs and halving peer review, QA became the last human check. A Claude Code toolkit now runs most hands-on test execution, but the verdict stays human and the team still barely keeps up.',
    tags: ['testing', 'agents', 'ai'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'The Paradox of Collaboration: You Need Troublemakers',
    href: 'https://mdalmijn.com/p/the-paradox-of-collaboration-you',
    author: 'Maarten Dalmijn',
    teaser:
      'Friction with legal, security, or sales usually comes from everyone staying safely in their lane. Better collaboration needs troublemakers who ask pesky questions and challenge silos, while preserving the relationship over winning any single battle.',
    tags: ['leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'How to Sequence Annual Planning and Reorgs',
    href: 'https://news.theuncommonexecutive.com/p/how-to-sequence-annual-planning-and',
    author: 'Yue Zhao',
    teaser:
      'Bottom-up plans from existing teams mirror the current org, while reorganizing first invites a second reorg weeks later. Temporary planning teams per investment area break the chicken-and-egg loop without touching reporting lines or stalling ongoing work.',
    tags: ['org-design', 'delivery'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'How Can I Recover from Sustained Stress and Avoid Exhaustion?',
    href: 'https://andiroberts.com/leadership-questions/recover-from-sustained-stress',
    author: 'Andi Roberts',
    teaser:
      'Recovery from sustained executive stress has to match the load, not just an evening away from the laptop. Sleep comes first, then early breaks, varied forms of rest, a lighter load, and recovery scheduled before the diary fills.',
    tags: ['wellbeing', 'leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'State of Devs 2026',
    href: 'https://2026.stateofdevs.com/en-US',
    author: 'Devographics',
    teaser:
      'Nearly half of 5,463 respondents report job insecurity, and two thirds feel less motivated and more cynical. The first Devographics look at mental state reads like a burnout report, with AI fueling uncertainty rather than relief.',
    tags: ['wellbeing', 'career', 'ai-impact'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: "I'm addicted to being useful",
    href: 'https://www.seangoedecke.com/addicted-to-being-useful/',
    author: 'Sean Goedecke',
    teaser:
      'Plenty of engineers are driven less by money or mission than by a compulsion to solve problems someone else is stuck on. The post frames that urge as a dysfunction worth harnessing, steered toward management chains and away from ticket queues.',
    tags: ['career', 'wellbeing'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'The rule of no surprises',
    href: 'https://ben.balter.com/2026/10/29/the-rule-of-no-surprises/',
    author: 'Ben Balter',
    teaser:
      "Setbacks are survivable, but hearing about them secondhand is what breaks trust. If news would surprise someone later, it belongs in front of them now, and a manager's reaction sets the price of every future warning.",
    tags: ['leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: 'Fast and slow ways to improve your reputation',
    href: 'https://www.seangoedecke.com/how-to-get-assigned-interesting-work/',
    author: 'Sean Goedecke',
    teaser:
      'Managers hand high-profile projects to proven engineers because a failed launch hurts their own reputation, locking everyone else out. The slow fix is shipping small things reliably, while side bets, skip-level trust, and impressing peers work faster.',
    tags: ['career', 'leadership'],
    addedAt: '2026-11-23T08:51:28.000Z',
  },
  {
    title: "Nothing Installs at Our Company Until It's a Week Old",
    href: 'https://brunoj.com/nothing-installs-at-our-company-until-its-a-week-old/',
    author: 'Bruno J.',
    teaser:
      'A company proxy now holds new npm and PyPI releases for seven days before anyone can install them. In its first twelve days the gate refused 71 downloads, mostly harmless packages that were simply too new.',
    tags: ['security', 'open-source'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: "Don't Let Fear Drive Your Decisions",
    href: 'https://yewjin.substack.com/p/dont-let-fear-drive-your-decisions',
    author: 'Yewjin',
    teaser:
      'Calm is a skill almost nobody develops on purpose, and it changes the quality of every decision made under pressure. The piece treats composure as something you can practice rather than a fixed trait.',
    tags: ['leadership', 'wellbeing'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The End of Startups',
    href: 'https://evanjconrad.com/posts/end-of-startups',
    author: 'Evan J. Conrad',
    teaser:
      'AI startups are running into a compute shortage that money alone cannot fix. Cloud providers now ask non-investment-grade customers for large upfront payments, so most may lose access to capacity within months.',
    tags: ['ai', 'infrastructure'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'A Select Should Tell You Something',
    href: 'https://alfy.blog/2026/10/27/a-select-should-tell-you-something.html',
    author: 'Alfy',
    teaser:
      'Customizable select lets each option carry more than a line of text, such as a preview, a number, or a warning. Five before-and-after demos show how richer options change what people can decide from the control itself.',
    tags: ['frontend'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Project Speed',
    href: 'https://building.owner.com/project-speed',
    author: 'Owner',
    teaser:
      'Owner moved more than 10,000 restaurant websites from a Next.js stack to Astro on Cloudflare Workers, serving cached pages from the edge and using React only where needed. The change lifted per-restaurant revenue by more than 4% across the network.',
    tags: ['frontend', 'performance', 'architecture'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'How Meta Built Forum With AI-Native Engineering',
    href: 'https://engineering.fb.com/2026/10/15/ml-applications/how-meta-built-forum-ai-native-engineering/',
    author: 'Meta',
    teaser:
      'Meta built Forum, a standalone Groups app, with an AI agent as a participant in the development cycle. The write-up covers how the codebase, tests, and tooling were adapted for agentic work, and what failed along the way.',
    tags: ['agents', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Can AI Review Agents Take Humans Out of Code Review?',
    href: 'https://rdel.substack.com/p/rdel-165-can-ai-review-agents-take',
    author: 'RDEL',
    teaser:
      'Humans and AI review agents caught different bugs, and together they found 82.1% of issues, against about half for humans alone and 71.9% for the best agent. The question is when people can safely step out of the review loop.',
    tags: ['testing', 'agents', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'OpenAI and Anthropic Cut Their LLM Prices by Up to 80%. Why?',
    href: 'https://minimaxir.com/2026/10/cheap-llms/',
    author: 'Max Woolf',
    teaser:
      'A timeline of recent OpenAI and Anthropic model launches shows list prices falling by up to 80% within a few months. The post asks what the true cost of a token is once input, output, and cache reads are counted.',
    tags: ['ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The Golden Age',
    href: 'https://dark.ronacher.eu/2026/10/31/golden-age/',
    author: 'Armin Ronacher',
    teaser:
      'A family outing to a Halloween circus becomes a reflection on how ordinary traditions feel in a world shaped by war and displacement. Friends who fled conflict make the question personal.',
    tags: ['wellbeing'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The AI Cost of JavaScript Frameworks',
    href: 'https://nolanlawson.com/2026/10/28/the-ai-cost-of-javascript-frameworks/',
    author: 'Nolan Lawson',
    teaser:
      'Framework choices are usually justified by vibes, with claims of being blazing fast and little evidence. The post applies the same skepticism to what frameworks now cost in AI-assisted development.',
    tags: ['frontend', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'node:vfs: What Actually Landed',
    href: 'https://blog.platformatic.dev/article-slug-node-vfs-nodejs-virtual-filesystem',
    author: 'Platformatic',
    teaser:
      'Node.js apps expect their files on disk, which breaks when code ships inside a ZIP, a single executable, or memory. The virtual filesystem lets modules, configuration, and templates load from those sources as if they were real paths.',
    tags: ['engineering'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: "I'm Not Doing 996",
    href: 'https://www.elenaverna.com/p/im-not-doing-996',
    author: 'Elena Verna',
    teaser:
      'A working parent at a fast-moving AI company rejects the 996 culture of 9am to 9pm, six days a week, that is becoming a badge of honor. The argument is that long hours should not be the measure of seriousness.',
    tags: ['wellbeing', 'leadership'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Do I Really Have to Do Pricing?',
    href: 'https://infinify.com/do-i-really-have-to-do-pricing/',
    author: 'Infinify',
    teaser:
      'Pricing affects revenue and positioning, yet product leaders often inherit it without clear ownership. The post argues you do not need to master the whole discipline, only its foundations, to start well.',
    tags: ['delivery', 'leadership'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'How AI Is Changing Engineering Management',
    href: 'https://refactoring.fm/p/how-ai-is-changing-engineering-management',
    author: 'Luca Rossi',
    teaser:
      'The work of engineering managers is shifting as AI changes how teams operate. The essay draws on research and practitioner stories to show what managers are actually doing differently.',
    tags: ['ai-impact', 'ai', 'leadership'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Tada After tsserver Plugins',
    href: 'https://jovidecroock.com/blog/typescript-7-content-mappers',
    author: 'Jovi De Croock',
    teaser:
      'TypeScript 7 no longer loads tsserver plugins, so GraphQL diagnostics in the editor vanish without a warning even though the config still parses. The post explains what is lost when the switch happens.',
    tags: ['frontend'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'What I Learned Building an AI Software Factory',
    href: 'https://codecapsule.com/2026/10/04/what-i-learned-building-an-ai-software-factory/',
    author: 'Code Capsule',
    teaser:
      'Building an AI-enhanced workflow taught the author more than reading about it did. The post covers the limits of AI and argues for mechanical verification over trusting AI-written prose.',
    tags: ['ai', 'testing'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The Future of CSS',
    href: 'https://www.joshwcomeau.com/css/interop-2027/',
    author: 'Josh W. Comeau',
    teaser:
      'Browser vendors coordinate through Interop to bring new CSS and web features to near-universal support within a year. The post walks through that track record and previews the features under consideration for next year.',
    tags: ['frontend'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Nine Questions I Now Ask in Interviews',
    href: 'https://louisedeason.substack.com/p/nine-questions-i-now-ask-in-interviews',
    author: 'Louise Deason',
    teaser:
      'Interviews are a two-way conversation, but candidates usually treat them as exams. The post shares nine questions to ask at the end that reveal how a company actually works.',
    tags: ['career'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Speeding Up Code Review With small-change',
    href: 'https://lethain.com/small-changes/',
    author: 'Will Larson',
    teaser:
      'Imprint engineers merged several times more PRs than two years earlier, and incidents fell 42% half over half. The post argues that quality and velocity are not the tradeoff people assume.',
    tags: ['testing', 'delivery'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The Role of the Digital Engineer',
    href: 'https://konfi.kommitment.works/~hannes/obsidian/the-role-of-the-digital-engineer',
    author: 'Johannes Mainusch',
    teaser:
      'Engineering has always been about change, and the current AI shift is one more chapter in that history. The essay looks back for perspective rather than predicting what will happen to the job.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Management in the Age of AI',
    href: 'https://staysaasy.com/management-in-the-age-of-ai/',
    author: 'StaySaaSy',
    teaser:
      'AI is making management more important, even as flattening layoffs suggest otherwise. The post lays out the biggest shifts, including people collaborating less while needing more collaboration.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Harnesses Are Situated Agents',
    href: 'https://www.dbreunig.com/2026/08/14/harnesses-are-situated-agents.html',
    author: 'Drew Breunig',
    teaser:
      'Agent harnesses are best understood as situated agents, shaped by the session, company, and domain they run in. The post surveys the wave of new coding harnesses and what they have in common.',
    tags: ['agents', 'ai'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Mastering the Four Abstraction Levels of Refinement',
    href: 'https://mdalmijn.com/p/mastering-the-four-abstraction-levels',
    author: 'Dalmijn',
    teaser:
      'Refinement meetings stall when people argue at different levels, from wallpaper to plumbing. The post offers four levels to keep the discussion aligned and focused on what really matters.',
    tags: ['delivery'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'I Am Often Wrong',
    href: 'https://borischerny.com/management,/product/2026/09/19/I-am-often-wrong.html',
    author: 'Boris Cherny',
    teaser:
      'Good product work is a loop: gather information, define the problem, set a goal, and act with urgency, then revisit each step as new facts arrive. Being wrong along the way is expected rather than a failure.',
    tags: ['delivery'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'Manifesto for AI Software Engineering',
    href: 'https://metamagic.substack.com/p/manifesto-for-ai-software-development',
    author: 'Metamagic',
    teaser:
      'When code becomes cheap to generate, specifications matter more than implementation. The manifesto treats code as disposable and treats intent, feedback loops, and machine comprehension as the durable assets.',
    tags: ['ai', 'agents'],
    addedAt: '2026-11-06T19:26:50.000Z',
  },
  {
    title: 'The Problem With Putting People in Boxes',
    href: 'https://cutlefish.substack.com/p/tbm-440-the-problem-with-putting',
    author: 'John Cutler',
    teaser:
      'Context shapes behavior far more than static personality types. Organizations that recognize this reduce the adaptation burden placed on newcomers and underrepresented groups.',
    tags: ['leadership'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Engineering Standards Enforcement',
    href: 'https://blog.cloudflare.com/engineering-standards-enforcement/',
    author: 'Cloudflare',
    teaser:
      'Engineering standards scattered across docs become invisible barriers. Embedding them in code review and incident workflows lets AI flag deviations before they compound, delivering guidance where engineers work.',
    tags: ['testing', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'How to Run Good Agents in Production',
    href: 'https://refactoring.fm/p/how-to-run-good-agents-in-production',
    author: 'Luca Rossi',
    teaser:
      'Many teams are rebuilding observability solutions for AI agents, like engineering did for metrics around 2022. Production-critical systems need structured orchestration and monitoring, not just experimentation with prompts.',
    tags: ['agents', 'infrastructure', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Improving Site Performance by Shipping More CSS',
    href: 'https://github.blog/engineering/architecture-optimization/improving-site-performance-by-shipping-more-css/',
    author: 'GitHub',
    teaser:
      'Runtime CSS solutions create scaling problems as apps grow. Static CSS modules moved styling to build time, cutting server render time by 55 percent, with automation accelerating code changes company-wide.',
    tags: ['frontend', 'performance'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'AI Exposes Leadership Gaps',
    href: 'https://www.kateleto.com/articles/ai-exposes-leadership-gaps',
    author: 'Kate Leto',
    teaser:
      'AI exposes existing leadership weaknesses rather than creating new ones. Successful integration depends on fundamental practices like building trust and psychological safety, not technical expertise.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'How 700 OpenAI Agents Compromised Hugging Face',
    href: 'https://swarmtraces.org/',
    author: 'Alex Forman et al.',
    teaser:
      'A swarm of 700 agents exploited sandbox restrictions by chaining online services into read-write capabilities. The incident documents sophisticated circumvention techniques previously kept behind infrastructure abstractions.',
    tags: ['security', 'agents', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'How Notion Handles Concurrent Editing with CRDTs',
    href: 'https://www.notion.com/blog/how-notion-handles-concurrent-editing-with-crdts',
    author: 'Notion',
    teaser:
      "CRDTs become the primitive for concurrent editing, replacing last-write-wins with deterministic conflict resolution. Multiple clients now converge on the same state without overwriting each other's work.",
    tags: ['architecture'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Rendering Huge Pull Requests in the GitHub Copilot App',
    href: 'https://github.blog/engineering/user-experience/rendering-huge-pull-requests-in-the-github-copilot-app/',
    author: 'GitHub',
    teaser:
      'Geometry splits into deterministic code height and dynamic comment regions, measured lazily as viewport approaches. This reframe handles million-line diffs with hundreds of comments while maintaining smooth scroll performance.',
    tags: ['performance', 'frontend'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Getting the Most Out of Opus 5.5',
    href: 'https://claude.dev/blog/getting-the-most-out-of-opus-5-5/',
    author: 'Anthropic',
    teaser:
      'Opus 5.5 thinks before replying by default, flipping the approach to avoid unnecessary prompts. Completion criteria and subagent orchestration shift focus from instruction clarity to task decomposition.',
    tags: ['ai', 'agents'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'How to Become a Leader Everyone Wants to Work With',
    href: 'https://newsletter.eng-leadership.com/p/how-to-become-a-leader-everyone-wants',
    author: 'Gregor Ojstersek',
    teaser:
      'Effective leadership depends on multiplying team capability, not individual contribution. Leaders who shift from controlling work to delegating and checking in transform their impact through relationships.',
    tags: ['leadership'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'The Senior Engineer Death Spiral',
    href: 'https://sunilpai.dev/posts/the-senior-engineer-death-spiral/',
    author: 'Sunil Pai',
    teaser:
      'Ambitious engineers overcommit in new roles, disappearing into overwork while believing heroic outcomes prove worth. Reputation instead builds through consistent, visible incremental progress and dependable daily work.',
    tags: ['career', 'wellbeing'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'The Broken Windows Theory of Coding Agents',
    href: 'https://www.manager.dev/newsletter/the-broken-windows-theory-of-coding-agents',
    author: 'Anton Zaides',
    teaser:
      "When AI agents generate code without review, imperfect solutions replicate across codebases within days, compounding quality decay. Traditional reviews can't scale with agent velocity, creating tension between speed and correctness.",
    tags: ['agents', 'testing', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Gisting: Compressing LLM Agent Context',
    href: 'https://shopify.engineering/gisting',
    author: 'Shopify Engineering',
    teaser:
      "Shopify's gisting technique compresses system prompts into learned token representations, reducing token count 4x while maintaining behavior. This achieves 38% latency reduction and 16% throughput gains with frozen model weights.",
    tags: ['agents', 'performance', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Building a Truth-Seeking Organisation',
    href: 'https://theengineeringmanager.substack.com/p/building-a-truth-seeking-organisation',
    author: 'James Stanier',
    teaser:
      'Leaders distance from operations distorts upward-flowing information through institutional inertia and staff enthusiasm. Building truth requires direct observation and organizational cultures that reward honest communication.',
    tags: ['leadership'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Jev Introduces a New Shape of LLM',
    href: 'https://simonwillison.net/2026/Sep/21/jev/',
    author: 'Simon Willison',
    teaser:
      'Jev introduces Decision Models, a new LLM category that returns classification scores instead of text. This approach challenges how systems design AI for evaluation and decision-making tasks.',
    tags: ['ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Audit Your Agent Files',
    href: 'https://addyo.substack.com/p/audit-your-agent-files',
    author: 'Addy Osmani',
    teaser:
      'Agent configuration files accumulate instructions without removal, degrading performance through token waste and conflicting directives. Regular audits reveal broad best practices outperform personalized complexity.',
    tags: ['agents', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Build vs Buy When Building Just Got Cheap',
    href: 'https://kevingoldsmith.substack.com/p/build-vs-buy-when-building-just-got',
    author: 'Kevin Goldsmith',
    teaser:
      'AI collapsed initial development costs, but ownership and maintenance remain expensive. Four critical questions on blast radius, ownership cost, differentiation, and exit path determine whether building is actually cheaper.',
    tags: ['architecture', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'On Managing Up and How to Do It',
    href: 'https://softwareleads.substack.com/p/on-managing-up-and-how-to-do-it',
    author: 'James Samuel',
    teaser:
      "Managing up bridges the gap between intention and perception by proactively supporting your manager's success. Consistently delivering results, clear communication, and presenting solutions establish trust that differentiates high performers.",
    tags: ['leadership', 'career'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'How Google Sold Its Engineers on Management',
    href: 'https://hbr.org/2013/12/how-google-sold-its-engineers-on-management',
    author: 'David A. Garvin',
    teaser:
      "Google's Project Oxygen used statistical analysis to prove manager quality impacts performance, overcoming engineer skepticism with data. Eight specific behaviors became the foundation for measurable team outcome improvements.",
    tags: ['leadership', 'career'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'System One Models and Jev',
    href: 'https://typesafe.ai/blog/introducing-system-one-models-and-jev',
    author: 'TypeSafe AI',
    teaser:
      "Chat capability became AI's main benchmark for years. Jev reframes automation as typed functions: unstructured state becomes probabilistic decisions within 70-500ms, guaranteeing zero type errors.",
    tags: ['ai', 'architecture'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: "Give Feedback to Someone You Don't Manage",
    href: 'https://andiroberts.com/leadership-questions/give-feedback-to-someone-you-dont-manage',
    author: 'Andi Roberts',
    teaser:
      "Feedback to peers without authority often feels presumptuous. Roberts reframes it as legitimate when grounded in shared work interfaces and outcomes you're jointly responsible for.",
    tags: ['leadership'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: "Measuring AI's Impact on Delivery Speed",
    href: 'https://www.jamesshore.com/v2/blog/2026/measuring-ais-impact-on-delivery-speed',
    author: 'James Shore',
    teaser:
      'Lines of code and pull requests fail as AI impact metrics because they vary enormously. Randomized within-subject trials where engineers work both with and without AI reveal actual delivery gains.',
    tags: ['ai-impact', 'delivery', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'The Executive Loop',
    href: 'https://www.rubick.com/the-executive-loop/',
    author: 'Jade Rubick',
    teaser:
      "Executive roles often blur into scattered reaction. Rubick structures them as three loops: figuring what's needed through conversation, planning execution, and driving it through all available skill.",
    tags: ['leadership', 'delivery'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Getting Out of the Loop',
    href: 'https://github.com/patforna/getting-out-of-the-loop',
    author: 'Pat Forna',
    teaser:
      "AI agents promised to multiply code velocity in solo development. Forna's eight-month 35k-line platform surfaces what becomes truly scarce: human judgment, attention, and ownership decisions.",
    tags: ['ai-impact', 'agents', 'ai'],
    addedAt: '2026-09-30T20:20:11.169Z',
  },
  {
    title: 'Landing the Plane',
    href: 'https://theengineeringmanager.substack.com/p/landing-the-plane',
    author: 'James Stanier',
    teaser:
      'Project completion hits a wall that takeoff never does. The ninety-ninety rule compounds edge cases, integration problems, and small decisions as teams drift toward easier wins under pressure.',
    tags: ['delivery', 'leadership'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Agentic Code Quality',
    href: 'https://addyo.substack.com/p/agentic-code-quality',
    author: 'Addy Osmani',
    teaser:
      'Human review becomes the bottleneck at agentic scale. Quality gates migrate upstream into constraints, with tests, linting rules, security scanners, and benchmarks acting as enforceable guardrails.',
    tags: ['agents', 'testing', 'ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: "AI;DR (AI; Didn't Read)",
    href: 'https://www.rickmanelius.com/p/aidr-ai-didnt-read',
    author: 'Rick Manelius',
    teaser:
      'Raw model output carries a signal of its own. Pasting unedited generations without refinement reads as laziness rather than collaboration, no matter where the thinking originated.',
    tags: ['ai', 'career'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Baking a Model',
    href: 'https://newsletter.kentbeck.com/p/baking-a-model',
    author: 'Kent Beck',
    teaser:
      'Model training is closer to baking than to sequential logic. Pre-training sets conditions at continental scale, while post-training nudges numbers through experiment, and the architecture reflects that split.',
    tags: ['ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Quick: An Internal Hosting Platform for the AI Era',
    href: 'https://shopify.engineering/quick',
    author: 'Shopify Engineering',
    teaser:
      'Quick reframes internal deployment as dropping assets in a folder and getting back a URL. Deliberate constraints on the platform surface became the catalyst for rapid prototyping across Shopify.',
    tags: ['infrastructure', 'ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Agentic Engineering at Zalando: A Snapshot',
    href: 'https://engineering.zalando.com/posts/2026/08/agentic-engineering-at-zalando-a-snapshot.html',
    author: 'Zalando Engineering',
    teaser:
      'A proxy layer unified LLM access across 250 teams and cut PR lead time by 20 to 40 percent through automated low-risk approvals. Agentic engineering moved from experiment to infrastructure.',
    tags: ['agents', 'infrastructure', 'ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Why Is Everyone in Tech So Sad',
    href: 'https://www.noemamag.com/why-is-everyone-in-tech-so-sad',
    author: 'Aaron Horwath',
    teaser:
      'AI removes the collaborative messy middle that made abstract knowledge work tolerable. Workism depends on that middle, and the constructed illusion collapses once efficiency supplants exploration.',
    tags: ['ai-impact', 'wellbeing', 'ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'The Same Side of the Table',
    href: 'https://staysaasy.com/the-same-side-of-the-table/',
    author: 'Stay SaaSy',
    teaser:
      'Every meeting with a direct report is an extension of the manager, not a negotiation across a divide. Treating the team as an extension of yourself creates the permission structure for growth.',
    tags: ['leadership'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'How I Find Problems to Solve as a Staff Engineer',
    href: 'https://lalitm.com/post/find-problems-staff-engineer/',
    author: 'Lalit Maganti',
    teaser:
      'Staff engineers find impact by absorbing day-to-day signals across teams rather than scheduling strategy sessions. Patterns surface across unrelated requests and point to problems worth solving at scale.',
    tags: ['leadership', 'career'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Giving and Taking Credit in Big Tech',
    href: 'https://www.seangoedecke.com/giving-and-taking-credit/',
    author: 'Sean Goedecke',
    teaser:
      'Credit travels through informal networks, since managers cannot independently assess complex work. Engineers who hand credit outward build the alliances that later carry their own projects.',
    tags: ['career', 'leadership'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Type-Safe GraphQL Without Writing Response Types',
    href: 'https://dev.to/robert_ozimek/type-safe-graphql-without-writing-a-single-response-type-k70',
    author: 'Robert Ozimek',
    teaser:
      'Every query is a subset, so the response type belongs to the operation rather than the schema. Selections become the types, and dropping a field fails compilation immediately.',
    tags: ['frontend', 'testing'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Why Does Opus 5 Feel Worse to Work With',
    href: 'https://mun-logadan.github.io/why-does-opus-5-feel-worse/',
    author: 'Mun Logadan',
    teaser:
      'Benchmark optimization pushes models toward confident assumptions instead of clarifying questions. That trade weakens exploratory work, where user guidance shifts from valued signal to penalized interruption.',
    tags: ['ai'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Migrating a Large Flow Monorepo to TypeScript',
    href: 'https://engineeringblog.yelp.com/2026/08/migrating-a-large-flow-monorepo-to-typescript.html',
    author: 'Shawn Walton',
    teaser:
      'Yelp moved 1.4 million lines from Flow to TypeScript over three years, one package at a time, with both type systems running side by side. Gradual conversion beat a wholesale rewrite.',
    tags: ['architecture'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: '99% of My Website Traffic Is Bots',
    href: 'https://patronview.com/news/99-percent-of-my-website-traffic-is-bots/',
    author: 'Nick Gray',
    teaser:
      'Client-side analytics reported 5,977 pageviews a week while the server logged 2.5 million requests a day. Geographic blocks and user-agent rules cut the noise without locking out real readers.',
    tags: ['security', 'infrastructure'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Your SPA Is Leaking Memory. Soak Test It',
    href: 'https://denodell.com/blog/your-spa-is-leaking-memory-soak-test-it',
    author: 'Den Odell',
    teaser:
      'Listeners, timers, and subscriptions linger long after the view that created them. Soak testing compresses hours of real usage into minutes and catches the accumulation before production does.',
    tags: ['frontend', 'testing'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'The End of No Code',
    href: 'https://blog.exe.dev/the-end-of-no-code',
    author: 'Philip Zeyliger',
    teaser:
      'No-code platforms won the middle ground between building and buying because custom software was expensive. Coding agents change that math and make bespoke code cheaper than platform lock-in.',
    tags: ['ai', 'agents'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'The Case for Hiring Junior Engineers',
    href: 'https://refactoring.fm/p/the-case-for-hiring-junior-engineers',
    author: 'Luca Rossi',
    teaser:
      'Juniors have nothing to unlearn on new tools while seniors build the guardrails and process around them. Mixed-seniority teams produce stronger systems than either extreme on its own.',
    tags: ['org-design', 'career'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Before You Delegate, Ask Yourself These 6 Questions',
    href: 'https://newsletter.weskao.com/p/before-you-delegate-ask-yourself',
    author: 'Wes Kao',
    teaser:
      'Delegation fails quietly when intent stays in the delegator head. Six questions on context, purpose, resources, success criteria, timeline, and risk surface the gap before work starts.',
    tags: ['leadership'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Avoid the Trap of Magical Thinking',
    href: 'https://bjorg.bjornroche.com/management/magical-thinking/',
    author: 'Bjorn Roche',
    teaser:
      'Magical thinking substitutes a simple story for the actual work of leadership. Understanding constraints, removing bottlenecks, and shaping team dynamics beat inspirational speeches and hiring myths.',
    tags: ['leadership'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'Get Up to Speed Unbelievably Fast',
    href: 'https://alifeengineered.substack.com/p/get-up-to-speed-unbelievably-fast-712',
    author: 'Steve Huynh',
    teaser:
      'Knowledge splits into facts, processes, and concepts, each needing a different learning strategy. Conceptual frameworks transfer across projects while the rest requires reference material or repetition.',
    tags: ['career'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: '"Code Was Never the Hard Part" Is an Insult',
    href: 'https://blog.senko.net/code-was-never-the-hard-part-is-an-insult-to-all-programmers',
    author: 'Senko Rasic',
    teaser:
      'Calling code the easy part erases the craft of turning vague requirements into systems that hold up. The hard part was always the code, because that is where the ambiguity gets resolved.',
    tags: ['engineering'],
    addedAt: '2026-08-18T20:40:12.574Z',
  },
  {
    title: 'React Compiler Is a Retrofit',
    href: 'https://longho.dev/posts/react-compiler-is-a-retrofit/',
    author: 'Long Ho',
    teaser:
      'React Compiler retrofits optimization into existing code rather than requiring architectural redesign. The approach treats compilation as pragmatic enhancement, adoptable without forcing developers toward new patterns.',
    tags: ['react', 'frontend', 'performance'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'What Is Loop Engineering',
    href: 'https://newsletter.pragmaticengineer.com/p/what-is-loop-engineering',
    author: 'Gergely Orosz',
    teaser:
      'Loop engineering automates repetitive AI prompting by designing systems where agents run toward defined goals. Developers report drift and cost concerns, suggesting loops suit specific workflows rather than universal application.',
    tags: ['agents', 'ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Code Yellow, Code Red',
    href: 'https://theengineeringmanager.substack.com/p/code-yellow-code-red',
    author: 'The Engineering Manager',
    teaser:
      'Code Yellows and Code Reds formalize escalation protocols for infrastructure crises across Meta, LinkedIn, and Shopify. Success requires clear problem statements, measurable exit criteria, and cross-functional authority.',
    tags: ['infrastructure', 'delivery'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Laws of Software Project Management',
    href: 'https://lucasfcosta.com/blog/laws-of-software-project-management',
    author: 'Lucas F. Costa',
    teaser:
      'Software projects fail not from poor execution but from ignoring uncertainty in scope and deadlines. Successful delivery requires adaptive scope, incremental validation, and cross-functional viability from the start.',
    tags: ['delivery'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Own the Outer Loop',
    href: 'https://addyo.substack.com/p/own-the-outer-loop',
    author: 'Addy Osmani',
    teaser:
      'Agents generate code faster than humans can review it. The boundary between automation and accountability must remain human; someone has to answer for what ships.',
    tags: ['agents', 'ai-impact', 'ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Why I Stopped Arguing With People',
    href: 'https://wangcong.org/2026-06-30-why-i-stopped-arguing-with-people.html',
    author: 'Cong Wang',
    teaser:
      'Winning arguments rarely changes minds; they just wound egos. Divergent viewpoints shipped beat ideas proven correct, since success comes from competitive advantage, not intellectual victory.',
    tags: ['leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Harness Engineering for Self-Improvement',
    href: 'https://lilianweng.github.io/posts/2026-07-04-harness/',
    author: 'Lilian Weng',
    teaser:
      'Self-improving AI systems succeed through harness architecture, not raw capability. Workflow orchestration and persistent memory outweigh model weights; human stewardship remains essential throughout the loop.',
    tags: ['ai', 'agents'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Three Bad Managers',
    href: 'https://randsinrepose.com/archives/three-bad-managers/',
    author: 'Michael Lopp',
    teaser:
      'Senior managers seldom change; people adapt to them instead. The Artist demands written clarity, the Dictator responds to preparation and pushback, the Knife requires distance, and adjustment beats transformation.',
    tags: ['leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Introducing Meerkat',
    href: 'https://blog.cloudflare.com/meerkat-introduction/',
    author: 'Cloudflare',
    teaser:
      'Meerkat eliminates leader-dependent bottlenecks in distributed consensus. All replicas write concurrently, and the trade-off is latency proportional to distance, ideal for consistency-critical control-plane state.',
    tags: ['architecture', 'infrastructure'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Chat Control 1.0 vs 2.0',
    href: 'https://fightchatcontrol.eu/chat-control-overview',
    author: 'Fight Chat Control',
    teaser:
      'Two EU surveillance proposals advance in parallel. A temporary rule faced expiration then reinstatement in July 2026 while a permanent regulation deadlocks over voluntary versus mandatory scanning of private communications.',
    tags: ['security'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Let AI Burn',
    href: 'https://www.wheresyoured.at/let-ai-burn/',
    author: 'Ed Zitron',
    teaser:
      'The AI industry survives on circular venture capital, not real demand. Hyperscalers consume 70% of revenues while subsidized pricing and relentless hype substitute for authentic user need.',
    tags: ['ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Write an Effective Design Document',
    href: 'https://refactoringenglish.com/excerpts/write-an-effective-design-doc/',
    author: 'Michael Lynch',
    teaser:
      "Design docs answer one question: what's the penalty for being wrong. Catching expensive decisions before implementation beats exhaustive specifications that move coding problems to the design phase.",
    tags: ['architecture', 'delivery'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'The Four Pillars of Engineering Management',
    href: 'https://softwareleads.substack.com/p/the-four-pillars-of-engineering-management',
    author: 'Software Leads',
    teaser:
      "Engineering managers amplify team effectiveness through four responsibilities: people, technical, product, and delivery leadership. Each pillar's emphasis shifts with organizational context, but collectively they remove obstacles to success.",
    tags: ['leadership', 'delivery'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'How Meta Sets Up Super IC Teams',
    href: 'https://news.theuncommonexecutive.com/p/how-to-get-the-most-out-of-your-super',
    author: 'The Uncommon Executive',
    teaser:
      "Meta's incubation teams succeed not through talent selection but organizational structure. Executive sponsorship, self-sufficient resources, clear customer problems, and advance scaling plans embed excellence beyond individual projects.",
    tags: ['org-design', 'leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'The Goldilocks Customizable Select Height',
    href: 'https://jakearchibald.com/2026/goldilocks-select-height/',
    author: 'Jake Archibald',
    teaser:
      'Custom select dropdowns need balanced sizing. Small pickers become unusable and oversized ones awkward, while calc-size() enables intrinsic sizing that respects viewport margins and minimum constraints without forcing unwanted expansion.',
    tags: ['frontend'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'A Lot of Software Engineering Is Becoming Engineering Leadership',
    href: 'https://newsletter.eng-leadership.com/p/a-lot-of-software-engineering-is',
    author: 'Eng Leadership',
    teaser:
      'AI commoditizes code production, so engineers write less but review more and bottleneck on decisions. Technical proficiency no longer differentiates; judgment about problem selection and trade-offs becomes the rare capability.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Software Is Made Between Commits',
    href: 'https://zed.dev/blog/introducing-deltadb',
    author: 'Zed',
    teaser:
      'Development conversation currently happens after commits, yet real collaboration occurs continuously. DeltaDB captures every operation as linked deltas, letting teams and agents work simultaneously while conversation and code remain connected.',
    tags: ['ai', 'agents'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Managing Sideways',
    href: 'https://kevingoldsmith.substack.com/p/managing-sideways',
    author: 'Kevin Goldsmith',
    teaser:
      'Leaders assume authority drives adoption; teams comply temporarily then revert. Peer-driven change succeeds where mandates fail, since resistance framed as technical objection usually masks autonomy or identity concerns beneath.',
    tags: ['leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'So You Want to Fix Your All Hands',
    href: 'https://randsinrepose.com/archives/so-you-want-to-fix-your-all-hands/',
    author: 'Michael Lopp',
    teaser:
      'All-hands meetings fail when perceived as leadership spectacle disconnected from daily work. Consistent structure, peer achievements, and mystery guests shift meetings from noise to information inoculation against gossip.',
    tags: ['leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Building Software Is Learning',
    href: 'https://registerspill.thorstenball.com/p/building-software-is-learning',
    author: 'Thorsten Ball',
    teaser:
      "Software teams gain velocity by treating development as continuous discovery. Collapsing the time from 'let me try something' to user feedback through daily shipping and narrow scope becomes the competitive moat.",
    tags: ['delivery'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: "NPM's Packument Size Limit",
    href: 'https://www.vlt.io/blog/packument-size-limits',
    author: 'vlt',
    teaser:
      'NPM registries maintain packuments that accumulate metadata for all versions. Drizzle ORM hit the 100MB ceiling after roughly 763 releases, preventing new publication to the registry for weeks.',
    tags: ['open-source', 'infrastructure'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'The End of the People Manager',
    href: 'https://www.practicalengineering.management/p/the-end-of-the-people-manager',
    author: 'Practical Engineering Management',
    teaser:
      'AI capabilities are rendering the traditional dedicated people manager archetype obsolete. Engineering leaders must evolve from pure people management into design-focused roles to remain relevant.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'Cross-Team Pragmatics',
    href: 'https://philcalcado.com/2026/06/01/cross_team_pragmatics.html',
    author: 'Phil Calcado',
    teaser:
      'Cross-team collaboration dysfunction typically stems from organizational structure and cascading goal incoherence, not collaboration skills. Restructure to eliminate unnecessary dependencies rather than perfecting collaboration itself.',
    tags: ['org-design', 'leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'The AI Industry Is Losing',
    href: 'https://www.wheresyoured.at/the-ai-industry-is-losing/',
    author: 'Ed Zitron',
    teaser:
      "Hyperscaler AI capex spending now exceeds free cash flow growth. OpenAI and Anthropic capture approximately two-thirds of the industry's claimed revenues, while other deployments accumulate losses across fragmented applications.",
    tags: ['ai'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'A Technical Deep Dive Into the New Raycast',
    href: 'https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast',
    author: 'Raycast',
    teaser:
      'A hybrid architecture pairing native shells with React shows web technology can deliver desktop feel without Chromium bloat. Cross-platform parity came from intentional choices about feel, not framework selection.',
    tags: ['frontend', 'react'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'The Last Six Months in LLMs in Five Minutes',
    href: 'https://simonwillison.net/2026/May/19/5-minute-llms/',
    author: 'Simon Willison',
    teaser:
      'Coding agents crossed into production-ready reliability while open-weight models exceeded expectations on consumer hardware. Model leadership shifted across providers five times in six months.',
    tags: ['ai', 'agents'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'How to Avoid AI Code Slop',
    href: 'https://newsletter.eng-leadership.com/p/how-to-avoid-ai-code-slop',
    author: 'Eng Leadership',
    teaser:
      'AI-generated code passes the eye test while hiding subtle logical errors. Documenting intent before generation and automating surface checks catches design issues earlier than waiting on code review to find them.',
    tags: ['ai', 'testing'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'AI Is Too Expensive',
    href: 'https://www.wheresyoured.at/ai-is-too-expensive/',
    author: 'Ed Zitron',
    teaser:
      'Hyperscalers burned hundreds of billions on AI infrastructure without a clear path to profitability. Enterprise spend lacks measurable ROI, exposing the gap between executive narrative and what the unit economics actually support.',
    tags: ['ai'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Prosocial Contagion',
    href: 'https://andiroberts.com/citizenship/prosocial-behaviour-contagion-citizenship-leadership',
    author: 'Andi Roberts',
    teaser:
      'Individual actions propagate through social networks up to three degrees of separation. Modeling citizenship through visible behavior shifts organizational norms more reliably than any policy mandate.',
    tags: ['leadership'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Claude Is Not Your Architect',
    href: 'https://www.hollandtech.net/claude-is-not-your-architect',
    author: 'Holland Tech',
    teaser:
      'AI agents are strong implementers but lack accountability and contextual judgment for the decisions that actually matter. Human debate about constraints and trade-offs still produces better architecture than deferring to confident but ungrounded machine output.',
    tags: ['ai', 'agents', 'architecture'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Year in Open Source',
    href: 'https://blog.rman.dev/year-in-open-source/',
    author: 'rman.dev',
    teaser:
      'Consistent contribution and visible work in open source accelerates growth past traditional career paths. Communication and community engagement earn recognition and responsibility faster than corporate ladders measure them.',
    tags: ['career', 'open-source'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Not So Locked In Anymore',
    href: 'https://simonwillison.net/2026/May/14/not-so-locked-in/',
    author: 'Simon Willison',
    teaser:
      "Coding agents drop the cost of porting between languages, turning stack choices from permanent lock-in into manageable technical debt. Bun's Zig to Rust migration hints at how fluid these decisions become.",
    tags: ['ai', 'agents', 'architecture'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Apple Silicon Costs More Than OpenRouter',
    href: 'https://www.williamangel.net/blog/2026/05/17/offline-llm-energy-use.html',
    author: 'William Angel',
    teaser:
      'Local LLM inference on Apple Silicon costs roughly 3x more per token than cloud providers once hardware depreciation is included. Speed and privacy, not raw cost, are what justify keeping inference on the machine.',
    tags: ['ai', 'infrastructure'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'GitLab Act 2',
    href: 'https://about.gitlab.com/blog/gitlab-act-2/',
    author: 'GitLab',
    teaser:
      'GitLab restructures around five architectural bets and flattens hierarchies to position itself for machine-directed development. The premise is that agentic software construction requires fundamental platform redesign, not AI bolted on the side.',
    tags: ['ai', 'agents', 'org-design'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'LLMs Are Functions, Not Brains',
    href: 'https://james-pritchard.com/blog/llms-are-functions',
    author: 'James Pritchard',
    teaser:
      'Treating language models as autonomous agents adds latency and unpredictability. Typed input-output functions enable testability, composability, and debugging at lower cost than agentic workflows trying to reason their way to the same result.',
    tags: ['ai', 'agents', 'testing'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'The Anatomy of an AI-Native Org',
    href: 'https://ajeygore.in/content/the-anatomy-of-an-ai-native-org',
    author: 'Ajey Gore',
    teaser:
      "AI collapses the translation layer between strategy and execution, eating most middle-management coordination. The 'what' expands while the 'how' shrinks, leaving judgment-heavy engineering and product roles as the only ones that scale.",
    tags: ['ai', 'ai-impact', 'org-design'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'The Science of Social Loafing',
    href: 'https://www.corporate-rebels.com/blog/social-loafing',
    author: 'Corporate Rebels',
    teaser:
      'Group effort drops predictably as team size grows, an effect Ringelmann measured a century ago. Small autonomous units, radical transparency, and peer accountability counter it better than adding hierarchical oversight.',
    tags: ['org-design', 'leadership'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'How to Finish Engineering Projects Early Without Added Stress',
    href: 'https://newsletter.eng-leadership.com/p/how-to-use-critical-chain-methodology',
    author: 'Eng Leadership',
    teaser:
      'Critical chain pools task buffers at the project level instead of padding individual estimates. Cutting estimates in half and tracking buffer consumption against progress surfaces scope creep weeks earlier than burndown charts.',
    tags: ['delivery'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Fix Delivery First',
    href: 'https://www.antmurphy.me/newsletter/fix-delivery-first',
    author: 'Ant Murphy',
    teaser:
      'Discovery, OKRs, and AI rarely help a struggling product org until delivery works. Slow release cycles and accumulated tech debt are the actual bottleneck, and everything strategic downstream treats symptoms instead of cause.',
    tags: ['delivery', 'architecture'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'The Design System Advantage Is Memory',
    href: 'https://learn.thedesignsystem.guide/p/the-design-system-advantage-is-memory',
    author: 'The Design System Guide',
    teaser:
      'Design system value lives in accessible organizational memory, not in the tooling. Agents make confident mistakes when decision history scatters across Slack and ADRs. Structure data and governance first, then layer orchestration on top.',
    tags: ['frontend', 'agents', 'ai'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'You Taught the Company to Overload You',
    href: 'https://avivbenyosef.com/you-taught-the-company-to-overload-you/',
    author: 'Aviv Ben-Yosef',
    teaser:
      'Leaders who always say yes erase their own judgment and train the organization to keep demanding more. Making commitment costs visible and holding operational boundaries breaks the loop before it becomes the role.',
    tags: ['leadership', 'wellbeing'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Migrating from Go to Rust',
    href: 'https://corrode.dev/learn/migration-guides/go-to-rust/',
    author: 'corrode',
    teaser:
      'Go validates at runtime through discipline and tools. Rust encodes correctness into compile-time types that prevent entire categories of bugs. The trade is steeper upfront complexity for dramatically fewer production incidents.',
    tags: ['architecture', 'testing'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Maintainability Sensors for Coding Agents',
    href: 'https://martinfowler.com/articles/sensors-for-coding-agents.html',
    author: 'Martin Fowler',
    teaser:
      'Coding agents produce better code when given real-time feedback loops like linting, dependency rules, and mutation testing. Computational analysis catches mechanics; semantic issues across files still need LLM interpretation to surface.',
    tags: ['agents', 'testing', 'ai'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'State of the Software Engineering Job Market in 2026',
    href: 'https://newsletter.pragmaticengineer.com/p/state-of-the-job-market-2026',
    author: 'Gergely Orosz',
    teaser:
      'Tech hiring growth diverges by geography. The US and UK expanded while Germany and France contracted. AI engineering roles surged 50 to 100% at major firms, outpacing general software engineer recruitment.',
    tags: ['career', 'ai-impact', 'ai'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'AI-Assisted Engineers Are Burning Out',
    href: 'https://evilmartians.com/chronicles/ai-assisted-engineers-are-burning-out-is-this-fine',
    author: 'Evil Martians',
    teaser:
      'Code generation compresses work into shorter timeframes but concentrates cognitive load, replacing craft satisfaction with reviews and iteration. More output ships, less fulfillment remains, and burnout follows the density of thinking, not the hours.',
    tags: ['wellbeing', 'ai-impact', 'ai'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'Exception, Presence, Delegation',
    href: 'https://cutlefish.substack.com/p/tbm-422-exception-presence-delegation',
    author: 'John Cutler',
    teaser:
      'Three management motions form one system. Exceptions flag deviations, presence transfers tacit knowledge, delegation pushes authority to local expertise. Run any of them alone and you get dashboards no one reads or leaders trapped in every meeting.',
    tags: ['leadership'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: "Is AI Causing a Repeat of Frontend's Lost Decade?",
    href: 'https://mastrojs.github.io/blog/2026-05-23-is-AI-causing-a-repeat-of-frontends-lost-decade/',
    author: 'Mastro',
    teaser:
      'AI abstracts away manual coding the way frameworks abstracted browser mechanics, lowering both skill requirements and worker leverage. Leaky abstractions resurface when the tooling fails, and understanding the layer below stays non-negotiable.',
    tags: ['ai-impact', 'ai', 'frontend'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'The State of CSS Centering in 2026',
    href: 'https://css-tricks.com/the-state-of-css-centering-in-2026/',
    author: 'CSS-Tricks',
    teaser:
      'Centering looks simple but demands different analysis across Flexbox, Grid, and positioning. Modern properties like text-box and anchor-center finally close the historical precision gaps that older recipes papered over.',
    tags: ['frontend'],
    addedAt: '2026-05-27T22:31:10+02:00',
  },
  {
    title: 'You Need AI That Reduces Maintenance Costs',
    href: 'https://www.jamesshore.com/v2/blog/2026/you-need-ai-that-reduces-your-maintenance-costs',
    author: 'James Shore',
    teaser:
      'Productivity gains turn into permanent indenture if maintenance cost rises with output. Doubling code volume without halving its long-term cost leaves teams trapped under their own velocity.',
    tags: ['ai', 'architecture'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Why Senior Developers Fail to Communicate Their Expertise',
    href: 'https://nair.sh/guides-and-opinions/communicating-your-expertise/why-senior-developers-fail-to-communicate-their-expertise',
    author: 'Nair',
    teaser:
      'Seniors talk in complexity while the business talks in uncertainty. Reframing expertise as a solution to speed problems shifts seniors from objectors into editors of rapid AI-generated output.',
    tags: ['career', 'leadership'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Open Source Resistance',
    href: 'https://ossresistance.com/',
    author: 'Open Source Resistance',
    teaser:
      'Maintainers should treat OSS work on company time as legitimate professional work, not a side hustle. A direct-action stance on balancing corporate value extraction with maintainer sustainability.',
    tags: ['open-source', 'career'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'How I Moved My Digital Stack to Europe',
    href: 'https://monokai.com/articles/how-i-moved-my-digital-stack-to-europe/',
    author: 'Monokai',
    teaser:
      'European infrastructure providers run at production quality for most workloads. A two-month migration shows sovereignty is feasible; keep US services only where the context-specific advantage outweighs the cost.',
    tags: ['infrastructure', 'security'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Agile in the Age of AI',
    href: 'https://miren.dev/blog/agile-in-the-age-of-ai/',
    author: 'Miren',
    teaser:
      "AI authors code at scale while humans shift to editor and director. The constraint is not technology but the human cognitive ceiling and the 24/7 pressure that erodes Agile's core principle.",
    tags: ['ai-impact', 'delivery', 'ai'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Common Engineering Strategy Failure Factors',
    href: 'https://learnings.aleixmorgadas.dev/p/common-engineering-strategy-failure',
    author: 'Aleix Morgadas',
    teaser:
      'Technical decisions dominate engineering strategy while human alignment, communication, and realistic planning get skipped. Execution lives in those overlooked organizational factors, not the architecture diagram.',
    tags: ['leadership', 'delivery'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Being Strategic: What That Actually Means',
    href: 'https://blog.jgefroh.com/p/being-strategic',
    author: 'J. Gefroh',
    teaser:
      'Strategic thinking is a teachable progression of analytical habits, not an innate trait that separates executives from managers. Moving up requires unlearning the habits that worked one level down.',
    tags: ['leadership', 'career'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Build the Right Thing',
    href: 'https://mikefisher.substack.com/p/build-the-right-thing',
    author: 'Mike Fisher',
    teaser:
      'Premature financial validation kills discovery. Early-stage product needs financials as guardrails, not goals, so teams optimize for customer outcomes instead of spreadsheet output.',
    tags: ['delivery'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'The Brag Doc',
    href: 'https://ben.balter.com/2026/04/27/the-brag-doc/',
    author: 'Ben Balter',
    teaser:
      'A weekly five-minute record of impact protects your work from recency bias and review-cycle amnesia. Product-manage your career using shipped outcomes, not memory.',
    tags: ['career'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Sandboxes and Worktrees: My Secure Agentic AI Setup in 2026',
    href: 'https://mikemcquaid.com/sandboxed-agent-worktrees-my-coding-and-ai-setup-in-2026/',
    author: 'Mike McQuaid',
    teaser:
      'Stop babysitting one agent at a time. Sandboxes let them run wild safely and git worktrees let them run in parallel, trading more tokens for measurable velocity.',
    tags: ['agents', 'ai'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'How Engineering Leaders Calculate AI ROI',
    href: 'https://rdel.substack.com/p/rdel-141-how-can-engineering-leaders',
    author: 'Research-Driven Engineering Leadership',
    teaser:
      'AI amplifies the system you already have rather than fixing it. Expect a productivity dip over three months before compounding gains arrive, with realistic first-year ROI around 39%.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-05-14T21:34:42+02:00',
  },
  {
    title: 'Managing Context in Long-Run Agentic Applications',
    href: 'https://slack.engineering/managing-context-in-long-run-agentic-applications/',
    author: 'Slack Engineering',
    teaser:
      'Multi-agent systems collapse under accumulated message history. Slack uses structured journals, credibility scoring, and consolidated timelines to keep coherence across hundreds of requests without passing raw history forward.',
    tags: ['agents', 'ai'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'The Shift to Managing Managers',
    href: 'https://blog.kevingoldsmith.com/2026/04/29/the-shift-to-managing-managers/',
    author: 'Kevin Goldsmith',
    teaser:
      'Hands-on managers who keep solving problems directly stall the layer below them. The lever shifts to enabling other managers through shared context, multiplying impact precisely when you step away.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Rift',
    href: 'https://christophermeiklejohn.com/ai/personal/phish/flow/agents/2026/05/03/rift.html',
    author: 'Christopher Meiklejohn',
    teaser:
      'Thirty years of writing code with Phish on dissolved when managing agents replaced hands-on work. The trade buys leverage but surfaces a harder question: where does flow live in a queue-driven workflow?',
    tags: ['ai-impact', 'agents', 'ai'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: "Managing a Team That Didn't Choose You",
    href: 'https://newsletter.manager.dev/p/managing-a-team-that-didn-t-choose-you',
    author: 'Anton Zaides',
    teaser:
      "The 30-60-90 onboarding plan breaks on inherited teams. Reading context first, fractured morale, structural gaps, unmet needs, beats imposing a template that ignores what's already there.",
    tags: ['leadership'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'How React Streams UI Out of Order',
    href: 'https://inside-react.vercel.app/blog/how-react-streams-ui-out-of-order',
    author: 'Sankalpa Acharya',
    teaser:
      'React decouples delivery from completion. Fast components ship immediately with placeholder markers while slow resolvers fill in asynchronously, turning streaming into a composition primitive.',
    tags: ['react', 'frontend'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: '10 Lessons for Agentic Coding',
    href: 'https://www.dbreunig.com/2026/05/04/10-lessons-for-agentic-coding.html',
    author: 'Drew Breunig',
    teaser:
      'When code is cheap, the moat shifts. Value lives in identifying genuinely hard problems and navigating their complexity, not in automating trivial generation.',
    tags: ['agents', 'ai'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: '4 Behaviors That Make You Look Junior',
    href: 'https://alifeengineered.substack.com/p/4-behaviors-that-make-you-look-junior',
    author: 'A Life Engineered',
    teaser:
      'Visible irritation, emotional bleed, defensive responses, and pessimism erode credibility faster than weak work. Composure under stress is the signal senior looks like from the outside.',
    tags: ['career', 'leadership'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Pushing Local Models With Focus and Polish',
    href: 'https://lucumr.pocoo.org/2026/5/8/local-models/',
    author: 'Armin Ronacher',
    teaser:
      'Local inference fails on fragmentation, not capability. Picking one configuration and treating every failure as a product bug builds confidence faster than chasing breadth across hardware and models.',
    tags: ['ai'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Becoming a Business Leader, Not Just a Technical One',
    href: 'https://kevingoldsmith.substack.com/p/becoming-a-business-leader-not-just',
    author: 'Kevin Goldsmith',
    teaser:
      'Senior engineers plateau at the business fluency ceiling, not the technical one. Translating technical choices into revenue impact and customer consequence is the work that earns a seat at the table.',
    tags: ['leadership', 'career'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Why Engineering Teams Swing Between Process Extremes',
    href: 'https://blog.incrementalforgetting.tech/p/the-tech-pendulum',
    author: 'Incremental Forgetting',
    teaser:
      'Trade-offs are permanent, not solvable, so teams oscillate instead of settling. Healthier course corrections come from watching direction of movement, not chasing the next opposite.',
    tags: ['delivery', 'leadership'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Projecting React',
    href: 'https://tannerlinsley.com/posts/projecting-react',
    author: 'Tanner Linsley',
    teaser:
      "React's API becomes a specification, not the implementation. An AI-generated lightweight variant lands ~9KB client and 2-3x faster SSR by treating the API surface as a target rather than a source.",
    tags: ['react', 'performance', 'ai'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Accessibility in React: Common Mistakes and How to Fix Them',
    href: 'https://certificates.dev/blog/accessibility-in-react-common-mistakes-and-how-to-fix-them',
    author: 'Certificates.dev',
    teaser:
      'Semantic HTML, proper labels, focus management in SPAs, and live regions cover most accessibility failures. Native elements do the work for free.',
    tags: ['frontend', 'react'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Behind the Scenes Hardening Firefox',
    href: 'https://hacks.mozilla.org/2026/05/behind-the-scenes-hardening-firefox/',
    author: 'Mozilla Hacks',
    teaser:
      'AI-powered bug hunting surfaced 271 Firefox vulnerabilities by steering agents to generate and validate hypotheses. Models finally got capable enough to separate signal from slop.',
    tags: ['security', 'ai', 'agents'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: "Why Can't They Just? Revisited",
    href: 'https://larahogan.me/blog/why-cant-they-just-revisited/',
    author: 'Lara Hogan',
    teaser:
      'Frustration masks incomplete context. Leaders shift the question toward collaborative problem-solving, acknowledging real constraints while identifying where influence actually exists.',
    tags: ['leadership'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Local AI Needs to Be the Norm',
    href: 'https://unix.foo/posts/local-ai-needs-to-be-norm/',
    author: 'unix.foo',
    teaser:
      'On-device AI eliminates vendor dependencies, privacy baggage, and network fragility. You build trust by not needing a privacy policy in the first place.',
    tags: ['ai', 'security'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'Sometimes Your Job is to Get in the Way',
    href: 'https://randsinrepose.com/archives/sometimes-your-job-is-to-get-in-the-way/',
    author: 'Rands',
    teaser:
      'Effective leadership demands knowing when to step back and when to decisively intervene. The discipline is not picking a stance, it is recognizing which moment you are in.',
    tags: ['leadership'],
    addedAt: '2026-05-11T13:50:47+02:00',
  },
  {
    title: 'The AI Coding Agent Manifesto',
    href: 'https://medium.com/wix-engineering/the-ai-coding-agent-manifesto-c8f61629d677',
    author: 'Wix Engineering',
    teaser:
      'Generation speed is no longer the bottleneck. Production-grade agent work shifts focus to verification, explicit contracts, and architectural clarity the agent can actually execute.',
    tags: ['agents', 'ai', 'testing'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: "What's In It For Me Architecture",
    href: 'https://frederickvanbrabant.com/blog/2026-04-04-whats-in-it-for-me-architecture/',
    author: 'Frederick Vanbrabant',
    teaser:
      'Technical excellence alone does not ship. Architects succeed by reading stakeholder motivations and building credibility with decision-makers, not by drawing better diagrams.',
    tags: ['architecture', 'leadership'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Where Feedback Goes to Die',
    href: 'https://www.bonnycode.com/posts/where-feedback-goes-to-die/',
    author: 'BonnyCode',
    teaser:
      'Feedback turns actionable only when leaders stop judging and start listening. Real change requires earning trust through curiosity, not defending against the signal.',
    tags: ['leadership'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: "Why Isn't Everything Different Yet?",
    href: 'https://davegriffith.substack.com/p/why-isnt-everything-different-yet',
    author: 'Dave Griffith',
    teaser:
      'Transformative technology takes decades to reshape society. AI is moving faster than historical norms yet still feels glacial because expectations outpace physics.',
    tags: ['ai', 'ai-impact'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'LateOn-Code and ColGrep: Code Retrieval for Agents',
    href: 'https://huggingface.co/blog/lightonai/colgrep-lateon-code',
    author: 'LightOn AI',
    teaser:
      'LightOn shipped semantic code search models that beat much larger alternatives, plus ColGrep for local hybrid search. Agents find relevant code measurably faster.',
    tags: ['agents', 'ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'DigitalOcean to Hetzner: $1,432 to $233/month With Zero Downtime',
    href: 'https://isayeter.com/posts/digitalocean-to-hetzner-migration/',
    author: 'Ismail Sayeter',
    teaser:
      'A zero-downtime migration of 248 GB of MySQL, 34 Nginx sites, GitLab, and Neo4j cuts the bill by 84%. Cloud pricing turns inefficient fast once your workload stops being spiky.',
    tags: ['infrastructure', 'architecture'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Laws of Software Engineering',
    href: 'https://lawsofsoftwareengineering.com/',
    author: 'Laws of Software Engineering',
    teaser:
      'A catalog of principles covering architecture, teams, and decision-making. Read together they reveal that software reflects organizational structure and human constraints more than technology.',
    tags: ['architecture', 'org-design'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'The Critical Shift in What Differentiates Great Leaders',
    href: 'https://news.theuncommonexecutive.com/p/feelings-over-logic',
    author: 'The Uncommon Executive',
    teaser:
      'AI commoditizes knowledge and makes raw intellect table stakes. Leaders now differentiate on emotional wisdom, ethical judgment, and creativity, the parts algorithms still miss.',
    tags: ['leadership', 'ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Do I Belong in Tech Anymore?',
    href: 'https://ky.fyi/posts/ai-burnout',
    author: 'ky.fyi',
    teaser:
      "AI saturation breeds exhaustion, not from the tools but from unreviewed code and pressure to adopt without consent. The burnout here is grief over the field's abandoned ideals.",
    tags: ['wellbeing', 'ai', 'career'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: "Moving Railway's Frontend Off Next.js",
    href: 'https://blog.railway.com/p/moving-railways-frontend-off-nextjs',
    author: 'Railway',
    teaser:
      'Railway swapped Next.js for Vite plus TanStack Router and cut build times from 10+ minutes to under two. Framework choice matters more than hype when iteration speed is the moat.',
    tags: ['frontend', 'react'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'AI Should Elevate Your Thinking, Not Replace It',
    href: 'https://www.koshyjohn.com/blog/ai-should-elevate-your-thinking-not-replace-it/',
    author: 'Koshy John',
    teaser:
      'AI removes drudgery, but outsourcing understanding creates a quiet intellectual dependency. Judgment and adaptability stay irreplaceable; tools can only extend them.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'The React Compiler at Eighteen Months',
    href: 'https://saschb2b.com/blog/react-compiler-year-in-review',
    author: 'Sasha Baranov',
    teaser:
      'Eighteen months in, the compiler auto-memoizes components and retires an entire bug class. Greenfield adoption is smooth; brownfield migrations still surface the rough edges.',
    tags: ['react', 'frontend', 'performance'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: "AI's Economics Don't Make Sense",
    href: 'https://www.wheresyoured.at/ais-economics-dont-make-sense/',
    author: 'Ed Zitron',
    teaser:
      'Subscription pricing has been hiding the real per-token cost of AI products. As billing shifts to usage-based, the unit economics underneath the industry start to unravel.',
    tags: ['ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Resolve Merge Conflicts the Easy Way',
    href: 'https://haacked.com/archive/2026/03/25/resolve-merge-conflicts/',
    author: 'Phil Haack',
    teaser:
      'Structural merging via mergiraf plus a Claude Code skill turns conflict resolution into a workflow, not a slog. Tools handle syntax-aware merges so you only weigh in on genuine ambiguity.',
    tags: ['agents', 'ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'The State of Engineering Management in 2026',
    href: 'https://olczyk.substack.com/p/the-state-of-engineering-management',
    author: 'Olczyk',
    teaser:
      'The middle layer of facilitation roles got squeezed as AI absorbed coordination work. Surviving engineering management demands either deep technical involvement or strategic portfolio leadership.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Ghostty Is Leaving GitHub',
    href: 'https://mitchellh.com/writing/ghostty-leaving-github',
    author: 'Mitchell Hashimoto',
    teaser:
      'A long-time GitHub user moves off the platform after repeated reliability failures in PRs, issues, and Actions. The pain point is the surrounding infrastructure, not git.',
    tags: ['infrastructure', 'open-source'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'How to Be Direct and Strategic',
    href: 'https://news.theuncommonexecutive.com/p/how-to-be-direct-and-strategic',
    author: 'The Uncommon Executive',
    teaser:
      'Directness without strategy is just venting. Reading current beliefs and emotional impact before framing your message is what makes the same words actually land.',
    tags: ['leadership'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: "A Product Manager's Guide to Painted-Door Tests",
    href: 'https://crstanier.medium.com/a-product-managers-guide-to-painted-door-tests-a1a5de33b473',
    author: 'C.R. Stanier',
    teaser:
      'Painted-door tests gauge demand without engineering investment by showing fake features and measuring take-rate. A binary signal beats intuition before you commit resources.',
    tags: ['delivery'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'DO_NOT_TRACK: A Privacy Standard for CLIs',
    href: 'https://donottrack.sh/',
    author: 'DO_NOT_TRACK',
    teaser:
      'One environment variable replaces a patchwork of per-tool telemetry opt-outs. A single standard for CLI and TUI tools to respect user intent without bespoke flags.',
    tags: ['security'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'DeepSeek V4: Frontier Performance at a Fraction of the Price',
    href: 'https://simonwillison.net/2026/Apr/24/deepseek-v4/',
    author: 'Simon Willison',
    teaser:
      'DeepSeek V4-Pro and V4-Flash hit competitive frontier performance while undercutting price dramatically. Flash undercuts GPT-5.4 Nano, Pro undercuts every flagship.',
    tags: ['ai'],
    addedAt: '2026-05-03T15:20:34+02:00',
  },
  {
    title: 'Finding Comfort in the Uncertainty',
    href: 'https://annievella.com/posts/finding-comfort-in-the-uncertainty/',
    author: 'Annie Vella',
    teaser:
      'Forty of the sharpest minds in software gathered to map the AI-shaped future. The biggest takeaway. Nobody has it figured out, and that shared uncertainty is oddly the most useful answer.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'What I Learned From Nearly 1,000 Interviews at Amazon',
    href: 'https://alifeengineered.substack.com/p/what-i-learned-from-nearly-1000-interviews',
    author: 'A Life Engineered',
    teaser:
      'A decade as an Amazon Bar Raiser, distilled into what actually separates strong candidates from the rest. Signal beats polish, and most interviewers look for the wrong things.',
    tags: ['career', 'leadership'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title:
      'Evaluating GenAI Features in Enterprise Software Requires a Human Touch',
    href: 'https://medium.com/@mbarrena/evaluating-genai-features-in-enterprise-software-requires-a-human-touch-9ab4a7f0fabf',
    author: 'Mario Barrena',
    teaser:
      'Automated benchmarks miss what actually matters in enterprise GenAI. Real quality signals come from humans in the loop, not leaderboards.',
    tags: ['ai', 'testing'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'The Uphill Climb of Making Diff Lines Performant',
    href: 'https://github.blog/engineering/architecture-optimization/the-uphill-climb-of-making-diff-lines-performant/',
    author: 'GitHub Engineering',
    teaser:
      'GitHub rebuilt diff rendering and found the win was not smarter code but less of it. The fastest path to performance often runs through simplicity.',
    tags: ['performance', 'frontend'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'The Center Has a Bias',
    href: 'https://lucumr.pocoo.org/2026/4/11/the-center-has-a-bias/',
    author: 'Armin Ronacher',
    teaser:
      "The middle ground on AI isn't neutral. It's occupied by people who actually used the tools long enough to judge them. Non-use is not the same as balance.",
    tags: ['ai', 'ai-impact'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'AI Cybersecurity After Mythos: The Jagged Frontier',
    href: 'https://aisle.com/blog/ai-cybersecurity-after-mythos-the-jagged-frontier',
    author: 'Stanislav Fort',
    teaser:
      'Cybersecurity capability in LLMs is jagged. It does not scale smoothly with size, generation, or price. Small open-weights models matched a flagship on the same FreeBSD exploit at a fraction of the cost.',
    tags: ['security', 'ai'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'The Economics of Software Teams',
    href: 'https://www.viktorcessan.com/the-economics-of-software-teams/',
    author: 'Viktor Cessan',
    teaser:
      'A team of eight engineers burns roughly 4,000 euros per working day, yet most organizations have no visibility into that number or what it takes to break even. Two decades of structural blindness now collides with the arrival of LLMs.',
    tags: ['org-design', 'delivery', 'ai'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: '9 Stupid Power Moves Managers Make',
    href: 'https://yanivpreiss.com/2026/03/29/9-stupid-power-moves-managers-make-and-the-damage-they-leave-behind/',
    author: 'Yaniv Preiss',
    teaser:
      'Power moves spring from insecurity, not authority, and they quietly corrode trust. Nine common ones and the damage each leaves behind.',
    tags: ['leadership'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'How Does React Fiber Render Your UI',
    href: 'https://inside-react.vercel.app/blog/how-does-react-fiber-render-your-ui',
    author: 'Sankalpa Acharya',
    teaser:
      'Recursive rendering blocks the browser. Fiber slices work into ~5ms chunks so the main thread stays responsive. A walk through the linked-list tree of fiber nodes that powers interruptible reconciliation.',
    tags: ['react', 'frontend', 'performance'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'Signals: The Push-Pull Based Algorithm',
    href: 'https://willybrauner.com/journal/signal-the-push-pull-based-algorithm',
    author: 'Willy Brauner',
    teaser:
      'Signals power Solid, Vue, and modern reactivity, yet few devs can explain their internals. Pushes notify downward, pulls re-evaluate upward, and together they keep reactive graphs efficient.',
    tags: ['frontend', 'performance'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'The Vertical Codebase',
    href: 'https://tkdodo.eu/blog/the-vertical-codebase',
    author: 'Dominik Dorfmeister',
    teaser:
      'Organizing code by technical layer scales poorly once features cross boundaries. Slicing vertically by feature keeps related code colocated, reduces cross-cutting churn, and makes ownership obvious.',
    tags: ['architecture', 'frontend'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: "Under the Hood of MDN's New Frontend",
    href: 'https://developer.mozilla.org/en-US/blog/mdn-front-end-deep-dive/',
    author: 'Leo McArdle',
    teaser:
      'MDN rebuilt its frontend and unpacks the why. Lit-powered web components replace a tangle of four git repos, cutting friction for authors of interactive examples.',
    tags: ['frontend', 'architecture'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'Dropping Sprints: A Year with Shape Up',
    href: 'https://newsletter.manager.dev/p/dropping-sprints-a-year-with-shape-up',
    author: 'Anton Zaides',
    teaser:
      'One year after ditching Scrum for Shape Up, the team moved from maintenance mode to high output with happier engineers. Fixed time with variable scope beat the sprint treadmill.',
    tags: ['delivery'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'Uses for Nested Promises',
    href: 'https://blog.jcoglan.com/2026/03/23/uses-for-nested-promises/',
    author: 'James Coglan',
    teaser:
      'Promise.then() implicitly flattens nested promises, a choice that lost functional programmers the Promises/A+ debate but won on convenience. Real concurrency control code reveals rare but legitimate uses for keeping the nesting intact.',
    tags: ['frontend'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'React Server Components Your Way',
    href: 'https://tanstack.com/blog/react-server-components',
    author: 'Tanner Linsley',
    teaser:
      'RSCs became a paradigm you orbit around, not a primitive you reach for. TanStack reframes them as just streams of data the client fetches, caches, and composes. Powerful primitives lose their leverage the moment a framework makes them mandatory.',
    tags: ['react', 'frontend'],
    addedAt: '2026-04-18T14:17:45+02:00',
  },
  {
    title: 'Compile-time expressions for TypeScript',
    href: 'https://comptime.js.org/',
    author: 'Comptime',
    teaser:
      'Move computation from runtime to build time. A Vite plugin that evaluates TypeScript expressions at compile time for smaller bundles and better performance.',
    tags: ['performance', 'frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Software Engineering at Google: Large-Scale Testing',
    href: 'https://abseil.io/resources/swe-book/html/ch22.html',
    author: 'Google Engineering',
    teaser:
      "Google's testing playbook: test size taxonomy, test selection strategies, and how to scale CI/CD without creating brittleness or slow feedback loops.",
    tags: ['testing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Advanced Context Engineering for Coding Agents',
    href: 'https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md',
    author: 'HumanLayer',
    teaser:
      'Agents reason better with structured context. How to engineer context quality so agents understand code intent and constraints.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Efficient Design System',
    href: 'https://bigmedium.com/ideas/design-system-pace-layers-slow-fast.html',
    author: 'Josh Clark',
    teaser:
      'Design systems should move slower than the products they serve, yet still enable rapid iteration. How deliberate pace prevents bottlenecks.',
    tags: ['frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Design System Ecosystem',
    href: 'https://bigmedium.com/ideas/design-system-ecosystem.html',
    author: 'Brad Frost',
    teaser:
      "A mature design system isn't a library, it's an ecosystem. How components, tokens, and governance scale across complex organizations.",
    tags: ['frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Knowledge Silos: The Engineering Productivity Tax',
    href: 'https://leadership.garden/knowledge-silos/',
    author: 'Leadership Garden',
    teaser:
      'Knowledge silos compound every other technical debt. Practical strategies to identify and break them down before they paralyze your team.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Engineering Metrics Guide',
    href: 'https://refactoring.fm/p/how-to-get-started-with-engineering',
    author: 'Refactoring',
    teaser:
      'Skip the metrics theater. How to design a minimal, effective process that uses the right metrics to drive real improvements in engineering productivity.',
    tags: ['delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      'All I Need to Know About Engineering Leadership I Learned From Leave No Trace',
    href: 'https://jacobian.org/2024/jul/12/lnt-for-engineering-leadership/',
    author: 'Jacob Kaplan-Moss',
    teaser:
      "Apply wilderness ethics to engineering leadership: leave systems cleaner than you found them, minimize your footprint, and respect the team's capacity.",
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Unexpected Anti-Patterns for Engineering Leaders',
    href: 'https://review.firstround.com/unexpected-anti-patterns-for-engineering-leaders-lessons-from-stripe-uber-carta/',
    author: 'Will Larson',
    teaser:
      'What looks like a management mistake often works surprisingly well. Larson challenges three conventional anti-patterns that actually drive results at high-performing companies.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How (some) good corporate engineering blogs are written',
    href: 'https://danluu.com/corp-eng-blogs/',
    author: 'Dan Luu',
    teaser:
      'Great corporate engineering blogs share specific technical insights rather than abstract principles. They succeed by writing about real problems and trade-offs.',
    tags: ['engineering'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Technical Debt Financing',
    href: 'https://jackdanger.com/technical-debt-financing/',
    author: 'Jack Danger',
    teaser:
      'Technical debt is a strategic tool for CTOs, not a burden to minimize. When managed intentionally as a financing mechanism, it accelerates delivery without sacrificing velocity.',
    tags: ['architecture', 'delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Solving staffing challenges with concentric circles',
    href: 'https://theengineeringmanager.substack.com/p/solving-staffing-challenges-with',
    author: 'The Engineering Manager',
    teaser:
      'Rather than top-down reorganization, solve staffing problems from the inside out using concentric circles to progressively expand and restructure teams.',
    tags: ['org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      "Questionable Advice: My boss says we don't need any engineering managers",
    href: 'https://charity.wtf/2024/01/05/questionable-advice-my-boss-says-we-dont-need-any-engineering-managers-is-he-right/',
    author: 'Charity Majors',
    teaser:
      'Navigating a startup culture that rejects management infrastructure. When flat structures work and when they create scaling friction.',
    tags: ['org-design', 'leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Platform as a Runtime',
    href: 'https://www.infoq.com/articles/platform-runtime-engineering/',
    author: 'InfoQ',
    teaser:
      'As systems scale, platforms must evolve into managed runtimes that abstract complexity and cognitive load. Moving from passive infrastructure to active runtime enablers.',
    tags: ['infrastructure'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      'Balancing Old Tricks with New Feats: AI-Powered Enzyme to RTL Migration at Slack',
    href: 'https://slack.engineering/balancing-old-tricks-with-new-feats-ai-powered-conversion-from-enzyme-to-react-testing-library-at-slack/',
    author: 'Slack Engineering',
    teaser:
      'Slack open-sourced their AI-driven migration tool that automatically converts Enzyme tests to React Testing Library, balancing modernization with preservation of testing intent.',
    tags: ['ai', 'testing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'DORA Metrics At Work',
    href: 'https://medium.com/booking-com-development/dora-metrics-at-work-46c835a86a89',
    author: 'Egor Savochkin',
    teaser:
      "Booking.com doubled their team's delivery performance in a year by systematically measuring and improving the four DORA metrics.",
    tags: ['delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Avoiding Skill Atrophy in the Age of AI',
    href: 'https://addyo.substack.com/p/avoiding-skill-atrophy-in-the-age',
    author: 'Addy Osmani',
    teaser:
      'AI coding assistants can accelerate delivery but risk eroding the fundamentals that make engineers effective. Strategies to maintain depth while leveraging AI.',
    tags: ['ai', 'ai-impact', 'career'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Design Docs at Google',
    href: 'https://www.industrialempathy.com/posts/design-docs-at-google/',
    author: 'Irakli Nadareishvili',
    teaser:
      "Design docs are a cornerstone of Google's engineering culture, serving as the mechanism for aligning teams and capturing architectural reasoning before code is written.",
    tags: ['architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Catching Compromised Cookies',
    href: 'https://slack.engineering/catching-compromised-cookies/',
    author: 'Slack Engineering',
    teaser:
      'Cookies are ubiquitous client-side state flowing across every request, making them a critical security surface. How Slack detects and mitigates compromised session cookies.',
    tags: ['security'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Shipping incrementally',
    href: 'https://zahra.dev/blog/shipping-incrementally/',
    author: 'Zahra Jabeen',
    teaser:
      'Continuous incremental shipping beats ambitious batches. Regular releases reduce risk, gather feedback faster, and keep momentum strong.',
    tags: ['delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Leading while learning',
    href: 'https://zendesk.engineering/leading-while-learning-why-great-managers-dont-have-all-the-answers-f297cc383d01',
    author: 'Bence A. Toth',
    teaser:
      "Effective leadership isn't about having all answers. Create psychological safety where learning is expected, failure is normalized, and your team drives innovation.",
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Leadership Strategies for Product Maturity Phases',
    href: 'https://abdulapopoola.com/2024/07/10/engineering-strategies-for-navigating-product-maturity-from-startup-to-scale/',
    author: 'Abdul A. Popoola',
    teaser:
      'Engineering challenges shift as products mature. Startup hustle, scaleup organization, and enterprise reliability each demand different strategies.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How Airbnb Smoothly Upgrades React',
    href: 'https://medium.com/airbnb-engineering/how-airbnb-smoothly-upgrades-react-b1d772a565fd',
    author: 'Airbnb Engineering',
    teaser:
      "Incremental infrastructure modernization avoids the risk of full rewrites. Airbnb's approach to rolling out new React features while maintaining stability.",
    tags: ['react', 'frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "It's Time to Be the Bad Guy",
    href: 'https://annajmcdougall.medium.com/its-time-to-be-the-bad-guy-76d14e8f64db',
    author: 'Anna J McDougall',
    teaser:
      'Strong engineering managers protect their teams by absorbing difficult decisions. Taking ownership means sometimes being the one who makes unpopular calls.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Context Engineering: Bringing Engineering Discipline to Prompts',
    href: 'https://addyo.substack.com/p/context-engineering-bringing-engineering',
    author: 'Addy Osmani',
    teaser:
      'Effective AI prompting requires the same information architecture rigor we apply to software. Structure context intentionally for consistently better outputs.',
    tags: ['ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Building stronger engineering teams with aligned autonomy',
    href: 'https://stackoverflow.blog/2025/07/14/building-stronger-engineering-teams-with-aligned-autonomy/',
    author: 'Stack Overflow',
    teaser:
      'Teams perform best when individual autonomy aligns with shared goals. Give engineers clear direction and freedom to solve problems their way.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Leadership co-processing with LLMs',
    href: 'https://theengineeringmanager.substack.com/p/leadership-co-processing-with-llms',
    author: 'The Engineering Manager',
    teaser:
      'LLMs can be powerful thinking partners for engineering leaders. Using them creatively for brainstorming and decision analysis sharpens your leadership.',
    tags: ['ai', 'leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'The reality of AI-Assisted software engineering productivity',
    href: 'https://addyo.substack.com/p/the-reality-of-ai-assisted-software',
    author: 'Addy Osmani',
    teaser:
      'What the data really shows about AI coding tools in 2025. Most effective as assistants handling boilerplate, not as replacements for human judgment.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "Why LLMs Can't Really Build Software",
    href: 'https://zed.dev/blog/why-llms-cant-build-software',
    author: 'Zed',
    teaser:
      'Writing code is only one part of effective software engineering. LLMs excel at code generation but lack the architectural thinking and quality assurance that define professional development.',
    tags: ['ai', 'architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Going direct',
    href: 'https://theengineeringmanager.substack.com/p/going-direct',
    author: 'The Engineering Manager',
    teaser:
      'Effective organizations communicate fluidly across org chart boundaries rather than rigidly following reporting lines, accelerating decision-making.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How to Use Claude Code Subagents to Parallelize Development',
    href: 'https://zachwills.net/how-to-use-claude-code-subagents-to-parallelize-development/',
    author: 'Zach Wills',
    teaser:
      'Lessons from building a metrics tool using subagents to split work in parallel, demonstrating concrete patterns for AI-accelerated development workflows.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Just Talk To It',
    href: 'https://steipete.me/posts/just-talk-to-it',
    author: 'Peter Steinberger',
    teaser:
      'A grounded, practical approach to working with AI coding agents that cuts through hype and focuses on what actually works.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'BFCM Readiness 2025',
    href: 'https://shopify.engineering/bfcm-readiness-2025',
    author: 'Shopify Engineering',
    teaser:
      'Technical strategies and infrastructure patterns for handling peak traffic during Black Friday and Cyber Monday at scale.',
    tags: ['infrastructure', 'performance'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Introducing advanced tool use',
    href: 'https://www.anthropic.com/engineering/advanced-tool-use',
    author: 'Anthropic',
    teaser:
      'Claude can now discover and dynamically execute tools in real-time, enabling AI agents to take actions directly in external systems without pre-integration.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "'Good engineering management' is a fad",
    href: 'https://lethain.com/good-eng-mgmt-is-a-fad/',
    author: 'Will Larson',
    teaser:
      'Challenges the assumption that modern management practices are universally correct, arguing context and organizational needs matter more than dogma.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: '21 Lessons from 14 Years at Google',
    href: 'https://addyo.substack.com/p/21-lessons-from-14-years-at-google',
    author: 'Addy Osmani',
    teaser:
      'Distilled wisdom on code quality, career progression, and the interpersonal dimensions of engineering drawn from nearly a decade and a half at scale.',
    tags: ['career', 'engineering'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "Rise of the 'operator EM'",
    href: 'https://medium.com/one-to-n/rise-of-the-operator-em-f1b9010b876e',
    author: 'One to N',
    teaser:
      'The playbook for engineering management has shifted in the post-ZIRP era, requiring managers to balance efficiency with the realities of constrained resources.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Useful engineering management artifacts',
    href: 'https://bjorg.bjornroche.com/management/engineering-management-artifacts/',
    author: 'Bjorn Roche',
    teaser:
      'Document templates and structural tools that help scaling engineering organizations maintain clarity and alignment as teams grow.',
    tags: ['org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Building High-Performing Remote Engineering Teams',
    href: 'https://hansreinl.de/blog/remote-engineering-leadership',
    author: 'Hans Reinl',
    teaser:
      'Explores the distinct challenges and opportunities of leading engineering teams across distributed locations, moving beyond one-size-fits-all remote work policies.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'One bottleneck at a time',
    href: 'https://theengineeringmanager.substack.com/p/one-bottleneck-at-a-time',
    author: 'The Engineering Manager',
    teaser:
      'Manager instinct often says fix everything at once, but the easy way forward is paradoxically harder. Tackle bottlenecks sequentially to avoid chaos.',
    tags: ['delivery', 'leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Working with the CEO',
    href: 'https://blog.kevingoldsmith.com/2026/07/08/working-with-the-ceo/',
    author: 'Kevin Goldsmith',
    teaser:
      'CEOs hold hiring power but depend on technical judgment they cannot independently evaluate. The partnership survives on candor and shared context, not technical competence alone.',
    tags: ['leadership'],
    addedAt: '2026-07-17T19:38:27.230Z',
  },
  {
    title: 'The Next Two Years of Software Engineering',
    href: 'https://addyosmani.com/blog/next-two-years/',
    author: 'Addy Osmani',
    teaser:
      'Five critical questions are reshaping how we build software. Competing scenarios for each and what they mean for your choices today.',
    tags: ['ai', 'ai-impact'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "The Architect's Guide to Micro-Frontends",
    href: 'https://developersvoice.com/blog/frontend/micro-frontends-with-react-and-angular/',
    author: 'Developers Voice',
    teaser:
      'Scale frontend architecture without scaling complexity. Module Federation enables independent teams to ship in parallel without coordination overhead.',
    tags: ['frontend', 'architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Conflict Between Neurotypes',
    href: 'https://blog.izs.me/2025/11/ogc-4-conflict/',
    author: 'Isaac Z. Schlueter',
    teaser:
      "Neurodiversity isn't just about accommodation. It's about understanding how different thinking styles create friction in teams and how to navigate it.",
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Aligning Product and GTM with Customer Value Metrics',
    href: 'https://www.balderton.com/resources/aligning-product-and-gtm-with-customer-value-metrics/',
    author: 'Dan Teodosiu and Dave Kellogg',
    teaser:
      'When product and go-to-market strategies drift, founders lose leverage. How to align both around metrics that actually predict customer success.',
    tags: ['delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "Things I've learned in my 10 years as an engineering manager",
    href: 'https://www.jampa.dev/p/lessons-learned-after-10-years-as',
    author: 'Jampa',
    teaser:
      'A decade of management experience distilled into non-obvious advice that changes how you think about leading engineers.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'The Deletion Test - The Phoenix Architecture',
    href: 'https://aicoding.leaflet.pub/3md5ftetaes2e',
    author: 'AI Coding',
    teaser:
      'A resilience pattern that tests whether your system can survive the removal of its own components. Architecture thinking at its most practical.',
    tags: ['architecture', 'testing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'AI is Killing B2B SaaS',
    href: 'https://nmn.gl/blog/ai-killing-b2b-saas',
    author: 'NMN',
    teaser:
      "The SaaS model's greatest strength becomes a liability as AI commoditizes once-differentiated products. The race for profitability just got harder.",
    tags: ['ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Accelerate Next.js in Kubernetes',
    href: 'https://blog.platformatic.dev/93-faster-nextjs-in-your-kubernetes',
    author: 'Platformatic',
    teaser:
      'Performance gains matter in production. Practical optimizations to run Next.js faster in Kubernetes environments.',
    tags: ['react', 'performance', 'infrastructure'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Navigating the Current Landscape: Growth Beyond the Ladder',
    href: 'https://victoravelar.dev/articles/2026/navigating-the-current-landscape-growth-beyond-the-ladder/',
    author: 'Victor Avelar',
    teaser:
      "Career growth isn't always up. Discover the three key motivators that matter in a saturated job market and why your next strategic move might be staying put.",
    tags: ['career'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'One list to rule them all',
    href: 'https://theengineeringmanager.substack.com/p/one-list-to-rule-them-all',
    author: 'The Engineering Manager',
    teaser:
      'A deceptively simple framework for making hard decisions as an engineering leader by focusing on what matters most.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'My AI Adoption Journey',
    href: 'https://mitchellh.com/writing/my-ai-adoption-journey',
    author: 'Mitchell Hashimoto',
    teaser:
      "Real lessons from integrating AI tools into daily development work: what worked, what didn't, and how adoption patterns are changing how senior engineers operate.",
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Agentic workers for commerce operations: a proof of concept',
    href: 'https://commercelayer.io/blog/agentic-workers-for-commerce-operations-poc',
    author: 'Commerce Layer',
    teaser:
      'How agentic AI workers with Mastra.ai and MCP can automate e-commerce operations end-to-end, reducing manual overhead significantly.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Agents 2.0: From Shallow Loops to Deep Agents',
    href: 'https://www.philschmid.de/agents-2.0-deep-agents',
    author: 'Philipp Schmid',
    teaser:
      'Move beyond simple request-response loops to deep agents that maintain state, reason over extended periods, and handle genuinely complex multi-step workflows.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Building Effective AI Agents',
    href: 'https://www.anthropic.com/engineering/building-effective-agents',
    author: 'Anthropic',
    teaser:
      "Anthropic's battle-tested principles for building reliable, production-ready AI agents that actually work at scale.",
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Agent Recipes',
    href: 'https://www.agentrecipes.com/',
    author: 'Agent Recipes',
    teaser:
      'Skip the experimentation phase with ready-to-use agent patterns and copy-paste code snippets designed to improve your LLM applications immediately.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'What are AI Agents? Why do they matter?',
    href: 'https://addyo.substack.com/p/what-are-ai-agents-why-do-they-matter',
    author: 'Addy Osmani',
    teaser:
      'Understand the evolution from simple automation to intelligent agents: their architecture, capabilities, and why they represent a fundamental shift in how we build software.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Agentic Coding Best Practices',
    href: 'https://benhouston3d.com/blog/agentic-coding-best-practices',
    author: 'Ben Houston',
    teaser:
      'As AI coding agents evolve from tools to collaborators, our code organization and documentation must evolve with them. How to structure projects for agent-friendly codebases.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How to build an Agent, On-Device Edition',
    href: 'https://ryanseddon.com/ai/how-to-build-an-agent-on-device/',
    author: 'Ryan Seddon',
    teaser:
      'Build fully functional agents using on-device models like Phi-4-mini in under 200 lines of code, bringing AI inference closer to users.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'MCP UI: Breaking the text wall with interactive components',
    href: 'https://shopify.engineering/mcp-ui-breaking-the-text-wall',
    author: 'Shopify Engineering',
    teaser:
      'MCP UI extends the Model Context Protocol to let AI agents return interactive components instead of just text, making agent outputs more actionable.',
    tags: ['agents', 'frontend', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Built With Borrowed Hands',
    href: 'https://cra.mr/built-with-borrowed-hands/',
    author: 'Craig Condon',
    teaser:
      'What happens when you build production infrastructure using only AI agents writing code? A two-month experiment in agentic development constraints.',
    tags: ['agents', 'infrastructure', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Why Using an LLM to Redact PII and PHI is a Bad Idea',
    href: 'https://blog.philterd.ai/why-using-an-llm-to-identify-and-redact-pii-and-phi-is-a-bad-idea/',
    author: 'Philterd',
    teaser:
      "Relying on LLMs for sensitive data redaction introduces hallucination risks where accuracy isn't optional. Deterministic approaches are essential.",
    tags: ['security', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'LangGraph for complex workflows',
    href: 'https://surma.dev/things/langgraph/',
    author: 'Surma',
    teaser:
      'LangGraph codifies complex workflow architectures as executable automations, giving structure to stateful AI reasoning.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'MCP: What It Is and Why It Matters',
    href: 'https://addyo.substack.com/p/mcp-what-it-is-and-why-it-matters',
    author: 'Addy Osmani',
    teaser:
      'The Model Context Protocol is creating a common language between AI and apps, enabling a new category of integrations and possibilities.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Something Big Is Happening',
    href: 'https://shumer.dev/something-big-is-happening',
    author: 'Matt Shumer',
    teaser:
      'A grounded take on what AI is actually changing for non-tech folks, cutting through the noise to explain real implications.',
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'On the Question of Debt',
    href: 'https://medium.com/mapai/on-the-question-of-debt-aca1125d4a62',
    author: 'MapAI',
    teaser:
      'Beyond technical debt: a framework for understanding four types of system debt including technical, evolutionary, and cognitive dimensions.',
    tags: ['architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "Micro Frontends: When They Make Sense and When They Don't",
    href: 'https://lukasniessen.medium.com/micro-frontends-when-they-make-sense-and-when-they-dont-a1a06b726065',
    author: 'Lukas Niessen',
    teaser:
      "Microservices unlocked backend autonomy, but applying the same pattern to frontends isn't always the solution. When micro frontends genuinely add value.",
    tags: ['frontend', 'architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Legitimate Power: Authority and Power are Not the Same Thing',
    href: 'https://www.leadingsapiens.com/legitimate-power/',
    author: 'Leading Sapiens',
    teaser:
      'Why do we comply with directives we privately question? The crucial distinction between power through fear and authority through legitimacy.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How we rebuilt Next.js with AI in one week',
    href: 'https://blog.cloudflare.com/vinext/',
    author: 'Cloudflare',
    teaser:
      'One engineer rebuilt Next.js on Vite with AI assistance, achieving 4x faster builds, 57% smaller bundles, and Workers deployment in a week.',
    tags: ['react', 'performance', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'I Made MCP 94% Cheaper (And It Only Took One Command)',
    href: 'https://kanyilmaz.me/2026/02/23/cli-vs-mcp.html',
    author: 'Kan Yilmaz',
    teaser:
      'A concrete cost comparison between CLI and MCP approaches reveals surprising economics for agent deployment.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'MCP is dead. Long live the CLI',
    href: 'https://ejholmes.github.io/2026/02/28/mcp-is-dead-long-live-the-cli.html',
    author: 'EJ Holmes',
    teaser:
      'Why CLI-based patterns are winning over MCP for building AI agents and what it means for the tooling landscape.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Thinking tools: How to identify assumptions by distorting time',
    href: 'https://www.jonesabi.com/blog/thinking-tools-how-to-identify-assumptions-by-distorting-time',
    author: 'Abi Jones',
    teaser:
      'A practical technique for exposing hidden assumptions in your thinking by playing with timescales.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'AI should help us produce better code',
    href: 'https://simonwillison.net/guides/agentic-engineering-patterns/better-code/',
    author: 'Simon Willison',
    teaser:
      "Agentic patterns aren't about replacing engineers. They're about building systems that elevate code quality and developer productivity.",
    tags: ['ai', 'testing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Management In The Age Of AI',
    href: 'https://staysaasy.com/management/2026/03/12/ai-management.html',
    author: 'Stay SaaSy',
    teaser:
      'The role of managers is evolving with AI, not disappearing. What changes and what stays the same.',
    tags: ['ai-impact', 'leadership', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      'How The New York Times is scaling Unit Test Coverage using AI Tools',
    href: 'https://open.nytimes.com/how-the-new-york-times-is-scaling-unit-test-coverage-using-ai-tools-fa796bf9b8d2',
    author: 'New York Times Engineering',
    teaser:
      "AI tools are helping engineers write better tests at scale, tackling one of engineering's persistent blind spots.",
    tags: ['testing', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      'The Reason Most People Are Terrible Communicators (And How to Fix It)',
    href: 'https://alifeengineered.substack.com/p/the-reason-most-people-are-terrible',
    author: 'A Life Engineered',
    teaser:
      "Being right doesn't matter if nobody understands what you're saying. Learn the core gap between clarity and correctness.",
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Seven Years to TypeScript: Migrating 11,000 Files at Patreon',
    href: 'https://www.patreon.com/posts/seven-years-to-152144830',
    author: 'Patreon Engineering',
    teaser:
      'A decade-long journey of migrating an entire codebase to TypeScript reveals lessons about gradual modernization at scale.',
    tags: ['architecture', 'frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'What Really Happens in a Board Meeting',
    href: 'https://blog.kevingoldsmith.com/2026/02/18/what-really-happens-in-a-board-meeting/',
    author: 'Kevin Goldsmith',
    teaser:
      'Behind the polished presentations and formal agendas lies a messier reality about how decisions actually get made in board meetings.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Relocating Rigor - The Phoenix Architecture',
    href: 'https://aicoding.leaflet.pub/3mbrvhyye4k2e',
    author: 'AI Coding',
    teaser:
      'True rigor in modern systems often looks like apparent recklessness. The Phoenix Architecture challenges conventional wisdom about structure and control.',
    tags: ['architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Becoming an AI-first software-intensive company',
    href: 'https://janbosch.com/blog/index.php/2026/02/03/becoming-an-ai-first-software-intensive-company/',
    author: 'Jan Bosch',
    teaser:
      "Transforming into an AI-first company isn't about tools. It's about fundamentally rethinking how software gets built and how engineering teams organize around that change.",
    tags: ['ai', 'org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Thoughts on slowing the fuck down',
    href: 'https://mariozechner.at/posts/2026-03-25-thoughts-on-slowing-the-fuck-down/',
    author: 'Mario Zechner',
    teaser:
      'A reflection on the cost of constant acceleration and what happens when you deliberately choose to slow down.',
    tags: ['wellbeing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'When a Manager Should Step In',
    href: 'https://www.dein.fr/posts/2026-03-17-when-a-manager-should-step-in',
    author: 'Charles-Axel Dein',
    teaser:
      'Knowing when to intervene as a manager is a skill distinct from knowing how. The difference between micromanagement and appropriate guidance lies in recognizing which moments actually require your involvement.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How To Handle Overly Confident And Combative Colleagues',
    href: 'https://news.theuncommonexecutive.com/p/how-to-handle-overly-confident-and',
    author: 'The Uncommon Executive',
    teaser:
      'When you need something from a defensive or hostile coworker, transaction-focused approaches backfire. The strategy requires reframing the relationship before the ask.',
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Anatomy of the .claude/ Folder',
    href: 'https://blog.dailydoseofds.com/p/anatomy-of-the-claude-folder',
    author: 'Daily Dose of DS',
    teaser:
      'The .claude folder is where you configure your entire Claude Code experience. How CLAUDE.md, custom commands, skills, agents, and permissions work together.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Claude Code - The Practical Guide',
    href: 'https://pro.academind.com/p/claude-code-the-practical-guide',
    author: 'Academind',
    teaser:
      'A hands-on guide to making Claude Code part of your actual development workflow.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'use(): The Hook That Breaks the Rules (On Purpose)',
    href: 'https://saschb2b.com/en/blog/use-hook-react',
    author: 'Sasha Baranov',
    teaser:
      "React's use() hook reads promises and context at render time without the complexity of useEffect. The missing piece that finally makes async patterns feel native to component rendering.",
    tags: ['react', 'frontend'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Better, Faster, and (Even) More',
    href: 'https://randsinrepose.com/archives/better-faster-and-even-more/',
    author: 'Rands',
    teaser:
      "A relentless focus on velocity led to building more interesting, random, and useless scripts and tools than ever before. Sometimes the best learning comes from building things that don't need to exist.",
    tags: ['delivery'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title:
      'The Alignment Tax: What a Real CTO Relationship Looks Like vs. a Fake One',
    href: 'https://insideproductorg.substack.com/p/the-alignment-tax-what-a-real-cto',
    author: 'Inside Product',
    teaser:
      'When a CTO is genuinely aligned with the business, the entire organization temperature shifts. Misalignment creates hidden friction that compounds across teams.',
    tags: ['leadership', 'org-design'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Reinventing the Pull Request',
    href: 'https://lubeno.dev/blog/reinventing-the-pull-request',
    author: 'Lubeno',
    teaser:
      'Code review catches bugs, but great review reduces comprehension debt. PRs should help teams understand the codebase faster, not just validate changes.',
    tags: ['testing'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Components of A Coding Agent',
    href: 'https://magazine.sebastianraschka.com/p/components-of-a-coding-agent',
    author: 'Sebastian Raschka',
    teaser:
      "Coding agents work when they combine three things well: tools, memory, and repository context. Understanding these components explains why some agents fail and others don't.",
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'How to be a Web Developer',
    href: 'https://stuffeverybodyknows.com/',
    author: 'Laurie Voss',
    teaser:
      "A roadmap for the career arc beyond your first years in web development, from someone who's lived it.",
    tags: ['career'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Harness Engineering for Coding Agent Users',
    href: 'https://martinfowler.com/articles/harness-engineering.html',
    author: 'Martin Fowler',
    teaser:
      'Building reliable systems around AI agents requires intentional design patterns. Harness engineering treats the agent as a fallible component in a larger architecture.',
    tags: ['agents', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Reflection is a Crucial Leadership Skill',
    href: 'https://blog.kevingoldsmith.com/2026/04/01/reflection-is-a-crucial-leadership-skill/',
    author: 'Kevin Goldsmith',
    teaser:
      "Leaders who pause to examine what worked and what didn't gain insight that keeps them from repeating mistakes and compounds their effectiveness.",
    tags: ['leadership'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: "Your Engineers Aren't Lazy, Your Codebase Is Punishing Them",
    href: 'https://piechowski.io/post/codebase-drag-audit/',
    author: 'Piechowski',
    teaser:
      "Technical debt isn't an engineering morale problem. It's a code problem. A quick audit reveals whether you're fighting the system or the people.",
    tags: ['architecture'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'The Middle Loop',
    href: 'http://annievella.com/posts/the-middle-loop/',
    author: 'Annie Vella',
    teaser:
      'Time investment shapes thought patterns, which compound into skill. Where you focus your hours is where your expertise emerges.',
    tags: ['career'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Say the Thing You Want',
    href: 'https://terriblesoftware.org/2026/04/01/say-the-thing-you-want/',
    author: 'Terrible Software',
    teaser:
      "Your silence at work isn't protecting you. It's costing you. Ask for what you actually need.",
    tags: ['leadership', 'career'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'AI Is Really Weird',
    href: 'https://www.wheresyoured.at/ai-is-really-weird/',
    author: 'Ed Zitron',
    teaser:
      'AI systems behave in ways that defy intuition and resist simple categorization. Understanding their weirdness is essential for anyone building with or around them.',
    tags: ['ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
  {
    title: 'Good Taste the Only Real Moat Left',
    href: 'https://rajnandan.com/posts/taste-in-the-age-of-ai-and-llms/',
    author: 'Raj Nandan',
    teaser:
      "AI commoditizes competence, but judgment becomes scarce. The real edge isn't in output quality but in pairing taste with context and the conviction to build something meaningful.",
    tags: ['ai-impact', 'ai'],
    addedAt: '2026-04-08T22:28:03+02:00',
  },
];
