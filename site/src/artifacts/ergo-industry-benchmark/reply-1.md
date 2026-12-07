The short answer: **the biggest missing change is not “smarter chatbots.” It is rebuilding organizations and institutions so that software can be delegated real authority safely.**

Some of what follows exists in pilots. The missing step is making it standard practice.

## A useful way to reason about it

1. **Generation is becoming abundant; verification is becoming scarce.**  
   Producing code, contracts, diagnoses, designs, and strategies is getting cheaper. Establishing that they are correct, current, authorized, and safe remains expensive.

2. **Agents change the problem from wrong answers to wrong actions.**  
   A chatbot can give bad advice. An agent can send the payment, modify the database, publish the statement, or change the machine setting. Permissions, auditability, and recovery therefore matter as much as model quality.

3. **Adoption will follow four properties more than intellectual prestige:**
   - **Verifiability:** Can success be checked cheaply?
   - **Reversibility:** Can a mistake be undone?
   - **Authority:** Is it clear who may act, and who is liable?
   - **Integration:** Can the agent access reliable tools and records?

   That is why autonomous coding and back-office operations will generally arrive before autonomous surgery or open-ended physical work.

4. **Long-horizon reliability remains a systems problem.**  
   Small errors compound across dozens of steps. The answer is usually not “add more agents and let them debate.” It is deterministic workflows where possible, checkpoints, independent tests, limited permissions, and explicit recovery.

## Changes that should happen across every industry

### 1. A real identity and authority layer for agents

Agents should not simply borrow a human’s login. Each consequential agent needs:

- A distinct identity and accountable owner
- Scoped permissions, spending limits, and expiration times
- A record of delegated authority
- Restrictions on what it may remember and disclose
- Revocation, suspension, and emergency shutdown
- A tamper-evident history of actions

In effect: **OAuth, accounting controls, and power-of-attorney concepts redesigned for software actors.**

### 2. “Proof-carrying work” instead of plausible prose

Consequential agent output should arrive with an evidence package: sources consulted, tests run, assumptions made, actions taken, uncertainty, and rollback procedure.

A second model agreeing with the first is not independent verification. Verification must come from tests, authoritative records, physical measurements, or independent review.

### 3. Executable procedures rather than documents written only for humans

Many companies will discover that their processes exist mainly in inboxes, meetings, and employees’ heads. To use agents well, they will need:

- Machine-readable policies and system interfaces
- Explicit states, handoffs, and exception conditions
- Idempotent tools and safe retries
- Sandboxes, dry runs, and compensating actions
- Versioned combinations of model, prompt, tools, data, and memory

The GUI-operating agent is useful, but often transitional. Reliable APIs and transactional tools are the better destination.

### 4. Liability, insurance, and incident reporting

“Who pays when the agent is wrong?” is still underdeveloped. Expect pressure for agent warranties, professional-liability products, standardized audit logs, and incident reporting similar to aviation or industrial safety.

This also changes pricing: **per-seat software pricing weakens when software performs the work**, pushing vendors toward usage-, transaction-, or outcome-based pricing.

### 5. User-side agents with duties to the user

A shopping agent employed by a marketplace is not necessarily your agent. Personal agents need explicit duties regarding conflicts of interest, data use, and recommendations. Otherwise, “agentic commerce” could simply become a more effective form of manipulation.

### 6. A new apprenticeship system

If agents automate the tasks traditionally given to juniors, organizations lose the mechanism that produces seniors. Companies will need simulated cases, supervised real work, rotations, and deliberate assessment—not just automated entry-level work followed by complaints about a shortage of experienced people.

## Industry by industry

### Software and IT

The missing shift is from **“AI writes code” to “intent and verification become the maintained assets.”**

Repositories should increasingly contain executable requirements, invariants, threat models, ownership rules, and deployment policies. Agents modify systems in isolated environments; changes carry test evidence, provenance, canary results, and rollback plans.

At present, generated code often moves the bottleneck to review, security, and maintenance. More code is not automatically more progress.

### Healthcare

The first major transformation should be an **administrative and care-coordination layer**, not an autonomous doctor:

- Reconciling records and medications
- Preparing visits and documentation
- Handling prior authorization
- Following up with patients under approved protocols
- Escalating exceptions to clinicians

The blockers are fragmented records, unclear liability, and reimbursement that often rewards activity rather than resolved work. High-stakes diagnosis and treatment should remain gated by strong clinical evidence and appropriate oversight.

### Law and compliance

Regulations and contracts need authoritative, versioned, machine-readable counterparts—not law reduced entirely to code, but structured enough for software to track obligations and effective dates.

Compliance could then become continuous: controls linked to evidence, exceptions flagged, and decisions explained in contestable terms. The largest social benefit may be **access to justice**: helping ordinary people understand, respond, and appeal, rather than merely helping large firms produce documents faster.

### Education

AI makes unsupervised written output much weaker evidence of learning. Institutions need more supervised practical work, oral examination, observed problem-solving, and longitudinal projects.

Personal tutors can provide practice and immediate feedback; teachers remain crucial for motivation, judgment, relationships, and social development. Credentials should move toward verified capabilities rather than attendance and a small number of easily gamed assessments.

