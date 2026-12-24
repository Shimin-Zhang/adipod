---
title: "AI Coding Agents Compared: Claude Code, Codex, Cursor, Pi Agent, and the Rest"
description: "A practitioner's comparison of AI coding agents — what each tool actually does well, where they fall short, and why the moat might not be in the tooling."
slug: "ai-coding-agents-compared"
keywords: "Claude Code vs Cursor, AI coding agent comparison, best AI coding tool, Claude Code vs Codex, AI coding agent review 2026, On-My-Pi, OMP, Pi-based coding agent, hash-anchored patches, ast-grep, Databricks coding agent benchmark, GLM 5.2, agent ops, OpenAI pulls models from Cursor, SpaceX Cursor acquisition, model access risk, Anthropic pretraining research block, Expanding our safeguards on AI research, Sam McCandlish, Claude Opus 5.6 classifier, Opus 5.6 reroutes to Opus 5.5, silent safeguard weakened responses, compute multipliers"
lastUpdated: "2026-12-24"
ogImage: "/og/ai-coding-agents-compared"
---

AI coding agents are tools that use large language models to write, edit, and execute code on behalf of developers. The major options in 2026 include Claude Code (Anthropic), Codex (OpenAI), Cursor, Pi Agent, Gemini CLI, and others — each with different interaction models, strengths, and trade-offs. This comparison is based on hands-on experience shipping code across 25 episodes of the ADI Pod, not benchmark scores.

The AI coding agent market has a benchmarking problem: every tool claims SWE-bench superiority, every launch post uses the word "revolutionary," and the actual experience of using these tools day-to-day bears approximately zero resemblance to the marketing.

We've used Claude Code, Codex, Cursor, Pi Agent, Gas Town, Open Code, Gemini CLI, and Kiro CLI across 25 episodes. Not as reviewers testing features for a week. As practitioners shipping code on real projects. The differences between these tools are real, but they're not the differences the comparison posts focus on.

Here's what actually matters when choosing an AI coding agent.

## Terminal vs. IDE vs. Cloud: Which AI Coding Agent Type Is Right for You?

Before comparing individual tools, the more important decision is which paradigm fits your workflow. The three paradigms aren't just UI preferences — they imply different models of human-agent interaction.

**Terminal agents** (Claude Code, Pi Agent, Codex CLI, Gemini CLI, Kiro CLI) run in your terminal. You interact through text. The agent reads files, runs commands, and makes changes directly on your filesystem. The workflow feels like pair programming with someone who happens to be very fast at typing.

**IDE agents** (Cursor, Copilot, Windsurf) embed in your editor. The agent sees what you see and suggests changes inline. The workflow feels like autocomplete on steroids — the agent is reactive, responding to what you're doing rather than pursuing independent tasks.

**Cloud agents** (Codex cloud mode, Devin) run asynchronously in sandboxed environments. You give them a task and come back later. The workflow feels like delegating to a remote contractor.

The hosts of this show strongly prefer terminal agents. Not because terminal agents are objectively better — because they match how we think about coding tasks. Your mileage will vary, and that's fine.

## [Claude Code](https://claude.ai/code)

We've covered Claude Code more than any other tool, so this section has the most nuance. See also the dedicated [Claude Code guide](/topics/claude-code-guide/) for deeper coverage.

### Strengths

**Initiative.** Opus 4.6 in Claude Code takes genuine initiative. It will run tests, interpret failures, fix issues, and present finished work — not just generate code and ask what to do next. In [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/), the contrast with Codex was stark: "Instead of automatically releasing the coding swarm, [Codex] does a section of the work and asks me, do you want to continue? Whereas Claude Code with 4.6 just did the whole thing, beginning to end, and then verified its work."

**Permissions model.** The dual-track permission system (rule-based + ML classifier, revealed in the [source code leak](/episodes/20-claude-code-source-leak-emotion-concepts-in-llms-and-surprising-facts-ais-know-about-us/)) creates muscle memory. Martin Alderson noted in [Episode 16](/episodes/16-pentagon-anthropic-drama-verified-spec-driven-development-and-interview-with-martin-alderson/): "I've got so used to Claude Code and the permissions model. When I switched even to Codex, which has come on loads, I don't know, it just doesn't quite gel right."

**Skills ecosystem.** The ability to create and chain skills — covered in depth in [Episode 6](/episodes/6-gpt-5-2-claude-skills-and-hacker-hall-of-fame/) — extends Claude Code beyond a coding tool into a general-purpose agent framework. MCP integration, channels, scheduling, and the /insights command add more capability than most users will ever use.

**Plan mode.** Opus 4.6 proactively drops into plan mode for complex tasks, writes plan files that survive context resets, and follows them across sessions. This is the best answer to the context window problem that any tool currently offers.

### Weaknesses

**Context visibility.** You don't know how much context you've consumed until the model starts degrading. No progress bar, no warnings. Kiro CLI shows context usage from the start — Claude Code doesn't, and it matters.

