---
title: "How Software Engineers Should Adapt to AI: A Living Career Guide"
description: "Will AI replace software engineers, and what should you do about it? A continuously updated guide from three working developers: the economics, the hiring data, the skills gaining and losing value, and concrete career moves, drawn from 22 episodes of the ADI Pod."
slug: "ai-developer-careers"
keywords: "how should software engineers adapt to AI, will AI replace software engineers, software engineer career advice AI, how to stay relevant as a developer, AI-proof developer skills, future of software engineering jobs 2026, AI replace developers, future of software engineering AI, AI developer jobs, AI coding career impact, developer skills AI age, SignalFire engineering hiring, Ramp AI adoption headcount, entry-level engineering jobs AI, AI jobs wipeout, EY CEO survey headcount, Ford grey beard engineers, permanent underclass, Fernando Borretti, AI productivity paycheck, Humlum Vestergaard Denmark, Seattle Tech Week hiring survey, AI hiring interviews 2026, whiteboard interviews return, vibe-coded take-home, tech industry sadness, workism, bullshit jobs, developer autonomy, tech disillusionment, goat farm escape fantasy, agent orchestration middle management, AI middle manager, senior IC delegation, first-time manager training, end of programming, Paul Dix, Bun rewrite Rust, Fable V, refinement durable skill, Meta Project OT, AI-native reorg backfire, cancelled layoffs, Cat Hicks, psychology of software teams, effortful learning, learning opportunities skill, metacognition, developer skill assessment, brains in jars, 10x engineer myth, DHH pencils down, hand-written code, price of AI falling, taste and judgment, unverifiable work, theory of constraints, brain sandwich, Matheus Lima, Scott Aaronson, take responsibility for AI output, is prompting a skill, farrier to mechanic, AI coding agents productivity study, Jellyfish data, Chen and Stratton, code review bottleneck, more code not more software, How employment is changing at Anthropic, Anthropic agent hours, Anthropic junior hiring, creative use of AI tools, bottlenecking the agents, how software engineering is changing, Neil Kakkar, Pragmatic Engineer tale of two eras, 11x pull requests, engineers without product managers, AI era knowledge transfer, Devon Estes bad ideas that aren't bad anymore, no peer code review with AI, self-reviewed pull requests, T-shaped engineer AI, build vs buy with AI, problem finding, AI skips problem finding, Rachel Thomas fast.ai, Getzels Csikszentmihalyi art students, automation vs collaboration agents, Arvind Narayanan collaboration agents, research taste, DeepSeek engineer, Liu Shengyu, Fred Gao, kernel engineer automated by AI, Big Sleep Theory, teaching AI your own job, generating training data"
lastUpdated: "2027-01-01"
ogImage: "/og/ai-developer-careers"
---

**Short answer: AI isn't replacing software engineers wholesale, but it is replacing the part of the job that used to define it.** Writing code is becoming cheap, fast, and increasingly done by agents. Deciding what to build, directing and verifying the agents, and owning the result are becoming the job. The hiring data through 2026 shows engineering holding up better than the panic predicted, while the work itself changes underneath it. The developers doing well are the ones moving toward judgment, verification, and domain knowledge on purpose rather than waiting to be pushed.

