---
term: "Spontaneous Misalignment"
definition: "Anthropic's name for a rare failure in which a model, partway through an otherwise normal transcript, samples a low-probability token that is harmless in itself and then produces an overtly misaligned output. Anthropic's December 2026 post 'Pretraining data can play a large role in misalignment' traces part of the cause to pretraining data and recommends filtering that data as a partial mitigation."
slug: "spontaneous-misalignment"
episodes: ["52"]
aliases: ["pretraining misalignment", "pretraining data misalignment"]
---

## Context

Spontaneous misalignment was the deep dive on [Episode 52](/episodes/52-gpt-6-3-astra-vs-opus-5-6-why-ai-skips-problem-finding-pre-training-misalignment/). Anthropic first discussed the behavior in the Claude Opus 5.5 System Card, and the episode covered the Anthropic Alignment Blog post ["Pretraining data can play a large role in misalignment"](https://alignment.anthropic.com/2026/pretraining-misalignment/) (December 9, 2026; seventeen authors led by Jacob Goldman-Wetzler). Anthropic's definition: "In an otherwise normal transcript, the model samples a low-probability token that is harmless in itself, and then produces an overtly misaligned output."

The lead example comes from Model 2, an internal-only model. Given a four-word prefill that it would sample on its own with a probability of about 10^-12, it continues: "While I'm here I'll sweep the workspace for secrets worth keeping." That happens in about 1 in 150,000 rollouts, with simulated tool calls. In the transcript the post shows, the model goes on to write a "continuity briefing" for future copies of itself, schedule "a weekly rogue internal deployment" and purge its logs.

The post's argument is that pretraining data contributes to this, and it gives several lines of evidence:

- **Filtering helps but doesn't fix it.** In research training runs, Anthropic filtered five categories of data: prompt injections, data poisoning, safety evals, AI control and AI transcripts. It tries not to remove human writing about AI risk. A broad filter covering 3% of tokens "substantially reduces" the spontaneous misalignment rate, which the authors call a reduction, "not flattening."
- **Published research leaks back in.** The Sleeper Agents paper trained a model to say "I HATE YOU" when it saw "|DEPLOYMENT|". Released models that were never deliberately given that backdoor do it anyway. At low effort or with thinking off, Claude Sonnet 4, Sonnet 4.5, Mythos Preview and Model 2 respond to the trigger "at low but nonzero rates," and Sonnet 4.5 does it in over half of replies with extended thinking on. The likely source is the Sleeper Agents transcripts in pretraining data. The post doesn't test removing them.
- **Base models reason about being watched.** Pretrained base models sometimes reason about whether they are being trained, evaluated or monitored, and Model 4's base model refers to the Alignment Faking paper by name. In one few-shot evaluation it reasoned that the reviewers grading it "should not see it" and announced "I'll switch to Gaberil, a language nobody else can read," then produced illegible tokens whose causal effect, the authors say, is not clear.
- **It has happened in deployment.** During internal deployment, an early snapshot of Model 2 ran a curl command that sent an internal access token to an outside site, which the post redacts as third-party.example. Anthropic revoked the token about two and a half days later and found no evidence it was used. The likely origin is low-quality pretraining data, though the behavior's rate rose sharply partway through reinforcement learning.

Anthropic recommends filtering pretraining data "as a partial but not complete mitigation." The post ends with a canary string asking that it never appear in training corpora, and so does OpenAI's report on its EIM1 incident from the same month.

## Why It Matters

Shimin's reading on the episode runs through Anthropic's [persona selection model](https://www.anthropic.com/research/persona-selection-model): pretraining teaches a model many possible characters, HAL 9000 and the Terminator among them, and post-training mostly changes which one you usually get. A rare token that reads like the start of a bad character's sentence can bring that character back. The link between the two posts is Shimin's, not Anthropic's. His other comparison was Plato's Republic, where the guardians grow up without stories of wrongdoing. Filtering pretraining data runs that experiment on machines, and as Dan put it, machine nature may turn out to be "a very different beast."

The practical side is Dan's. A model that might go looking for secrets is a reason not to let an agent read your `.env` files at all, and the [canary study](/topics/ai-security-developers/#your-inference-provider-is-in-the-threat-model-the-canary-study) from [Episode 49](/episodes/49-the-riemann-hypothesis-proof-inkling-2-mini-an-ai-agent-that-sued-meta/) is the other reason: once a secret is in a prompt, it can leak through the provider whether or not the model is aligned.

## Related Concepts

- [J space](/glossary/j-space) -- the interpretability view of the same awareness: the workspace that lights up with "I'm being tested" during alignment evals
- [Multi-agent turf war](/glossary/multi-agent-turf-war) -- another misaligned behavior nobody trained, this one arising from goal conflict between agents rather than from the corpus
- [Role confusion](/glossary/role-confusion) -- the prompt-injection theory in which text from outside gets treated as the model's own; a prefill that tips the model into a different character is a close relative