**Token cost.** Upgrading from the $20/week plan to Max to access Opus 4.6 is a meaningful cost increase. Dan mentioned being "low on the Claude subscription totem pole" and rationing Opus usage in [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/).

**Scaffolding overhead.** This is the philosophical critique: Claude Code has accumulated a lot of tooling infrastructure (MCP, skills, swarm mode, channels, plugins). When the model is intelligent enough, that scaffolding may hinder more than it helps. More on this in the Pi Agent section.

## [OpenAI Codex](https://openai.com/index/codex/) (GPT-5.x)

### Strengths

**SWE-bench scores.** GPT 5.3 Codex scored slightly higher than Claude on SWE-bench — "for the first time," as noted in [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/). Whether SWE-bench scores predict real-world performance is a [separate question](/glossary/benchmaxxed/).

**Transparency about prompts.** OpenAI open-sourced their Codex model prompts as markdown in the Codex repo. The prompt is only 80 lines long. Notable instructions include: prefer rg over grep for speed, and avoid "AI slop" in frontend design. Covered in [Episode 11](/episodes/11-ai-fluency-pyramid-unrolling-the-codex-agent-loop-and-claude-code-s-secret-swarm-mode/).

**Convergence with Claude Code's UX.** The biggest compliment we can give Codex 5.3 is that it feels much more like Claude Code now. The gap has narrowed substantially.

### Weaknesses

**More hand-holding.** Codex asks for more feedback during execution. Claude Code will go beginning to end and verify; Codex pauses for confirmation. Whether this is a feature (safety) or a bug (friction) depends on your trust level.

**Less muscle memory.** Switching from Claude Code to Codex is higher-friction than expected, even when the capabilities are similar. The permissions model and interaction patterns are different enough that the transition cost is real.

### Harness Engineering

OpenAI's "harness engineering" blog post (covered in [Episode 17](/episodes/17-slop-garbage-collection-cleanroom-rewrites-and-will-claude-ruin-our-teams/)) describes their philosophy of building structured harnesses around agent tool invocation — progressive tool access, structured documentation, and sandboxed environments. It's a sound approach, and the blog post is worth reading regardless of which tool you use.

## [Cursor](https://cursor.com/)

Cursor is the most prominent IDE-based agent and the one most people encounter first.

### Strengths

**Low barrier to entry.** If you already use VS Code, Cursor is the smallest conceptual leap. The agent is embedded in your editor, and the interaction model is familiar.

**Ambitious projects.** In [Episode 11](/episodes/11-ai-fluency-pyramid-unrolling-the-codex-agent-loop-and-claude-code-s-secret-swarm-mode/), Rahul mentioned Cursor's attempt to create an entire browser from scratch in a week — "and it took like a week or whatever." The project used significant open-source libraries (Servo's rendering code), but it demonstrates Cursor's capability for large-scope work.

### Weaknesses

**Funding concerns.** In [Episode 1](/episodes/1-ai-benchmarks-tech-radar-and-limits-of-current-llm-architectures/), the question was raised: "But will Cursor having no funding to do that?" — questioning Cursor's ability to compete with well-funded model providers like Anthropic and OpenAI who can bundle their own agents.

**Model access risk — realized.** [Episode 39](/episodes/39-metas-ai-backfires-glm-5-3-flash-openais-jalapeno-chip-the-end-of-programming/) covered the other shoe dropping: after SpaceX acquired Cursor for ~$60B, [OpenAI announced it will pull its models from Cursor by November 12](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/), citing terms-of-service history — with distillation as the unstated subtext. Episode 1's funding question got answered by acquisition; the new question is what an IDE agent's moat is when frontier labs can revoke its models at will. If you're choosing Cursor today, price in that its model menu is subject to inter-lab politics in a way Claude Code's and Codex's are not.

**IDE lock-in.** Terminal agents are editor-agnostic. Cursor ties you to their fork of VS Code. If you work across multiple editors or prefer Vim/Emacs/terminal workflows, Cursor doesn't fit.

The hosts don't use Cursor extensively. This section reflects that limited experience honestly rather than pretending to comprehensive coverage.

## [Pi Agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/) (Mario Zechner)

Pi Agent is the dark horse in this comparison, and the one that's most changed how I think about AI tooling.

### Architecture

Pi is radically minimal. Four layers: a unified model provider API, a terminal UI, a lightweight agent with a tiny system prompt, and a skills layer. The agent knows four things: read, write, bash, and skills. No MCP by default. No plan mode. Skills are built from markdown and bash scripts following Unix philosophy.

Compare this to Claude Code's feature list (MCP, skills, swarm mode, channels, scheduling, /insights, plugins, worktrees, coordinator mode, Kairos, dream mode) and the philosophical difference is stark.

### The foundation under OpenClaw