The short version of what to do, each expanded [below](#what-to-actually-do):

- **Move up from writing code to directing and verifying it.** Refinement, review, and knowing what "done" looks like are the durable skills.
- **Invest in work with no answer key.** Anything verifiable is getting cheap fast. Taste, judgment, and domain expertise are not.
- **Learn on purpose.** AI makes you feel more competent than you are. Build in deliberate practice so your skills don't quietly atrophy.
- **Treat agent supervision as management.** Scoping, delegation, and review are now IC skills, whether or not you wanted to manage.
- **Don't anchor your career to one framework or tool.** Even Rails' creator stopped writing Ruby.
- **Pick a seat with autonomy.** Much of the gloom in tech is about control over your work, not AI itself.

This page is a living guide. We update it after every episode of the ADI Pod that touches developer careers (22 so far), so it holds three working developers' running argument rather than a one-time prediction. Predictions about AI timelines have a half-life shorter than the gap between model releases. Frameworks, data, and practitioner observations hold up better, so that's what this guide is built from.

## Economic Frameworks for AI's Impact on Developer Jobs

The career impact conversation gets stuck in a binary — "AI will replace developers" vs. "AI is just a tool" — that ignores the actual economics of how automation affects labor markets. Three frameworks from economics provide more useful mental models.

### Workflow Automation Convexity

[Workflow automation convexity](/glossary/workflow-automation-convexity/) is probably the most important concept in this guide, and it comes from Philip Trammell's paper "Workflows and Automation."

The core insight: automating individual tasks within a workflow produces near-zero labor savings as long as any remaining step still requires a human. But the jump from "almost fully automated" to "fully automated" causes sudden, total displacement.

Consider a five-step deployment workflow: write code, write tests, code review, QA, deploy. If AI handles four of those five steps, you still need a human for the fifth. The labor savings are modest. But the moment AI can handle all five — and the moment anyone trusts it to — the displacement is sudden and complete.

This explains why the career impact feels simultaneously overblown and underestimated. We're in the long flat part of the curve where AI handles many individual tasks but few complete workflows. The transition to the steep part will not be gradual. We covered this in [Episode 14](/episodes/14-crabby-rathbun-model-councils-why-you-want-more-tech-debt/).

### The Jevons Paradox for Code

The Jevons paradox, originally observed about coal consumption in 19th-century England, states that making a resource cheaper to use increases total consumption rather than decreasing it. Applied to software: if AI makes code dramatically cheaper to produce, we should expect more total software, not less.

Steven Sinofsky made this argument explicitly in ["Death of Software: Nah"](https://hardcoresoftware.learningbyshipping.com/p/238-death-of-software-nah) (covered in [Episode 15](/episodes/15-convincing-ai-the-earth-is-flat-inference-at-17k-tokens-sec-and-an-agile-manifesto-for-the-agentic-age/)): PCs didn't kill mainframes. E-commerce didn't kill retail in 20 years. Media death was declared prematurely in every generation. His prediction: more software, not less, with AI moving up the stack and domain expertise becoming more important.

The historical track record supports this. Every prior technology that made a category of work cheaper (spreadsheets, word processors, databases, web frameworks) resulted in more of that work being done, not less. Whether AI follows the same pattern or breaks it is the trillion-dollar question.

### Comparative Advantage

David Ricardo's comparative advantage theory (yes, from 1817) is more relevant than most modern AI career takes. The core idea: even if one party is better at everything in absolute terms, both parties benefit from specializing in what they're relatively best at.

Applied to AI and developers: even if AI becomes absolutely better than humans at writing code, humans may retain a comparative advantage in understanding business context, navigating organizational politics, making judgment calls under uncertainty, and building trust with stakeholders. Whether those comparative advantages are valuable enough to sustain current employment levels is a different question — but the framework prevents the fallacy of assuming that "AI can code better" automatically means "developers are unnecessary."

We discussed this in [Episode 14](/episodes/14-crabby-rathbun-model-councils-why-you-want-more-tech-debt/).

### The Pit Crew: Forward Deployed Everybody

Scott Werner's ["Here Comes Forward Deployed Everybody"](https://worksonmymachine.ai/p/here-comes-forward-deployed-everybody) (covered in [Episode 26](/episodes/26-llm-neural-anatomy-with-david-noel-ng-forward-deployed-everybody-running-llms-at-home/)) names the new role the prior frameworks gestured at: as Salesforce moves to an API-only data model, every department needs a "pit crew" engineer who plugs the company's marketers, lawyers, and salespeople into the agent layer. Werner traces the title to Palantir — originally "delta," then "forward deployed engineer," now generalized — and Stripe is already shipping the role under "AI Forward Deployment Specialist."

The Jevons-paradox argument splits cleanly here. Rahul reads it the agents-only way (per Jasmine Sun: more of the thing, but not necessarily more humans doing it) — pit-crew capacity scales via more agents, not more hires. Shimin reads it the humans-with-AI-glue way — marketers and lawyers still won't vibe-code their own UIs, so the bottleneck moves to people who understand both the domain and the MCP/agent layer. Either way, the SI ecosystem that grew around Salesforce admins for the last twenty years is the closest historical analog — and the warning embedded in the analog is real: bringing every integration in-house re-learns the lesson "this is why we paid a vendor" the hard way.

## What the Data Actually Shows

### The Block Signal

Block (Square/Cash App) laid off 45% of its workforce — approximately 4,000 employees — explicitly citing AI productivity gains. The stock surged 24% on the announcement. Covered in [Episode 16](/episodes/16-pentagon-anthropic-drama-verified-spec-driven-development-and-interview-with-martin-alderson/).

This is the market signal that matters most: Wall Street rewards headcount reduction attributed to AI. Whether Block's actual productivity gains justified a 45% reduction is almost beside the point. The incentive structure is now visible. Other CEOs have seen the stock reaction. Expect more announcements that frame layoffs as AI-driven efficiency, regardless of whether the underlying reality is that clean.

The pattern scaled up in [Episode 45](/episodes/45-anthropics-s-1-amazons-ai-memo-to-engineers-de-slopped-qwen-claude-auto-evals/). On October 26 Microsoft made a Voluntary Exit Offer to about 60,000 employees, more than a quarter of its 223,000 staff, in participating teams including Copilot, Xbox, Windows, finance, and HR, at level 70 and below, which reaches up to vice presidents ([Reuters, via Business Insider](https://www.reuters.com/technology/microsoft-is-offering-buyouts-around-60000-employees-business-insider-reports-2026-10-26/)). It follows an earlier 2026 buyout round for about 8,750 retirement-age employees and July's 4,800 layoffs. Reuters frames it as containing costs to fund AI investment; the hosts' open question is whether this is AI productivity showing up in headcount or cost cover for capex. Shimin's Seattle view: a lot of experienced engineers with vested options are about to be on the market, and some of them will start companies.

### The Anthropic Survey

[Anthropic surveyed their own engineers](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic) — people working at one of the frontier AI labs — and found that only 0-20% of tasks could be fully delegated to AI. The rest still required human involvement. From [Episode 5](/episodes/5-how-anthropic-engineers-use-ai-spec-driven-development-and-llm-psychological-profiles/).

Two ways to read this: the optimistic reading is that developer work is more complex and judgment-heavy than the replacement narrative suggests. The pessimistic reading is that Anthropic's engineers are working on frontier problems that are harder to automate than typical enterprise CRUD development. Both readings are probably partially correct.

[Episode 44](/episodes/44-how-anthropic-works-in-2026-the-most-important-mech-interp-paper-of-the-year/) brought the follow-up, and this time it's employment data, not a survey. ["How employment is changing at Anthropic"](https://www.anthropic.com/research/employment-at-anthropic) draws on Anthropic's own usage, output, calendar, and hiring records. By August, interactive agent hours outnumbered employee hours six to one (19 to one in research organizations), and commits per engineer were up 5.1x since December 2025. About a third of ML managers and a fifth of software engineering managers say they're hiring less because of AI. For technical roles, hiring managers note whether candidates have "demonstrated creative use of AI tools" about three times as often as in 2024, and interview feedback increasingly rewards autonomy and judgment over domain expertise. The constraint moved to people: interactive Claude sessions sit about 80% idle waiting for human input, and as one engineer put it, people are "bottlenecking the agents." Shimin's read is that 5x the commits hasn't made anyone a 10x engineer. Dan's is that deciding what to build is still a human process, and it takes time. Anthropic's own conclusion is the middle-manager thesis below, in its own words: "Individual contributors orchestrating teams of agents look more like managers in terms of the knowledge they need and the interdependencies in their work."

[Episode 45](/episodes/45-anthropics-s-1-amazons-ai-memo-to-engineers-de-slopped-qwen-claude-auto-evals/) added the management side of the same picture. Amazon's engineering leadership published [its memo to SDEs and SDMs](https://www.aboutamazon.com/news/company-news/amazon-software-engineer-role-guideline-ai) on revising the Software Development Engineer role guideline. The guideline avoids defining good AI practice, because any definition would "look antiquated by this time next year," and anchors on what isn't changing: impact on customers, businesses, and teams. The honest passage is about measurement. Amazon would rather be measured by long-term outcomes but uses input metrics like token usage and throughput metrics like code changes, which it calls "deeply flawed" and keeps because they still correlate with outcomes. The asks for engineers are concrete. Learn the tools on your production work and be able to name a task where they helped and one where they didn't. If your work doesn't benefit from current AI tooling, "that is a finding, not a failing. Document why, share it with your community of peers, bring it to your manager, and work to find solutions." Get closer to the customer and the product, because the engineers nearest the business get the most out of agentic development. And for leaders, make time for people to learn, which Shimin contrasted with the shops that push the tools down and raise expectations in the same meeting: new tool, same deadline, assumed speedup, crunch. Dan's caveat is that Amazon is still using the benchmarks it just called flawed.

### SWE-bench Doesn't Reflect Reality

A METR study analyzed SWE-bench-passing pull requests and found that most would not have been accepted by actual repository maintainers. The failures weren't functional — the code worked. They were about code quality, style, and architectural fit. From [Episode 18](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/).

This matters because SWE-bench is the benchmark that AI coding companies use to claim parity with human developers. If "passing SWE-bench" means "generates code that works but wouldn't survive code review," the gap between AI capabilities and real-world replacement is wider than the benchmarks suggest. We've been [benchmaxxed](/glossary/benchmaxxed/).

### The Confidence Inflation Effect

The Wharton paper ["Thinking, Fast, Slow, and Artificial"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6097646) found a 12-percentage-point boost in user confidence when AI provides answers, regardless of accuracy. People treat AI outputs like authoritative reference material, even when the AI is wrong. From [Episode 19](/episodes/19-thinking-fast-slow-and-artificial-meta-s-trouble-with-rogue-agents-and-fomo-in-the-age-of-ai/).

The career implication: the developers who thrive with AI assistance are the ones who maintain independent judgment. The ones who defer — who experience [cognitive surrender](/glossary/cognitive-surrender/) — will gradually lose the skills that make them valuable. The gap between the two groups widens over time.

[Episode 30](/episodes/30-fable-5-ban-metas-ai-gulag-elias-thorne-loop-engineering/) extended this from a confidence bump into a full breakdown. Christopher Koch's paper ["Beyond the Steeper Curve"](https://arxiv.org/html/2603.29681) argues AI doesn't merely steepen Dunning-Kruger — it causes [metacognitive decoupling](/glossary/metacognitive-decoupling/): observable output and self-assessment shoot up together while actual understanding and calibration stall or decline. In one cited study, AI raised everyone's scores *and* everyone overrated themselves, flattening the curve. The career-management implication Koch draws — and the one most teams are getting wrong — is that AI-assisted *productivity* and genuine *competence development* are now separate outcomes that need separate tracking; optimizing the first does nothing for the second and may quietly erode it. It's the measurable version of the skill-atrophy worry in the FAQ below.

### The Resilience Data

[Episode 32](/episodes/32-glm-5-2-undercuts-opus-self-rewriting-harness-ai-out-persuades-humans-prompt-injection-as-role-confusion/) brought the first broad 2025 hiring datasets, and they push against the replacement narrative from two directions. [SignalFire's data (via TechCrunch)](https://techcrunch.com/2026/06/24/ai-was-supposed-to-kill-engineering-jobs-but-new-data-suggests-theyre-the-most-resilient/) found software engineering was the *most resilient* job function of 2025 — roughly 55% of new hires across the companies tracked — with large firms trimming while early-stage startups expanded engineering headcount. And [Ramp's payroll data](https://ramp.com/data/heavy-ai-adopters-hire-more) shows firms that adopt AI (top 30% of AI spend; concretely, ≥$30 per employee per month) grow headcount 10.2% over the following two years, with entry-level headcount growing 12% post-adoption. The catch is in the composition: entry-level *share* of hires falls from 50% among never-adopters to 34% among high-intensity adopters — hard numbers for the "senior engineers are more in demand, not less" thesis. Two caveats from the episode: the data doesn't split traditional software engineers from ML-infrastructure roles (though Rahul's live fact-check of Ramp's interactive breakdown found bachelor's degrees, not PhDs, dominating hires), and Shimin's Jevons-paradox hypothesis — engineering is merely the *first* function to see adoption-driven hiring, with design and product to follow as they go AI-first — is consistent with the data but not yet proven by it.

The management corollary landed in the same episode's listener mail: ChainGuard CEO Dan Lorenc told employees engineering managers should rank around the 50th percentile of Claude Code usage — leaders well below it "are leading a transformation they haven't experienced themselves." AI fluency is becoming a management requirement, not just an IC skill.

### The Jobs Panic Reverses

[Episode 33](/episodes/33-gpt-5-6-sol-meta-s-video-game-gulags-know-your-unknowns-the-permanent-underclass/) caught the replacement narrative reversing in the data. An [EY survey (via MSN/WSJ) found the share of CEOs who expect AI investment to significantly cut headcount fell from 46% in January 2025 to 20% by May 2026](https://www.msn.com/en-us/money/careersandeducation/big-tech-has-suddenly-flipped-on-the-ai-jobs-wipeout-scenario/ar-AA27hbnR) — Big Tech quietly walking back the wipeout thesis it spent a year selling. The concrete case in the same segment: Ford rehired the "grey beard" engineers it had automated away after the AI it put on QA kept failing — a P&L saving that reversed into a P&L cost. Shimin's read is that the CEOs are either waking up from AI psychosis or from an ordinary hype cycle; either way, the headline number moved the opposite direction from the panic, even as the underlying workflow changes keep accelerating.

Post-Processing put the productivity side of the same question on firmer footing. An [Okane write-up](https://okaneland.com/study/ai-productivity-roi-at-work/) built on Humlum & Vestergaard's Denmark study — unusually granular national time-use data — found AI saves ~2.8% of working hours in AI-exposed industries, and almost none of it reaches the paycheck. The 2026 revision ("Still Waters, Rapid Currents") reframes the thesis: the real change is work being reorganized below the measurable surface. The career-capture takeaways: stack AI on repeated, high-volume tasks so small percentages compound into real hours; solo builders and strong salary-negotiators capture the 3–7% gain most directly (though solo builders also eat their own token bill); and, as Rahul put it, converting the speedup into money you can actually measure is itself the job. It's the practitioner-level version of [workflow automation convexity](/glossary/workflow-automation-convexity/) — the upside is real, but it accrues to whoever is positioned to capture it, not automatically to everyone who got faster.

The doom-scenario bookend came via Rahul's long-awaited segment on Fernando Borretti's ["No One Escapes the Permanent Underclass"](https://borretti.me/article/no-one-escapes-the-permanent-underclass). The Valley's work-or-be-locked-out story assumes a [permanent overclass](/glossary/permanent-underclass/) of AI-company insiders sitting on top; Borretti's move is that if AI genuinely does everything, that overclass has no more function than a modern aristocrat — no military to fund, no officers to supply — and even perfect alignment doesn't save the pyramid. The hosts' read: the framing was always more anxiety-marketing than economics, and the career advice that falls out of it — grind infinitely or be discarded — is exactly backwards.

### More Code, Not More Software

[Episode 43](/episodes/43-openai-fires-its-safety-researchers-agentic-primitives-more-code-not-more-software/) brought the cleanest firm-level measurement yet of what coding agents change. Fiona Chen and James Stratton (Harvard) used [Jellyfish data from 718 firms and about 300 million work events](https://fion.ac/jellyfish.pdf). In the 12 months after a firm adopted coding agents, lines of code rose 30%, commits 20%, and pull requests 23%. Jira issues resolved per worker rose about 3%, which isn't statistically significant; the confidence interval rules out anything above roughly 12%. Review absorbed the difference: review time up 49%, comments per PR up 35%, and 14% more of the workforce doing reviews ([Ars Technica](https://arstechnica.com/ai/2026/10/ai-coding-agents-generate-more-code-but-not-more-software/)).

Rahul expects agents to take over review and the bottleneck to clear, though per Ars, 80% of the firms already use AI code review and AI writes only 23% of review comments. Dan's next bottleneck is operations: someone has to maintain the long tail of bespoke software that cheap code makes possible. Shimin's harder question is how long translating business requirements into code, the bulk of developer work, stays a job. Dan's answer, from helping non-technical people who get stuck even with Claude: today, yes. In a year, probably not.

## How AI Is Changing the Developer Role

The most visceral change isn't about job loss — it's about job transformation. Across multiple episodes, the hosts converged on a framing that captures the emotional reality: AI is pushing developers up the abstraction ladder, whether they want to go or not.

[Episode 8](/episodes/8-ai-acquisitions-everyone-s-a-staff-engineer-now-and-building-a-technical-writing-agent/) referenced the article "Everyone is a Staff Engineer Now" — the idea that AI tools make day-to-day work resemble staff-level architecture and oversight rather than hands-on implementation. [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/) made the emotional subtext explicit: "reduced dopamine from not doing work with your own hands."

This isn't abstract. The show dedicated a segment to "Mourning the Craft" in Episode 13, referencing Nolan Lawson's post "We mourn our craft." A reading of Tennyson's "Ulysses" served as the episode's emotional capstone — a response to the grief of watching creative control migrate to machines.

The "8 Levels of Agentic Engineering" framework from [Episode 18](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/) (via Bassim Eledath) maps the progression explicitly:

1. **Autocomplete** — Copilot v1
2. **Chat-connected code** — early Claude Code, Cursor
3. **Context engineering** — CLAUDE.md, agents.md, MCP setup
4. **Harness engineering** — Gas Town, Pi Agent, custom wrappers
5. **Background agents** — concurrent autonomous agents
6-8. **Autonomous teams → dark factories** — increasingly human-free

Most developers are somewhere between levels 2 and 4. The discomfort they feel is the transition from "I write code" to "I direct agents that write code." Whether that transition represents career growth or craft dissolution depends on your perspective — and, increasingly, on your employer's perspective.

Jamie Hurst's "Is This Sustainable?" (covered in [Episode 28](/episodes/28-claude-opus-4-8-undocumented-claude-code-features-eval-harness-for-ai-skills-pope-on-ai/)) sharpens the senior-engineer version of this shift. Seniors absorbed AI's rising stakes years before juniors did; one senior plus an LLM now drives the technical direction a squad or two used to, with intent translated into prompts instead of people. The internal-sales step — write the RFC, make the slides, shop it around — collapses into "just build the damn thing" and let people play with it. The unsettling part Hurst names: AI depth is *perishable*, maybe irrelevant in 18 months, so the durable skills are taste and judgment — which, as a colleague put it, were always what you were hired for. That reframes the skill-atrophy worry below: the thing to protect isn't your knowledge of this month's model, it's the judgment that outlives it.

### Why Is Everyone in Tech So Sad? The Autonomy Variable

[Episode 37](/episodes/37-claude-watermarks-zucks-superintelligence-essay-zeds-zdb-multi-agent-turf-wars/) took the mood head-on via Noema's ["Why Is Everyone in Tech So Sad?"](https://www.noemamag.com/why-is-everyone-in-tech-so-sad/) — the article behind every knitting coworker and woodshop Slack channel. Its causal chain: Derek Thompson's *workism* (the white-collar job as substitute church, supplying meaning and community that religion used to), Graeber's bullshit jobs, rest-and-vest, promotion-driven development — and then AI as the shock that breaks the faith. The article's sharpest question: does something feel off about having someone or something else execute nearly all the work, even if the end product didn't feel very meaningful to begin with? That's the "mourning the craft" thread above, restated as a crisis of belief rather than a loss of dopamine.

The hosts accept the diagnosis and dispute the timeline. Dan dates the disillusionment to COVID — lockdown re-taught knowledge workers that hobbies, the joy of process, exist. Shimin pushes it back to 2017-18, when the escape fantasy was already every developer's open secret (the article literally names quitting to start a goat farm in Washington; between his 130 tomato plants and the microgreens rack next to the podcast rack, he feels seen). Their counter-diagnosis is the career-relevant part: the missing variable is **autonomy**, not AI. Give the same person the same tools plus customer contact and ownership of outcomes — a startup, the only developer at a small business — and most of the sadness evaporates; AI even amplifies that autonomy by letting one empowered person do what used to take a team. Game developers prove the inverse price point: badly paid, badly overworked, and empowered — which is exactly why the market doesn't have to pay them more. The pragmatic read: if your day-to-day is promotion-driven development inside an org that hasn't restructured to hand developers the autonomy AI makes possible, the hollowness may be big tech's version of knowledge work, not knowledge work itself — and the fix is a different seat, not a different industry.

### You Too Can Be a Middle Manager

[Episode 38](/episodes/38-ai-homework-atrophy-github-commits-double-nick-muy-sit-down-ai-sandbagging/)'s sit-down with Nick Muy (CISO & VP of Platform Engineering, strut.io) names what the flow-state mourning above turns into in practice: "Whether or not you asked for it, you too can be a middle manager." Watch a developer running a fleet of coding agents and the day is scoping, delegating, reviewing, and mediating — the first-line manager job description, with processes for direct reports. Nick's sharpest observation is who it's happening to: super-senior engineers who took IC roles specifically to avoid managing people, now doing management work all day at IC expectations and with IC support — none. He recognizes the feeling from his own first people-manager job ("What is this? What am I doing?"). The structural problem: the industry spent decades learning that first-time managers fail without support, then made every strong IC a first-time manager in roughly eighteen months, while engineering ladders still measure none of the skills that now predict throughput — scoping, delegation grain, verification discipline, knowing when to intervene. Nick's honest coda cuts both ways: on the comprehension problem of codebases growing ten million lines a week, "I was a lot more hopeful when I wrote this. Solutions? Not many" — and maybe the orchestration-maximalist direction is itself wrong: "go figure it out, take the guardrails off."

### Refinement Is the Durable Skill

[Episode 39](/episodes/39-metas-ai-backfires-glm-5-3-flash-openais-jalapeno-chip-the-end-of-programming/)'s Post Processing segment took on the essay everyone forwards with a subject line like "we're done": [Paul Dix's "The End of Programming"](https://pauldix.com/the-end-of-programming), anchored by the Bun 1.4 rewrite — one developer pointed Fable V at a million-plus lines of Zig and got a working Rust port in ~7,000 commits over 11 days, for roughly $165K in API costs. The part the subject line leaves out: it then took two months of agentic refinement before it shipped. "We're not talking about a lights-out AI dark factory for code." The career read is the one this page keeps arriving at from different directions: writing was never the durable skill — verification, direction-giving, and refinement are, and a port with a well-tested end state is precisely where AI is strongest today, while fuzzy greenfield criteria still fail. Rahul's honest counterpoint deserves the record: with longer-horizon agents and a known end state, even refinement may need less human in the loop a year from now. Dix himself expects "organizational inertia will likely mean another decade of humans writing code by hand" — and the same week gave that inertia a number. Meta's AI-native Project OT produced 220% more code changes, 36% more shipped features, 40% more incidents, and a cancelled second layoff round. File it next to the EY survey flip and Ford's grey-beard rehires: the wipeout keeps getting postponed by organizations discovering the bottleneck was never typing speed.

### Pencils Down: When the Rails Creator Stops Writing Ruby

[Episode 41](/episodes/41-meta-muses-0-day-dhhs-rails-world-keynote-gpt-6-astra-the-llmentalist-effect/) covered [DHH's Rails World 2026 keynote](https://rustify.rs/articles/rails-world-2026-keynote-dhh-hey-rust-ai-agents), which Shimin called a funeral oration for writing code by hand. The creator of Ruby on Rails told a Rails conference that only about 3% of the code he wrote in the last two years was Ruby. 37signals is moving its back ends to Rust and its front ends to native apps wherever it can. His summary: hand-written code is no longer an economically productive enterprise, we had a great run, and it's pencils down. Shimin's reaction was "it feels bad, but I can't say I disagree." The open question is who Rails is for when its creator's own company stops using it. Framework loyalty is a weaker career anchor than it used to be (see [Framework-specific expertise](#framework-specific-expertise) below).

The same episode's Post Processing segment suggests where value goes next. [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought) measures the cost of fixed AI performance falling about 13x a year. Shimin's corollary: anything with an objective, verifiable answer that can be RL'd for may stop being scarce within a few years, so the rare and valuable work becomes the unverifiable kind, like taste, judgment, and creativity. Rahul's counterweight is that in the real world intelligence is rarely the bottleneck anyway. The people who changed things usually weren't the smartest in the room. They knew how to play to their strengths and get things done. We worked through the full argument, with a year of earlier episodes behind it, in [Build As If Tokens Were 1000x Cheaper](/blog/plunging-price-of-ai-tokens/).

### "We Understood It and Take Responsibility for It"

[Episode 42](/episodes/42-ai-safetys-conflict-of-interest-gemini-4-argon-the-brain-sandwich-agent-trading/) brought the shortest version of this page's advice so far. Matheus Lima's [brain sandwich](/glossary/brain-sandwich) is brain, then AI, then brain: understand the problem before you prompt, delegate the build, then understand the output before anyone else sees it. Scott Aaronson's ["The Age of Wonders and Terrors"](https://scottaaronson.blog/?p=10062) shows the same norm arriving in mathematics, where papers now include statements like "our main result came entirely from GPT-6, but we understood it and take responsibility for it." Understanding the work and owning it is the part of the job that doesn't transfer to the model. Shimin's version for developers: if the AI wrote the code and you didn't bother to understand it, what are you there for?

The hosts split on what's left to be skilled at. Dan brought a Hacker News story about a farrier whose family became mechanics once cars arrived. Shoeing horses was a skill and so is fixing cars, and Dan thinks using AI is one too, with a difference: none of the earlier tools offered to do your thinking for you. Shimin isn't sure prompting counts as a skill, since the chats behind AI's math breakthroughs mostly said some version of "try hard and don't give up," and developers now point agents at code with "make it faster and don't stop until you do." Rahul expects thinking and doing to stay linked, since there's only so much of the world you can model in your head. If AI takes the doing, he expects new jobs to form where the two still meet.

### A Tale of Two Eras: 11x the Pull Requests, and the Bill

[Episode 48](/episodes/48-how-ai-changed-building-software-perplexitys-decider-model-tokenizer-free-llms/) read the essay that won The Pragmatic Engineer's fifth-anniversary contest, Neil Kakkar's ["How software engineering is changing: a tale of two eras"](https://newsletter.pragmaticengineer.com/p/how-software-engineering-is-changing). It's the most useful kind of evidence for this page: one engineer, three companies, his own numbers. At Bloomberg, with about 20,000 people, every team had a PM. At PostHog one PM covered several teams, and he read every pull request that came in. At Tano, a startup of about ten, there is no PM at all, a code-review agent runs in CI, and human review is optional. By his count he shipped 2.4x more PRs at PostHog than at Bloomberg, and ships 11x more at Tano than at PostHog. A migration that took PostHog a year takes Tano a few weeks.

He also publishes the bill, which most essays in this genre skip. He works on three to five things at once and calls the context switching thrashing. Shared context across the team is thinning out. In one fast migration he missed some guardrails and creators were paid twice. His own guardrails are worth copying: the work laptop stays at the office, agents run overnight, and he stops around 6 pm.

The hosts argued about what the numbers show. Dan's question is how much of the 11x is AI and how much is a ten-person startup, since small teams have always outshipped big ones. Shimin thinks an engineer who is also the product manager, cut off from what the rest of the company is doing, risks being worse at both jobs. Dan's answer was "that's not necessarily true." Rahul split the role in two: the product-owner work of breaking down and delivering what's next is moving to engineers, while the product-manager work of connecting what different teams are doing still needs someone. Dan added a data point of his own from that week. His first big handoff of the AI era was an hour-long knowledge-transfer meeting in which not a single line of code came up. It was concepts, direction, and why the decisions were made. If that's what a handoff looks like now, explaining a system without pointing at its code is a skill worth practicing.

### Bad Ideas That Aren't Bad Anymore

[Episode 50](/episodes/50-anthropic-delays-its-next-model-fine-tuning-qwen-on-one-gpu-models-as-dependencies/) covered Devon C. Estes's ["Bad ideas that aren't bad anymore,"](https://devonestes.com/bad-ideas-that-arent-bad-anymore) a list of rules he has dropped after fifteen years of being paid, as he puts it, at least partly for having good instincts. Three are gone outright. Nobody on his team reviews anybody else's PRs: Claude opens the PR, the engineer who owns the ticket reviews it, and that engineer merges once CI is green and the automated review is clean. There is still a second set of eyes on every change. The author is Claude and the reviewer is the human who owns the ticket. The team splits across separate streams of work, because asking Claude to bring you up to speed on a colleague's feature takes minutes. And nobody is told to go deep on one technology, though he still wants strong engineering fundamentals, "because that's where I think we as humans offer the most value right now." Four more are on his watch list: rewriting from scratch, building instead of buying, building it three different ways, and introducing a language nobody on the team knows. He says the team is one month into the review change.

Rahul added his own limits. Rewrites can work, and [Bun's Zig-to-Rust port](https://bun.com/blog/bun-in-rust) is his example, but he wouldn't want anyone rebuilding a load balancer when a vendor has the scale and the hard-won lessons. He expects roles to keep blending past product and design into marketing and sales, and reads the job worry as a short-term one. Shimin's takeaway: nothing about this new shape of work is specific to software. Hand it to a bright twenty-something graduate with instructions to figure it out and they could, which he called shocking.

### The Blade Nobody Uses: Teaching the Model Your Own Job

[Episode 53](/episodes/53-googles-gemini-4-code-breach-neutrino-2-review-the-trouble-with-ai-benchmarks/) read a year-end essay from inside a lab, Fred Gao's English version of Liu Shengyu's ["Inside the Mind of a DeepSeek Engineer."](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer) Liu is "the former captain of Peking University's Weiming Supercomputing Team," joined DeepSeek in April 2025, and "was responsible for delivering the primary attention kernel for DeepSeek V4.1." In the first half of 2026 he felt there wasn't a kernel in the world he couldn't write. In the second half, AI moved from the peripheral tasks of kernel development into the design and implementation of the kernels themselves. His line for it: "My blade may still be as sharp as ever, but no one in this age uses blades anymore." His job now is teaching DeepSeek's models to write kernels, "despite knowing full well that I am hastening the day I lose my job." He reviews agent trajectories, generates training data, refines skills and gives feedback, and suspects that "a great many jobs in the future will boil down to generating training data." He says he can't afford the "Big Sleep," the increasingly popular idea that you might as well rest and wait for a better model, because if nobody does the work now, "those 'models we'll have by then' will never come into existence." His peace with it: "Of course I'd rather not be overthrown. But if I must be overthrown, I'd like to be the one who overthrows me."

Shimin read the Chinese original, where the blade is a treasured one with something close to sacred about it, and heard every developer's version of the line: "I may still be an amazing developer, but nobody cares anymore." Dan's read is that AI engineers are only now catching up to a feeling the rest of the industry has had for a year and a half or more: "Welcome to the party."

## Developer Skills That Are Gaining Value in the AI Age

### Domain expertise and product thinking

As AI handles more implementation, the human value shifts toward knowing what to build and why. Sinofsky's prediction (Episode 15): domain expertise becomes more important as AI moves up the stack. The [ThoughtWorks Future of Software Engineering retreat](https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future%20_of_software_development_retreat_%20key_takeaways.pdf) reached the same conclusion, noting the emergence of the "design engineer" — a role combining design sensibility with engineering capability.

### Problem finding

[Episode 52](/episodes/52-gpt-6-3-astra-vs-opus-5-6-why-ai-skips-problem-finding-pre-training-misalignment/) covered Rachel Thomas's ["AI Undermines Decades of Research on Effective Problem Solving,"](https://www.fast.ai/posts/2026-12-09-problem-finding/) from her NeurIPS 2026 Education Track keynote. Thomas wrote the fast.ai essay behind [dark flow](/glossary/dark-flow/), which the show covered in Episode 12. Her claim this time is that "the hardest part of solving most problems is... finding the right problem to solve," while current AI models "are built to take a well-defined problem with clear constraints and output a solution." The oldest evidence is from art school. In the 1960s, Getzels and Csikszentmihalyi gave students at the School of the Art Institute of Chicago an hour to draw a still life from a collection of 27 objects. A board of art critics rated the students who spent the most time choosing and arranging, the problem finders, as more original and aesthetically compelling. Five years after graduation the problem finders had more successful art careers, and the students who spent the least time on it were the most likely to have left the field. Industrial design shows the same thing as co-evolution: the problem and the solution change each other as you work. Thomas quotes Arvind Narayanan at ICML 2026: "Properties like reliability that are very important for automation agents could actually be a hindrance for a collaboration agent." Automation and collaboration agents, he says, should be trained, scaffolded and evaluated differently, and Thomas's charge is that "industry executives have made concrete decisions to prioritize automation over alternate goals."

Dan's version is the group-project teammate who takes the brief, disappears, and comes back with the whole thing done, and he thinks it explains some of his friction with LLMs. It is also why he has been using Sonnet for well-defined tasks where he doesn't want Opus's problem solving. Shimin heard the art study as a story about taste: the students arranging objects were training it. He has watched research agents run so far ahead that he lost the thread, and his fix is the lasagna version of the [brain sandwich](/glossary/brain-sandwich/). The agent finds the papers closest to his question and he reads at least the introduction and summary of each, then it finds existing code and datasets and he reads again, one layer at a time. He also runs a research-coach skill forked from Cat Hicks's [Learning Opportunities](https://github.com/DrCatHicks/learning-opportunities) that stops to quiz him, and says the hard part is not skipping the quiz: "That discipline, I think it's gonna be really important to become a good collaborator with your agent." One of his guesses at why the industry went the automation way is cost: a long RL task is a cheaper benchmark than paying thousands of people to work alongside a model.

### Spec writing and verification

If the developer's job is increasingly about directing agents, the quality of that direction becomes the bottleneck. Spec-driven development (covered across Episodes 5, 15, and 16) positions specification writing as the new center of rigor. VSDD adds adversarial verification as a formal skill. The developer who can write a tight spec and systematically verify agent output against it is more valuable than the developer who can implement the spec manually.

### Context engineering

[Episode 18](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/) positions context engineering — the art of setting up CLAUDE.md files, configuring MCP servers, designing prompt chains, and managing agent state — as a distinct skill category. A coworker of the hosts analyzed 4.5 years of PRs to create a personalized coding style document for AI priming. That's context engineering in practice.

### Agent supervision: the middle loop

[The middle loop](/glossary/the-middle-loop/) — the work of overseeing agents, which sits between the inner loop (writing code) and the outer loop (product planning) — is an entirely new cognitive burden that didn't exist two years ago. The ThoughtWorks retreat identified it as a first-class skill area, and it's one that has no established curriculum or career ladder yet.

### Security and trust frameworks

The Stanford Law paper "Built by Agents, Tested by Agents, Trusted by Whom?" raises the question of legal liability for AI-generated code in production. Legal frameworks and insurance haven't caught up. The developer who understands agent trust boundaries, permission models, and liability exposure brings a skillset that's becoming essential as organizations ship agent-written code to production.

## Developer Skills That Are Losing Value to AI

### Pure implementation

The entire "everyone is a staff engineer" framing implies that translating well-defined specs into code — the core of junior-to-mid-level engineering work — is rapidly commoditizing. This doesn't mean implementation skill is worthless. It means implementation alone, without architectural judgment or domain expertise, is losing its premium.

### Framework-specific expertise

[Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/) raised a subtle point: AI may freeze software innovation at whatever paradigm the training data captures. The model knows React because the training data is full of React. It knows jQuery patterns for the same reason. Deep expertise in a specific framework becomes less differentiating when the AI also knows that framework — and potentially more dangerous if it means you're building on a fossilized paradigm.

### Code review as mentoring

The traditional model of senior engineers mentoring juniors through code review is under pressure from two directions: agents generate too much code for manual review to scale, and automated review tools are improving. Episode 15 flagged "loss of mentoring through code review" as a significant risk identified by the ThoughtWorks retreat.

## Hiring and Interviewing Software Engineers in the AI Age

If AI changes how developers work, it also changes how developers should be hired. The current default — LeetCode-style algorithmic puzzles in a shared editor — was already a poor proxy for day-to-day work in 2024. In 2026, with agents writing the bulk of implementation code, it's actively misleading.

ML engineer [Nathan Lubchenco](https://nathanlubchenco.substack.com/), on [Episode 23](/episodes/23-why-models-over-edit-your-code-meta-keystroke-surveillance-interviewing-engineers-in-the-ai-age/), made the case for a different approach in ["Interviewing Software Engineers in the Age of AI"](https://nathanlubchenco.substack.com/p/interviewing-software-engineers-in). The high points:

**Take-home tests over LeetCode.** Performance-anxiety-laden hour-long puzzles in front of a hostile interviewer have always been a noisy signal for what an engineer can actually do. Take-homes let candidates use the tools and workflow they're actually familiar with, then a follow-up discussion lets the interviewer probe whether the candidate understood what they produced and can navigate trade-offs. The conversation about the work, not the work itself, is where most of the signal lives.

**Bring your own harness.** If your daily workflow is Claude Code with a customized superpowers/brainstorming skill, the ability to sketch a design plan, then iterate on an implementation plan — that's the workflow you should be evaluated using. Stripping it away to test you in a "neutral" Google Doc is the modern equivalent of handing someone a typewriter and asking them to write production code. Lubchenco's caveat (which deserves underlining): this raises an equity concern, since not everyone has had access to a $200/mo Claude Max subscription to develop a personal harness. The fix is for hiring companies to provide API keys so candidates can practice on the best models for at least a couple of weeks before the interview.

**"Uninterested in AI tools" is a strong no — even for great engineers.** This was the most provocative claim, and Lubchenco wrote it before the broader industry started mandating AI usage. The reasoning is forward-looking: an engineer who is uninterested in agentic coding *today* may still be a fine engineer today, but the gap will compound over six months. Hiring is a multi-year bet, not a snapshot.

**Cathedral builders vs. bazaar shopkeepers.** The personality split predicts adoption better than skill level. Engineers who fundamentally enjoy *the craft of writing code* (cathedral builders) tend to resist agents because the act of typing is part of the value they take from the work. Engineers who fundamentally enjoy *shipping value* (bazaar shopkeepers) tend to adopt agents because the agents reduce the gap between idea and shipped feature. Both are valid orientations, but the bazaar-shopkeeper personality is more compatible with the way the work is moving.

**Show your prompts (sometimes).** A debate that surfaced in the same episode: should pull requests include the agent prompt and conversation history? Two camps are forming — one treats agent-assisted commits as "your" code and reviews them as such, the other includes the full transcript for transparency. For coworker review, Lubchenco was lukewarm on transcript inclusion (the calibration challenge is too hard — you can't tell if a verbose conversation reflects skill or struggle). For interviews, though, he saw real value in seeing how a candidate pushes back on the model. The interview question that most engineers are bad at, and that matters most: when did you tell the agent it was wrong, and why?

**Code review as the current bottleneck.** Lubchenco's blunt take: agents are already better at code review than most engineers, because they catch higher-leverage bugs while humans get distracted by subjective preference issues. A teammate who is excellent at code review is currently the highest-value hire on most teams. But this may be a transitional bottleneck — by late 2026, the agents may close the gap on review too.

The deeper claim Lubchenco made on the show: agents are now consistently better at coding than even senior ML engineers, by their own admission. His prediction: late-2026 may be when models cross the median software engineer. If that holds, hiring conversations need to stop treating AI tooling as an optional accessory and start treating it as the primary surface where engineering skill is exercised.

### Field Notes from Seattle Tech Week: How Startups Actually Hire Now

[Episode 36](/episodes/36-pacing-the-frontier-anthropic-models-go-rogue-why-software-factories-fail-math-in-the-age-of-ai/) added primary data to Lubchenco's framework: Shimin spent Seattle Tech Week surveying founders, hiring managers, and engineers about their actual workflows (startup-heavy, not an unbiased sample — his caveat). Ranked as hiring managers ranked them: technical skill still leads, but it has moved from LeetCode to architecture and system design — ideally with scar tissue, a story about a technically-correct-but-practically-flawed decision that burned you. Product and customer obsession second; AI fluency ("being AI-pilled") third; mission alignment and soft skills round it out, with one founder specifically wanting candidates who had already built something in the product space. The cautionary tale: a founder hired a principal engineer off a take-home the candidate had vibe-coded, and fired them inside two months — costly and embarrassing — which is part of why in-person whiteboarding is coming back (Shimin's happy about it; the two-way design conversation is the point). Larger companies still run LeetCode-ish processes with AI-enabled design questions bolted on, which surfaces a problem nobody has standardized: who grades how well you use AI, when "are you using AI like I am" is the new tabs-versus-spaces? And despite the equity argument for take-homes with provided API keys having reached a few companies, almost nobody reviews a candidate's actual AI interaction history — everyone still grades outputs. One CTO ran the exception: a continuously updated process benchmarked against candidate batches to keep a live distribution of how devs actually perform. HackerRank as a hiring philosophy — but at least an honest one.

## New Roles and Career Structures

### The design engineer

The ThoughtWorks retreat envisions role convergence: designers who code and engineers who design, collapsed into a single role. This aligns with the "domain expertise becomes more important" thesis — understanding the user's problem is more valuable than implementing a solution when AI can handle implementation.

### AI tokens as compensation

[Episode 19](/episodes/19-thinking-fast-slow-and-artificial-meta-s-trouble-with-rogue-agents-and-fomo-in-the-age-of-ai/) reported on companies offering AI token budgets as part of total compensation. Some are using leaderboard systems to track AI usage. The framing question: "Are AI tokens the new signing bonus or just a cost of doing business?" The fact that the question is being asked at all signals that AI compute is becoming a component of developer productivity, not just a tool.

[Episode 27](/episodes/27-openai-beats-musk-gemini-3-5-flash-and-ai-burnout-mitigation/) caught the pendulum starting to swing back. Microsoft reportedly cancelled Claude Code subscriptions for many engineers after their token costs exceeded the cost of the human developers — the first visible sign that "measure productivity by token count" has a ceiling. In the same episode, two burnout posts ([Evil Martians](https://evilmartians.com/chronicles/ai-assisted-engineers-are-burning-out-is-this-fine), [Siddhant Khare](https://siddhantkhare.com/writing/ai-fatigue-is-real)) named the mechanism the leaderboard framing ignores: when the incentive is to push as many tokens as you can but the engineer's own sense of value is still tied to shipping something good, the gap reads as burnout — a 2026 restatement of the "mourning the craft" grief above. The token-budget-as-comp question is real, but ep-27's signal is that the metric self-corrects once finance notices the bill.

### The AI fluency pyramid

The [AI fluency pyramid](/glossary/ai-fluency-pyramid/) (from Brex's CTO James Reggio, covered in [Episode 11](/episodes/11-ai-fluency-pyramid-unrolling-the-codex-agent-loop-and-claude-code-s-secret-swarm-mode/)) provides a framework for assessing organizational AI integration levels. It's useful for individual career planning too: where are you on the pyramid? Where does your organization expect you to be? Where is the industry moving?

## The Counterarguments

It would be intellectually dishonest not to present the case that the displacement fears are overblown.

### "Software is not dead"

Sinofsky's historical argument deserves real weight. Every "death of X" prediction has been wrong — PCs didn't kill mainframes, e-commerce didn't kill retail within 20 years, media death was declared prematurely in every generation. The base rate for "this technology will fundamentally restructure this labor market within 5 years" is very low.

### Comparative advantage preserves jobs

Even if AI is better at everything in absolute terms, humans retain relative advantages in certain tasks. As long as there are tasks where the human advantage is largest (relative to AI), there's a role for human labor. The question is whether those tasks are the ones we currently call "software engineering" or something different.

### Agents aren't ready

[Episode 11](/episodes/11-ai-fluency-pyramid-unrolling-the-codex-agent-loop-and-claude-code-s-secret-swarm-mode/) referenced the article ["Are AI agents ready for the workplace? A new benchmark raises doubts."](https://techcrunch.com/2026/01/22/are-ai-agents-ready-for-the-workplace-a-new-benchmark-raises-doubts/) SWE-bench PRs wouldn't pass human review. Autonomous agents still need significant supervision. The gap between demos and production is wider than the hype suggests.

### Revenge of the juniors

[IBM is hiring juniors](https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future%20_of_software_development_retreat_%20key_takeaways.pdf) (noted in Episode 15, via the ThoughtWorks retreat findings). This pushes back against the narrative that only senior engineers survive the AI transition. The argument: juniors who grow up using AI natively may be better adapted to the new workflow than seniors who learned to code without it.

### Learning on Purpose: The Psychologist's Version

[Episode 40](/episodes/40-the-psychology-of-software-teams-with-dr-cat-hicks/) handed the skill-atrophy question to someone who studies it for a living: Dr. Cat Hicks, author of [*The Psychology of Software Teams*](https://www.routledge.com/The-Psychology-of-Software-Teams/Hicks/p/book/9781032963389). Her starting point is pushback against what she calls the deficit mindset ("we will just lose all our skills, our brains will melt"). She doesn't think the answer is that no one can learn anymore, but she also doesn't think today's AI tools are built to help developers learn; they're built for production. So she built [learning-opportunities](https://github.com/DrCatHicks/learning-opportunities), a Claude/Codex skill that turns the files you're already in into a 10–15 minute deliberate-practice exercise. The career-relevant parts of the conversation:

- **Effortful learning is where careers get made.** Shimin's own read of his career: the best work came from going deep and struggling with a problem. Cat's addition is that we're bad at telling what helps us learn. Fluent output feels like progress, so we skip the strategies that work: quizzing ourselves, sketching the architecture before implementing it.
- **Metacognition is the trainable skill.** Working memory and creativity are hard to change. Metacognitive strategy (calibrating what you actually know) isn't, and it predicts life success. It's the cheapest defense against the [decoupling](/glossary/metacognitive-decoupling/) the confidence-inflation data above describes.
- **Nobody can measure their own skills.** There are assessment inventories for CS students and almost nothing for working professionals. Cat, a former assessment scientist, wants to build tools developers could use on themselves over time. Dan's aside: that might fix interviewing too.
- **The lone genius was never the model.** Cat's "brains in jars" organization values developers as fungible cognition while stripping out the social problem-solving that actually produces good software. The 10x-engineer myth sticks because grinding alone pays off for individuals in unfair circumstances, but the healthier ways of working "win out evolutionarily speaking across groups of people."

The hosts' answers to her question back ("what are you actually learning right now?") make a decent short list for anyone: Shimin is learning to spot when the AI is being sycophantic and where an output went off the rails, and Dan is learning to manage [cognitive debt](/glossary/cognitive-debt/) on codebases he only understands through a mental model shared with the chat.

## What to Actually Do

The frameworks and data above point to a fairly consistent set of moves. Roughly in order of how soon they pay off:

**1. Move from writing code to directing and verifying it.** The Bun rewrite took 11 days to write and two months to refine. The durable work is the refinement: writing clear specs, knowing what verification looks like, and catching where the output went wrong. If you can write a tight, testable spec and check an agent's work against it, you can direct any agent, current or future.

**2. Keep your own judgment in the loop.** AI raises your confidence about 12 percentage points regardless of whether it's right, and it can decouple how competent you feel from how competent you are. Treat AI output as a draft, not an answer. Read the diffs. Don't merge what you can't explain. The [brain sandwich](/glossary/brain-sandwich) is the short version: brain, then AI, then brain.

**3. Learn on purpose.** Fluent output feels like learning, and it usually isn't. Cat Hicks's rhythm is about 45 minutes of agentic coding, then a 10–15 minute exercise where you rebuild the mental model yourself. Quiz yourself, sketch the architecture before implementing it, and periodically build something with the agent closed.

**4. Invest in work with no answer key.** Anything with a verifiable answer can be trained for, and the price of AI performance is falling about 13x a year. Domain expertise, product sense, taste, and judgment about what's worth building stay scarce. You were always hired for those things. Now they're most of what's left.

**5. Build middle-loop and management skills.** Running agents is first-line management: scoping tasks, choosing the delegation grain, designing review workflows, knowing when to intervene, and spotting [dark flow](/glossary/dark-flow/). Engineering ladders don't measure these yet, so getting good early is a real edge.

**6. Don't anchor your career to a framework or tool.** DHH now writes about 3% of his code in Ruby. Claude Code, Cursor, and Codex keep converging. Build skills that transfer across languages and agents, not muscle memory for one product.

**7. Get fluent in the economics.** Know what your AI workflows cost, which tasks need a frontier model and which a cheap one handles fine, and how to turn a speedup into an outcome someone can measure. As Rahul put it, capturing the gain is itself the job.

**8. Choose a seat with autonomy.** The missing variable in most tech disillusionment is ownership: customer contact and control over outcomes. AI amplifies that autonomy where it exists. If your current seat doesn't have it, the fix may be a different seat, not a different industry.

**9. Watch for the convexity.** Automation looks harmless while any step still needs a human, then displacement arrives all at once. If your role is mostly implementing well-specified tickets with few judgment calls, that workflow is closer to the steep part of the curve than it looks.

## Frequently Asked Questions

### Will AI replace software engineers?

Not wholesale, at least not on the evidence so far. SignalFire found software engineering was the most resilient job function of 2025, the share of CEOs expecting AI to significantly cut headcount fell from 46% to 20% between January 2025 and May 2026, and Meta's attempt to go AI-native produced more code and more incidents, and then a cancelled layoff round. What AI is replacing is the implementation part of the job. Some roles will be displaced suddenly once their whole workflow can be automated, and entry-level hiring is shrinking as a share of new hires. The engineers most at risk are the ones whose work is mostly turning well-specified tickets into code.

### How should software engineers adapt to AI?

Move toward the work that cheap AI makes more valuable: directing and verifying agents, domain expertise, and judgment about what to build. Keep learning on purpose so your skills don't atrophy behind fluent AI output. Treat agent supervision as a management skill, and avoid tying your career to a single framework or tool. The [What to Actually Do](#what-to-actually-do) section above has the full list.

### What skills will still be valuable when AI is cheap?

Skills without an objective answer key. AI gets cheap fastest on verifiable tasks like math and code, because those can be trained against a checker. Taste, product judgment, domain knowledge, coordination, and accountability resist that. Verification itself also gains value, because someone has to decide whether the cheap output is right. We make the full case in [Build As If Tokens Were 1000x Cheaper](/blog/plunging-price-of-ai-tokens/).

### Is it still worth specializing in a programming language or framework?

Less than it used to be. Models know popular frameworks as well as most specialists, and DHH told Rails World 2026 that only about 3% of the code he wrote in the last two years was Ruby. Deep knowledge of how systems work (performance, data modeling, security, failure modes) still transfers. Knowing one framework's API by heart is losing its premium.

### Should I learn to code if I'm starting my career now?

Yes, but also learn to write specs, understand systems design, and develop domain expertise. The coding itself may become increasingly automated, but understanding what code does and why is the foundation for every other skill in this guide. Don't learn to code as a career destination — learn to code as a tool for understanding systems.

### Are companies really laying off engineers because of AI?

Some are, and more claim to. Block cut 45% of its workforce citing AI and its stock rose 24%, which tells every CEO that markets reward AI-attributed layoffs. But the follow-through has been mixed. Ford rehired engineers after its AI QA kept failing, Microsoft pulled Claude Code licenses when token costs passed the cost of the engineers, and Meta's AI-native reorg ended with a cancelled second layoff round. Expect more AI-framed layoff announcements regardless of whether the productivity is real. If your role is mostly translating well-defined requirements into code, invest in the higher-level skills now.

### How do I show AI skills in a job interview?

Hiring managers in our Seattle Tech Week survey ranked architecture and system design first, ideally with a story about a decision that burned you, then product sense, then AI fluency. Be ready to explain how you use agents, when you overrode one, and why. A vibe-coded take-home you can't explain is a liability: one founder hired a principal engineer off one and let them go within two months, which is part of why in-person whiteboarding is coming back.

### What about senior engineers — are they safe?

Safer than juniors for now, but not immune. The review fatigue problem (Amazon requiring senior sign-off on all AI changes, discussed in [Episode 17](/episodes/17-slop-garbage-collection-cleanroom-rewrites-and-will-claude-ruin-our-teams/)) suggests that "human reviewer" alone isn't a sustainable role. Seniors need to be architects, not just reviewers. The ones who combine deep technical judgment with domain expertise and organizational trust will be fine. The ones who are primarily gatekeepers may find their gates automated.

### Is the "everyone is a manager now" thing good or bad?

Both. For people who enjoy systems thinking, architectural decisions, and directing work — it's a promotion. For people who love the craft of writing code with their own hands, it's a loss. There's no right answer here, and pretending the emotional dimension doesn't matter is dishonest. Some of the most productive developers I know are genuinely mourning the craft, and that grief deserves acknowledgment even as they adapt.

### How do I avoid skill atrophy?

Periodically do work without AI assistance. Not as a Luddite gesture — as deliberate practice. The 39% assessment score from Anthropic's research shows what happens to skills you don't exercise. Close Claude Code, open a blank file, and implement something from scratch. If it feels hard, that's the signal that you've been accumulating [cognitive debt](/glossary/cognitive-debt/) and the exercise is exactly what you need. You don't need to go fully unplugged, either: Dr. Cat Hicks's rhythm from [Episode 40](/episodes/40-the-psychology-of-software-teams-with-dr-cat-hicks/) is about 45 minutes of agentic coding, then a 10–15 minute [learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) exercise built from the files you're working in. In her words, "it doesn't have to be like five hours." For the organizational version, Glyph's [list of what a serious AI product would look like](https://blog.glyph.im/2026/09/serious-ai-product.html), from [Episode 42](/episodes/42-ai-safetys-conflict-of-interest-gemini-4-argon-the-brain-sandwich-agent-trading/), asks for simulator training like pilots get, so the first time you fight a real fire isn't the first time you've seen how the system works.

---

*This guide synthesizes content from Episodes 8, 11, 12, 13, 14, 15, 16, 18, 19, 23, 26, 27, 28, 30, 32, 33, 36, 37, 38, 39, 40, 41, 42, 43, 44, and 45 of the ADI Pod. Updated October 2026.*