Without that redesign, education gets an AI-detection arms race instead of better learning.

### Finance, insurance, and accounting

Agents should eventually operate under explicit financial mandates: what they may purchase, spend, disclose, and risk. Audit, reconciliation, claims, and compliance can become much more evidence-rich and continuous.

The underappreciated danger is **correlated behavior**. Many agents using similar models and data can herd, creating new flash-crash or denial-of-service dynamics. Independent controls, exposure limits, and clear liability matter more than giving every participant a trading bot.

### Government and public services

Services should be organized around life events—birth, disability, disaster, retirement, starting a business—rather than requiring people to discover and complete dozens of separate forms.

Rules should be published in human- and machine-readable forms with test cases. Agents can pre-fill, coordinate, and execute routine decisions, but consequential denials need intelligible reasons, supporting evidence, and a practical appeal path. Procurement should buy service outcomes, not chatbot licenses.

### Customer service, BPO, and enterprise operations

Most service bots still optimize **deflection**. The missing change is resolution: giving agents bounded authority to issue the refund, change the booking, correct the account, or trigger the operational fix.

Business-process outsourcing can then shift from pricing seats and minutes to pricing verified resolutions and exception handling. This is a promising early market because the work is digital, bounded, and auditable.

### Retail and travel

Consumer agents make structured product and service data more important than storefront persuasion: total price, inventory, restrictions, cancellation terms, delivery reliability, and verified reputation.

If users control their agents and can switch providers, dark patterns become less effective. Cross-provider travel disruption handling and purchasing will require agreement on settlement, liability, and service guarantees—not just a common messaging protocol.

### Media, entertainment, and advertising

Synthetic abundance makes **provenance and trusted selection** more valuable. Capture/edit credentials, licensing systems, archives, and reputation networks should become more important.

But provenance proves origin and handling, not truth. Business models are likely to move away from pure content volume toward trusted curation, live experiences, verified identity, and direct audience relationships.

### Manufacturing and logistics

The near-term role of LLM-based agents is usually above the machine-control layer: scheduling maintenance, replanning production, reconciling suppliers, managing exceptions, and coordinating shipments.

The missing infrastructure is shared machine state, reliable interfaces, useful simulation, and safe fallback. Cross-company agents can negotiate within pre-agreed commercial and liability boundaries. LLMs alone do not solve dexterity, hardware reliability, or physical safety.

### Construction and real estate

Zoning, building codes, permitting, and project records are fragmented and document-bound. Machine-readable local rules and project state could enable automated pre-checks, better coordination, and fewer late discoveries.

That does not mean instant automated approval. Qualified professionals and public authorities retain accountability. Process digitization also has to precede any broad robotics transformation.

### Energy and utilities

Large value could come from coordinating batteries, EVs, buildings, and industrial loads within utility-approved operating envelopes.

That requires machine-readable tariffs and interconnection rules, trustworthy device state, and certified fail-safe controls. The important product is grid flexibility and faster administration—not a chatbot that explains an electricity bill.

### Science and pharmaceuticals

A generated hypothesis is cheap; a trustworthy experiment is scarce. Progress requires machine-readable protocols, sample provenance, calibrated instruments, negative results, and reproducible analysis.

Closed-loop laboratories will work first where assays are reliable and the search space is narrow. Automated replication and explicit uncertainty should become part of the publication and funding system, not optional extras.

### Agriculture

Useful agents will connect agronomic recommendations to field-specific observations, equipment, weather, and financial constraints. Irrigation, scouting, and input purchasing can then be coordinated rather than handled as isolated advice.

Equipment interoperability and local validation are major blockers. Correlated bad advice across many farms is also a risk, so independent agronomic checks remain important.

### Cybersecurity

Every agent is potentially a privileged insider processing untrusted content. Prompt injection therefore becomes an **authorization and isolation problem**, not merely a model-behavior problem.

The necessary default is least privilege, isolated execution, signed tools, transaction limits, replayable logs, and rapid revocation. Defense can move toward machine-speed patching with tests and rollback—but offense also becomes cheaper, so the net effect is genuinely uncertain.

## What I would not assume

- **One general agent will soon run an entire company.** Bounded agents inside explicit processes are more plausible.
- **Large agent swarms automatically produce reliable organizations.** They can also multiply errors and communication overhead.
- **All software interfaces disappear.** Systems of record may remain valuable while their human-facing screens become less central.
- **Productivity gains automatically produce broadly shared prosperity.** Ownership, competition, labor-market institutions, and transition policy will shape distribution.
- **Human preference disappears.** Verified human work, care, judgment, and live experience may command a premium precisely because synthetic output is abundant.

## Likely order of arrival

1. **First:** coding, support, document operations, reconciliation, and other digital work that is checkable and reversible.
2. **Next:** cross-company transactions in narrow domains, once identity, settlement, and liability standards mature.
3. **Later:** open-ended physical work and irreversible, high-stakes decisions, where safety and accountability dominate model capability.

If I had to name the single most important missing institution, it would be **a trustworthy delegation layer for the economy**: knowing who authorized an action, what evidence supports it, what it affected, and how to undo it.

The scarce resource of the agentic economy will not be intelligence alone. It will be **justified trust**.