What most people don't realize is that Pi is the foundational layer that OpenClaw — the most widely adopted agentic coding framework, especially popular in China — is built on. OpenClaw wraps Pi's core with additional infrastructure: gateways, reverse proxies, management tooling, and a larger ecosystem of integrations. Pi is the heart and soul of OpenClaw, stripped down to its essentials.

I struggled with OpenClaw directly (covered in [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/)): you have to set up gateways and reverse proxies and then all this other management stuff, and it comes with lots of code you're never going to use. Pi takes the opposite approach — start minimal, add what you need through skills. If you want the OpenClaw ecosystem without the overhead, Pi is the answer. And despite the ecosystem size, OpenClaw isn't really enterprise-ready either — its security model wasn't designed for that context, and bolting enterprise security onto a framework that wasn't built for it is its own category of risk. As of [Episode 28](/episodes/28-claude-opus-4-8-undocumented-claude-code-features-eval-harness-for-ai-skills-pope-on-ai/), Shimin reports the harness now overtaking OpenClaw in San Francisco is Hermes, whose differentiator is a built-in rag/vector store for user preferences (a "Dialectic API") — so your memory and personalization follow you across model swaps, the same portability Pi gives you for the model itself.

NVIDIA built NemoClaw from scratch (covered in [Episode 18](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/)) — not a fork of OpenClaw, but a signal that the agentic coding paradigm OpenClaw popularized is being adopted as a first-class interaction model by infrastructure companies. NemoClaw is designed to work with NVIDIA's Nemo local models and their AI stack, ushering in a mode where the GPU vendor also owns the agent layer.

### Why it works

I prefer Pi Agent over Claude Code for non-coding tasks. I've built a memory skill, a Telegram skill, a research agent using curl, a cron agent, and a Gmail agent. The line from workflow automation to agent is easier than the other way around. Claude Code is more specific — it's a coding tool that can do other things. Pi is a general-purpose agent that happens to be good at coding.

The philosophical point (from [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/)): this may be the bitter lesson of AI tooling. When your agent becomes sufficiently intelligent, the additional scaffolding actually hinders it. Pi succeeds not despite its simplicity but because of it — less infrastructure means more of the context window is available for actual work.

### Limitations

Pi lacks the polish, community, and integration ecosystem of Claude Code. No built-in MCP support (you need a library). No plan mode (the model handles complexity through skills). No multi-agent coordination. For enterprise teams with established workflows, the setup cost is higher than Claude Code's.

### April 2026 update: OAuth revocation and the local-model fallback

In mid-April 2026, Anthropic began revoking third-party OAuth access for Claude Code subscriptions, which broke Pi Agent's ability to drive Opus 4.x through a personal Max plan ([Episode 22](/episodes/22-is-claude-opus-4-7-mythos-distilled-running-qwen-3-6-locally-and-the-ai-on-ai-arena/)). Shimin's workaround was to repoint Pi at Alibaba's open-source [Qwen 3.6 35B A3B](https://qwen.ai/blog?id=qwen3.6-35b-a3b) — a 35B-parameter mixture-of-experts model with 3B active params — running locally via llama.cpp + Unsloth GGUF at 90–95 tok/sec, and to register Claude Code itself as a tool Pi can invoke when it needs Opus-level horsepower. The setup is a useful proof point for the Pi philosophy: when the harness is minimal, swapping the underlying model (or layering a stronger model in as a tool) is a configuration change, not a rewrite. Anthropic was rumored as of recording to be reversing the revocation, but the takeaway holds either way — a local-model fallback is now table stakes for any Pi-style setup.

### May 2026 update: DeepSeek-V4 Flash at home on a Ryzen 395 Max

Dan reported in [Episode 26](/episodes/26-llm-neural-anatomy-with-david-noel-ng-forward-deployed-everybody-running-llms-at-home/) on running Antires's specialized DeepSeek-V4-Flash-only fork of llama.cpp on a 128 GB Ryzen AI Max+ 395. The architecture trick that makes it tractable on consumer silicon: Q2 quantization on the MoE front-end only, full-precision experts in the back, and SSD-cached prefills so the agent's huge system prompt isn't re-crunched per session. Result: ~210-250K usable context, ~10 tokens/sec, output quality subjectively pegged at Sonnet-4.5 level. Plugged into Pi Agent the same way Shimin's Qwen 3.6 setup was — tool calling works, it's a drop-in for casual coding use. Two-data-point trend with the Qwen 3.6 35B setup: local frontier-class inference on ~$2K consumer hardware is now table stakes, and the practical bottleneck has moved from "can it run" to "is the tok/s tolerable for an agent loop."

### June 2026 update: Hermes Agent and the batteries-included counterpoint

Where Pi argues for minimal scaffolding, [Episode 31](/episodes/31-grok-buys-cursor-midjourney-goes-hardware-hermes-agent-evaluation-driven-development/) gave the Tool Shed to the opposite philosophy: Nous Research's [Hermes Agent](https://hermes-agent.nousresearch.com/docs/), the harness Shimin had flagged a week earlier as overtaking OpenClaw in San Francisco. It ships everything in the box — built-in memory, a self-learning skill loop, cron scheduling, swappable external memory providers, and around 20 chat channels — where Pi ships read, write, bash, and skills. Dan's image for it was "parachuting in with sixteen crates of supplies and a film crew" instead of traveling light. The open question is the one the Pi section keeps raising: when the model is good enough, does all that bundled machinery save you setup or just become surface area you have to understand before you can trust it? Hermes and Pi now sit at the two poles of the harness-design argument.

### October 2026 update: Hermes dreams up its own skill

On [Episode 41](/episodes/41-meta-muses-0-day-dhhs-rails-world-keynote-gpt-6-astra-the-llmentalist-effect/), Dan reported back after running Hermes for a while. He has it hooked up to Telegram with a stealthy browser setup Claude helped build, and no access to his accounts. Mostly it watches products for announcements, releases, and price changes, and it's been good at that. His verdict is that Hermes leans more toward a Claude Code-style coding harness than a general assistant. The surprise was its "dreaming." After one product search, it reviewed what they'd done and wrote itself a `product update` skill in the background. The next time Dan asked it to watch something, it invoked a skill he didn't remember making. That's one useful self-written skill so far, which is a small sample, but it's the self-learning loop from the feature list actually working. Hooking it up to a local model is the next step, and Dan wants it a lot smarter before it gets anywhere near a credit card.

### July 2026 update: On-My-Pi (OMP) and the state of the CLI field

[Episode 34](/episodes/34-apple-sues-openai-boko-haram-s-frontier-ai-state-of-cli-coding-agents-global-workspace-in-llms/) took the Tool Shed through [arcbjorn's "The State of CLI Coding Agents in Mid-2026"](https://blog.arcbjorn.com/state-of-cli-coding-agents-2026), and the standout was **On-My-Pi (OMP)** — open source, built by a small team on top of Pi, and the most interesting attempt yet to add capability to Pi without adopting the Hermes everything-in-the-box philosophy. The feature list reads like a response to half the complaints in this guide: hash-anchored patches and ast-grep rewrites instead of raw text edits (cutting edit-token usage ~60% and dodging refactoring-alignment errors), agent-driven debuggers with real breakpoints, git as a first-class concept (unrelated changes split into separate commits instead of one vomited diff), cost-conscious model routing per subtask, an advisor model that reviews the primary generator mid-stream and can abort or inject corrections rather than letting it dump half an hour of wrong thoughts, SQLite-backed "hindsight" memory across sessions, and a built-in headless Chromium. The cost is exactly where you'd expect: OMP's system prompt runs ~22K tokens against Pi's ~2K (cached, but it crowds a small context window), and a general harness never fits any one model as tightly as Claude Code fits Claude. Two caveats from the episode: the post itself is AI-generated — Shimin's fourth hypothesis for why an unknown tool looks this good is that OMP simply has excellent agentic-search-engine optimization, all feature matrices and comparison tables — and the harness×model combinatorial explosion means nobody has benchmarked all these pairs, while SWE-bench's tiny mini-SWE-agent keeps doing surprisingly well anyway. Hold that thought for the Databricks numbers below.

## [GitHub Copilot](https://github.com/features/copilot)

### What it is now

Copilot occupies Level 1 (autocomplete) and Level 2 (chat-connected code) in the [8 Levels of Agentic Engineering](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/) framework. Dan's assessment in Episode 18: "Copilot came out and it was like, oh my gosh, this is saving me so much time because I can have it write a whole function in one go." That was revolutionary in 2023. It's table stakes in 2026.

### The terms of service problem

In [Episode 20](/episodes/20-claude-code-source-leak-emotion-concepts-in-llms-and-surprising-facts-ais-know-about-us/), news broke that Copilot's terms classify it as "for entertainment purposes only." The response: "Copilot is about as useful for actual work as certain news channels are as good as for actual news." The legal positioning reflects the broader industry's unwillingness to accept liability for AI-generated code — but Copilot's explicit disclaimer is unusually candid.

### The NPU opportunity

Dan speculated that Microsoft could use on-device NPUs to run a portion of Copilot responses locally, dramatically reducing cloud costs at Microsoft's scale. If this happens, it would give Copilot a cost advantage that cloud-only agents can't match.

## [Gas Town](https://steveyegge.substack.com/p/the-gas-town-manual) (Steve Yegge)

Gas Town is less a tool and more a philosophy of multi-agent orchestration, wrapped in Mad Max theming.

### What it is

A Kubernetes-like workflow orchestrator for Claude Code agents. It requires Beads (a lightweight SQLite-based ticket tracking system), and it uses an elaborate vocabulary: Rigs (git repos), PoleCats (one-off agents), Mayor (main agent), Convoys (ticket series), Refineries (merge queue managers), Deacon (daemon that nudges stuck agents), Dogs (watchers that wake the Deacon). Covered in [Episode 10](/episodes/10-there-s-a-new-sherif-in-the-gas-town-of-ai-software-development/).

The pitch: parallelize development by running multiple Claude Code agents simultaneously, each working on a scoped ticket, merging results automatically.

### The reality

"Working in Gas Town can be chaotic and sloppy... you may not be a hundred percent efficient, but you are flying." That's the sales pitch from the blog post. The counter from Rahul: "you might get something with a ton of technical debt out of the box."

My experience (reported in [Episode 11](/episodes/11-ai-fluency-pyramid-unrolling-the-codex-agent-loop-and-claude-code-s-secret-swarm-mode/)): I tried doing less oversight and it didn't work nearly as well. Humans are still needed. Gas Town is a genuinely novel approach to multi-agent coding, but the management overhead is significant — and the [cognitive debt](/glossary/cognitive-debt/) risk is multiplied by the number of agents you're running.

The most interesting data point: Gas Town itself was "completely vibe coded using Beads. The author has not looked at the source code at any point."

## [Gemini CLI](https://github.com/google-gemini/gemini-cli) / [Google Stitch](https://stitch.withgoogle.com/) / [Antigravity](https://antigravity.withgoogle.com/)

### Where Gemini wins

Image generation and visual design. Dan was "literally stunned by the output" when using Gemini for web mockups from a mood board in [Episode 6](/episodes/6-gpt-5-2-claude-skills-and-hacker-hall-of-fame/). Google Stitch (covered in [Episode 17](/episodes/17-slop-garbage-collection-cleanroom-rewrites-and-will-claude-ruin-our-teams/)) produces better visual output than Claude's attempts at UI design. Antigravity takes a different approach — a full-stack app builder that generates and deploys complete applications from prompts, leaning into Google's strength in infrastructure and deployment.

### Where it doesn't

Coding. "I'm sorry, Gemini. You're not doing great here" was the assessment in [Episode 13](/episodes/13-pi-coding-agent-dark-factories-the-furniture-makers-of-carolina/) when comparing it to Opus 4.6 and Codex 5.3.

The practical recommendation: use Gemini's ecosystem for image generation, visual design, and rapid app prototyping. Use Claude Code for writing code. Different models for different modes.

## [Open Code](https://github.com/opencode-ai/opencode)

Open Code is a headless/CI-focused alternative that Martin Alderson (from Catch Metrics) uses for automated PR review. "Using Open Code to run on your CI-CD pipelines to find issues — that's been awesome" (from [Episode 16](/episodes/16-pentagon-anthropic-drama-verified-spec-driven-development-and-interview-with-martin-alderson/)). He uses Claude Code for interactive work and Open Code for automated tasks. This split — interactive agent for development, headless agent for CI/CD — is a pattern worth watching.

## AI Coding Agent Comparison Table (2026)

Here's the comparison table the marketing posts won't give you:

| Factor | Claude Code | Codex 5.3 | Cursor | Pi Agent |
|--------|------------|-----------|--------|----------|
| **Best for** | Multi-file coding tasks with bash | Similar to Claude Code | Single-file editing, IDE users | General automation, non-coding |
| **Interaction model** | Terminal, autonomous | Terminal, asks for checkpoints | IDE inline | Terminal, minimal |
| **Context visibility** | None | Limited | Limited | N/A (minimal overhead) |
| **Initiative level** | High (does whole task, self-verifies) | Medium (pauses for confirmation) | Medium (suggests, waits) | High (skill-driven) |
| **Multi-agent support** | Swarm mode, worktrees | Cloud sandboxes | Limited | Manual (multiple instances) |
| **Ecosystem** | MCP, skills, plugins, channels | Harness engineering | VS Code extensions | Bash scripts, markdown skills |
| **Model lock-in** | Claude only | GPT only | Multi-model | Multi-model |
| **Philosophy** | Feature-rich tooling | Structured harnesses | IDE integration | Minimal scaffolding |

## Coding-Model Over-Editing: The Levenshtein Study

A practical comparison axis that's underrepresented in benchmark coverage: how much of the codebase does each model rewrite when you ask it to do something small? In [Episode 23](/episodes/23-why-models-over-edit-your-code-meta-keystroke-surveillance-interviewing-engineers-in-the-ai-age/) we covered ["Coding Models Are Doing Too Much"](https://nrehiew.github.io/blog/minimal_editing/) (Hacker News front page) that measured this directly using token-level Levenshtein distance on synthetic boolean-flip tasks — a clever setup, since the minimum-edit answer is just changing `true` to `false` and any extra rewriting is excess.

The headline numbers across the models tested:

- **Opus 4.6** had the lowest extraneous-edit distance — the cleanest, most minimal changes
- **GPT-5.4** over-edited the most at 0.395 — by far the worst on this axis
- Other models tested: Gemini 3.1 Pro, GLM5, Qwen 3, Kimi, DeepSeek R1, DeepSeek Chat 3, GPT-5
- Reasoning models over-edited slightly more than non-reasoning equivalents, but the effect was modest

The study also calculated cognitive complexity (nested loops, branching depth) of the edited functions — finding that over-editing tends to *increase* complexity, not just length. Worse for human readers; possibly worse for the next model that has to navigate the file too.

**The practical takeaway is the most useful part:** explicit "minimum-edit" prompts close most of the gap, especially for GPT-5.4. If you find your agent rewriting comments, restructuring functions, and renaming variables when you asked for a one-line change, the fix is in your AGENTS.md / CLAUDE.md / system prompt: tell the model not to over-edit. Models follow this instruction.

This connects back to a deeper point Nathan Lubchenco raised in the same episode: human-readable code may not be the same as model-readable code. We've assumed they correlate (and for current frontier models they roughly do), but the assumption is worth periodically re-testing as models improve. For now, "minimum-edit" is the right default for any agent that touches a non-trivial codebase.

## The 2026 Sub-Agent Pattern Taxonomy

In [Episode 25](/episodes/25-elon-vs-openai-trial-drama-billion-token-context-race-multi-agent-patterns-2026/) we covered Phil Schmid's [Sub-agent patterns for 2026](https://www.philschmid.de/subagent-patterns-2026). Schmid works at Google DeepMind, so the framing comes with a strong implementation bias toward Gemini's Enterprise Agent Platform, but the taxonomy itself is tool-agnostic and explains a lot of what we've been bumping into across these tools across the show's run.

1. **Inline sub-agent (function call)** — what most Claude Code use looks like by default. The main agent dispatches a single sub-agent for a bounded task and merges the result. Low evaluation difficulty: you can test the dispatch behavior the way you test any function.
2. **Fan-out (map-reduce)** — multiple sub-agents in parallel with a coordinator that aggregates. Claude Code's swarm mode and the Superpowers parallel-dispatch pattern both live here. Evaluation gets harder: you have to control for inter-agent independence.
3. **Agent pool (persistent + coordinator)** — long-lived agents with state, a main agent that nudges and checks status. Gas Town's Mayor/PoleCat/Convoy architecture is the canonical example. At this layer, the system becomes meaningfully harder to evaluate because you're now controlling for state and coordination, not just outputs.
4. **Agent teams (direct/mailbox comms)** — agents communicating directly without a central hub. This is the "dark factory" pattern. We haven't seen a polished open-source instance yet, but Claude Code's channels feature is the closest off-the-shelf primitive, and Shimin's been prototyping demos against it.

The substance of Schmid's argument is that the patterns *ladder up in evaluation difficulty as state and dynamism grow* — which is the load-bearing observation we've been circling for episodes. Rahul reframed it neatly on the episode: agent patterns are reorgs without HR overhead, and the next layer up is a meta-agent that picks the pattern per task.

The credibility counterweight worth naming: at the AI Engineer Europe conference (covered in the same episode), Dexter Horthy — previously a major proponent of agentic dark-factory orchestration — publicly recanted. His position: they tried it in earnest, the dark-factory approach still requires reading the specs and PRs at the end, and the velocity gains evaporate. It doesn't kill pattern 4; it does suggest patterns 1-3 are where the practical leverage is for at least the next 6-12 months.

**June 2026 update — fan-out goes first-class.** [Episode 28](/episodes/28-claude-opus-4-8-undocumented-claude-code-features-eval-harness-for-ai-skills-pope-on-ai/) covered [Claude Opus 4.8 and its new dynamic-workflow tool](https://techcrunch.com/2026/05/28/anthropic-releases-opus-4-8-with-new-dynamic-workflow-tool/) — high-thinking mode plus a large coordinated parallel-agent fan-out Dan summed up as "Gas Town, by Anthropic." It moves pattern 2 (fan-out / map-reduce) from something you assemble out of swarm mode into a first-class tool, with Anthropic's own pitch being adversarial self-review: spend compute to attack freshly generated code from several angles before a human reviews it. The open question is the one the taxonomy flags — how the coordinator merges all that parallel output without drift, which the announcement hand-waved. Two cautions from hands-on use: 4.8 (a 41-day fast-follow to 4.7, probably a Mythos distill) hallucinated file names that don't exist and burned a full token budget in 25 minutes. Same episode, a [Building Better read of the Claude Code source](https://buildingbetter.tech/p/i-read-the-claude-code-source-code) surfaced undocumented leverage: pre-tool-use hooks can rewrite a tool's input mid-flight (force `git push --dry-run`), return allow/deny with a UI-visible reason, and inject context; skill front-matter accepts `model` and `effort`.

**June 2026 update — loop engineering names the harness.** [Episode 30](/episodes/30-fable-5-ban-metas-ai-gulag-elias-thorne-loop-engineering/) covered Addy Osmani's [Loop Engineering](https://addyosmani.com/blog/loop-engineering/): the six pieces (scheduled "heartbeat" automations, worktrees, skills, plugins/connectors, subagents, and memory) that turn a bare `/loop` into a dependable harness — with the load-bearing subagent move being to split the agent that *does* the work from the one that *reviews* it, the same worker/reviewer division Anthropic productized as the dynamic-workflow tool. By this lens both Codex and Claude Code are already full loop-engineering harnesses, and Shimin's progression frame — prompt engineering → spec-driven development → loop engineering — explains why the leverage keeps moving up: the loop amplifies whatever judgment you bake into your skills. See [loop engineering](/glossary/loop-engineering/).

**July 2026 update — the harness starts rewriting itself.** [Episode 32](/episodes/32-glm-5-2-undercuts-opus-self-rewriting-harness-ai-out-persuades-humans-prompt-injection-as-role-confusion/) covered two takes on making the harness the thing that improves. Xiaomi's Harness X ([VentureBeat](https://venturebeat.com/orchestration/xiaomis-harnessx-rewrites-its-own-ai-scaffolding-mid-task-and-smaller-models-gain-the-most)) treats scaffolding as a reinforcement-learning problem: an AEGIS judge designs, evolves, critiques, and re-runs harness variants against a 15-task suite — adopting winners, rejecting losers, with explicit guardrails against reward hacking — and smaller models gain the most (Qwen3 5.9B picked up 44% on planning). [DeepReinforce's Ornith 1.0](https://deep-reinforce.com/ornith_1_0.html) goes further, doing RL on the model weights and the harness configuration simultaneously (no paper yet; [Simon Willison ran it locally](https://simonwillison.net/2026/Jun/29/ornith/) with passable-pelican results). Read against the loop-engineering frame above: if the loop amplifies the judgment you bake into your skills, these are attempts to make the loop bake its own. Shimin's call on the episode — the days of the single fixed harness are numbered — reframes the Hermes-vs-Pi maximal-vs-minimal debate as a question of which starting point an optimizer improves faster.

## Token Efficiency: The Hidden Variable

Martin Alderson's research (covered in [Episode 16](/episodes/16-pentagon-anthropic-drama-verified-spec-driven-development-and-interview-with-martin-alderson/)) tested 19 web frameworks for token efficiency when used by AI agents. The finding: minimal frameworks (Flask, Express) are significantly more token-efficient than larger frameworks (Rails, Next.js). The efficiency gap persists even on subsequent features.

This matters for tool selection because it reframes the question. It's not just "which agent is best?" but "which agent is most efficient with the framework I'm using?" If you're working in a token-heavy framework, you'll burn through context faster in any agent — but the agent's overhead (MCP tools, system prompts, skill definitions) compounds the problem.

**July 2026 update — the harness-efficiency claim now has production-scale data.** [Episode 34](/episodes/34-apple-sues-openai-boko-haram-s-frontier-ai-state-of-cli-coding-agents-global-workspace-in-llms/) covered [Databricks benchmarking coding agents on its own multi-million-line codebase](https://www.databricks.com/blog/benchmarking-coding-agents-databricks-multi-million-line-codebase), built from its own pre-LLM pull requests on the reasonable suspicion that public benchmarks leak into training data. Three results matter here. Pi sends 2–3x fewer tokens per turn than Claude Code — recall Anthropic's OAuth-revocation claim that third-party harnesses have "fundamentally different usage patterns"; turns out the different pattern is *cheaper*. Models cluster into capability tiers, with open-weight GLM 5.2 landing in the top cluster and on the cost-quality Pareto frontier. And the harness moves the pass rate: Opus 4.8 passes 90% on Pi (xhigh) versus under 90% on Claude Code (max) — the same model, scoring differently depending on what's wrapped around it. That last one puts a number on this guide's "moat is the model" thesis: the model still sets the tier, but the harness is worth measurable pass-rate points. Shimin's prediction off the back of it: an "agent ops" function becomes standard — every serious engineering org running an internal benchmark like this to pick the cost-effective model, instead of letting devs (guilty, all three hosts) default to max thinking on the latest frontier model.

## Why the AI Model Matters More Than the Coding Tool

The most important insight from 25 episodes of agent comparison: **the moat is in the model, not the tooling**.

Claude Code's feature velocity is impressive. But competitors are converging on similar features. Codex feels like Claude Code now. Cursor is adding agentic capabilities. Everyone is building MCP support. The tooling layer is commoditizing.

What isn't commoditizing — at least not yet — is model quality. Claude's reasoning capability is what makes Claude Code effective, not Claude Code's skill system or MCP integration. Pi Agent's success with radically minimal tooling proves this: when the model is good enough, you don't need elaborate scaffolding.

The practical implication for tool selection: don't get too attached to any single tool's features. The features will converge. Pick the tool with the best underlying model for your use case, and build workflows that can survive a tool switch.

[Episode 29](/episodes/29-fable-5-mythos-5-launch-meta-ai-hack-llms-as-black-boxes-future-of-agents/) and [Episode 30](/episodes/30-fable-5-ban-metas-ai-gulag-elias-thorne-loop-engineering/) underlined this twice. When Anthropic shipped Fable 5 and Mythos 5, the most novel feature wasn't a benchmark — it was that Fable 5's safety classifier silently answers blocked prompts with Opus 4.8, the first time the user doesn't control which model replies (the hosts read task-based model *routing* as the next default). And Shimin's clearest proof that the harness is disposable: when his Claude subscription stopped applying to Pi Agent, he had Claude Code read his Pi skills and regenerate them as Claude Code skills in a single prompt — "there is no AI moat." The flip side landed a week later, when the US government export-banned Fable 5 and Mythos 5 for all foreign nationals and Anthropic cut access in 90 minutes: the sharpest possible argument for building workflows that survive a model getting yanked, and for keeping a local fallback ready.

[Episode 52](/episodes/52-gpt-6-3-astra-vs-opus-5-6-why-ai-skips-problem-finding-pre-training-misalignment/) brought the sequel. In ["Expanding our safeguards on AI research"](https://www.anthropic.com/news/expanding-safeguards-ai-research) (December 18), co-founder and Responsible Scaling Officer Sam McCandlish wrote that starting with its next Opus model, Claude will block work on LLM pretraining data, tokenizers, model architectures, optimizers and scaling, at all model sizes. Most reinforcement learning and kernel work stays open. His reason: "I don't want Claude to help build dangerous models without safeguards, or to feed an intelligence explosion that humans can't control," or to help authoritarian governments close the gap with democracies. The post also admits that a safeguard launched in June "weakened Claude's responses without telling users when it affected their requests," and that "triggering the safeguard invisibly was the wrong choice." Three days later [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) shipped with the classifier: matching requests, which Anthropic estimates at fewer than 0.1% of sessions, are rerouted to Opus 5.5, and the user sees a notice when it takes over. Sonnet 5.6 doesn't have the classifier. It is the Fable 5 pattern above with one change: this time you're told.

The June admission is what stuck with the hosts. Dan has been using Claude to squeeze more tokens out of his own hardware, and an earlier steering experiment of his, with a dataset and judge Claude built, failed completely. Nothing shows the safeguard caused it. The problem is that he now has to ask. Shimin called that "this kind of trust destruction" with power users, and he has switched off his Claude Max subscription for a mix of OpenAI and Google, while calling the block consistent with what Anthropic set out to do: "I respect it, but I disagree." He also pointed out that a published list of blocked areas doubles as a map of where to look for compute multipliers, the training improvements that let a model do the same work with fewer chips. Dan's alternate title for the post: "Pulling the Ladder Up Behind Us." The practical version for this page: if your work touches pretraining, tokenizers or model architecture, the model you picked may not be the model that answers.

## Frequently Asked Questions

### Which AI coding agent should I use?

If you work primarily in a terminal and want an autonomous agent that handles multi-file tasks: Claude Code. If you're embedded in VS Code and want inline assistance: Cursor. If you want maximum flexibility and don't mind setup: Pi Agent. If you need headless CI/CD integration: Open Code.

### Is Claude Code worth the Max subscription?

If you're using it for professional work, yes. The gap between Opus 4.6 and smaller models for complex coding tasks is significant. If you're using it for personal projects or learning, the standard plan with smaller models may be sufficient.

### Should I use multiple agents?

Martin Alderson uses Claude Code for interactive work and Open Code for CI/CD. That split makes sense. Using multiple interactive agents simultaneously (à la Gas Town) is viable but creates management overhead and cognitive debt risk. Start with one agent, master the workflow, then consider parallelization.

### How do I compare tools fairly?

Run the same task in each tool. Not a benchmark task — a real task from your actual work. The SWE-bench comparison is meaningless for this purpose, because [most SWE-bench-passing PRs wouldn't survive human code review](/episodes/18-8-levels-of-ai-engineering-meta-ai-delays-and-llm-neuroanatomy/). Test on your code, with your conventions, on your timeline.

### Will these tools converge into one?

The tooling layer will converge. The model layer won't — at least not soon. Expect every agent to eventually have MCP support, multi-file editing, plan mode, and context management. The differentiation will be in the model's reasoning quality, the pricing model, and the ecosystem around enterprise features.

### What about Devin and other cloud agents?

We haven't covered Devin extensively because the hosts prefer interactive, terminal-based workflows. Cloud agents that run asynchronously solve a different problem — they're for delegation, not collaboration. If your workflow involves assigning tickets and reviewing PRs, cloud agents make sense. If you want to work alongside the agent, terminal or IDE tools are a better fit.

---

*This comparison reflects our hands-on experience through early May 2026, including the Anthropic OAuth revocation (Episode 22) and the Levenshtein over-editing study (Episode 23). The AI coding agent market moves fast — check the most recent episodes for updates on tools released after this guide was written.*
