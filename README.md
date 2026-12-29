[![The Working Index: seven projects in progress. Markets: Telephante, Telephante-TOON, IQ System, and Anti-Rug, all pre-launch. Game AI: Poker Brain, research. Records: Thesis, living document; Kol Devarim, design.](assets/working-index.png)](https://jangdaiwha.github.io/jangdaiwha/)

# jangdaiwha

I explore a domain, connect what I learn across fields, and turn it into a system that can run on its own.

My working model is a lattice of mental models: **associative thinking, linking knowledge, contextual vectors and flows, and a knowledge-domain link graph**. In practice, I start from the network of relationships around a problem rather than a single metric, keep the context attached to every event — a trade, a hand, a page, a data field — and look for the point where several independent lenses converge.

I think in probabilities, keep the model loose enough to update, and commit only when the evidence is strong enough.

Most of the code is written with AI agents. I set the architecture, constraints, and acceptance gates, and I verify the result against evidence. My work spans three trading systems, all pre-launch and in walk-forward, a prompt-encoding pilot, a poker solver, a book-length record of the trading lineage, and a design-stage content system.

---

## The register

All project repositories are private. This page is the public record: descriptions are deliberately architectural, and omit source links, implementation thresholds, credentials, and live infrastructure. Additional private work is intentionally not listed here.

### Markets

All trading projects in this package are **pre-launch** and in **walk-forward**. No live orders or real capital are claimed here.

Trading work follows a shared stance: **hunter, not investor** — look for asymmetric edge now, cut an invalid thesis quickly, and never average into a losing one. **Edge first. Sizing second. Never exponential on a losing system.** Each system below applies that discipline to a different market, with its own data, strategy, execution, and risk architecture.

#### Telephante
*Event-driven crypto futures system with a deterministic risk spine and an LLM debate layer.*

Telephante ingests market structure through a C# add-in for Quantower, then runs a Python decision engine. The default Option-D path scores each bar deterministically, filters for interestingness, sends only qualifying bars to specialist scanners, and requires a structured thesis → devil → rebuttal → synthesis debate before a plan can be armed. Validation, position sizing, arming, post-fill management, and execution sit in code; the model can propose, but it cannot bypass the risk boundary. A newer Solver-v1 path — deterministic data, execution, and risk around defined LLM decision points — is under shadow evaluation. Guarding the system are a three-way kill switch, an equity breaker, symbol allowlists, notional caps, decision logs, and a fail-closed secret scanner.

**Stack:** Python · C# (Quantower) · Rust market-data tooling · LLM agents · SQLite  
**Status:** Pre-launch. Walk-forward evaluation is in progress on demo/testnet. Live-readiness is currently marked red, and no profitability is claimed.

#### Telephante-TOON
*Prompt-encoding experiment, run as a standalone pilot fork.*

The fork tests whether token-oriented encoding can reduce LLM input cost without changing scanner decisions. It used a pre-agreed agreement gate and kept the negative results: two of three scanners failed the gate and stayed on JSON; one passed. That scanner's DOM-only encoding now exists in Telephante behind an opt-in switch, with JSON still the default. This is a bounded experiment, not a separate trading strategy or a production system.

**Stack:** Python · prompt codecs · benchmark harness  
**Status:** Pre-launch pilot experiment; explicitly not a trading strategy and not in production.

#### IQ System
*Independent automated options-trading platform and research-to-practice lab.*

IQ System is built for Digital, Binary, and Blitz options and is organized around separate research lanes, pre-registered hypotheses, statistical acceptance gates, and a practice account that mirrors live operation. Monte Carlo feasibility and drawdown models sit alongside the trading loop; a known-bad-data register is checked before results are believed. AI currently scores in shadow, while Python logic and risk gates control the order path. Real-money activation is intentionally held back.

**Stack:** Python · SQLite · LLM shadow scoring · internal dashboards and reporting  
**Status:** Pre-launch. Walk-forward evaluation is in progress in practice mode, mostly in a data-collection state. Real-money activation is intentionally on hold.

#### Anti-Rug
*Early-stage Solana meme-coin trading platform, built fail-closed from the risk boundary inward.*

Anti-Rug must prove that a trade is **not** allowed before it can proceed: missing data, unknown state, stale context, or a broken invariant denies the action; every denial carries a reason; the kill switch latches and permits only exposure-reducing exits. The project is developed through phased tickets with acceptance criteria, independent QA and adversarial review, and an explicit no-live-trading rule until the evidence exists. Paper-trading lanes now run against live data with simulated capital.

**Stack:** Python · Rust sidecar · Solana on-chain/log data · uv · pytest  
**Status:** Pre-launch. Walk-forward and paper-trading evaluation is in progress; no live orders and no real capital.

### Game AI

#### Poker Brain
*Self-play solver and decision engine for No-Limit Hold'em.*

A brain-side Rust research workspace for game-tree construction, self-play training, strategy evaluation, and serving. A long-running bridge takes table states as JSONL, selects a precompiled strategy, returns a legal action, and logs the decision for replay. It has no screen capture or browser control. Higher research layers are flag-gated, and the newest work remains on separate branches.

**Stack:** Rust · game-theoretic solver · JSONL bridge · Python offline tooling  
**Status:** Active research only; the solver and bridge are on main, newer research is unmerged.

### Records

#### Thesis
*Living engineering memoir and design record.*

A book-length manuscript reconstructing the reasoning behind the Telephante lineage: the failed approaches, the market model, the risk axioms, the move from a single analytical voice to adversarial debate, the validation ladder, and the working agreement between the creator and AI collaborators. The philosophy is public; the parameters are not. It is a "why" archive, not a trading system or a current manual.

**Stack:** Markdown · YAML front matter · Obsidian-style wikilinks  
**Status:** Living document (v0.1); describes an earlier stage of the system.

#### Kol Devarim
*Design study for a human-gated, AI-assisted short-form video pipeline.*

A pre-launch architecture that assigns research, script, voice, visual, review, and policy roles; carries one idea ID through fact-check and policy gates; and requires a human to approve every upload. Analytics from real traffic is designed to feed the next cycle, while gate decisions stay human. The repository currently holds the architecture, gate checklists, research notes, and pilot script drafts — no channel and no published videos.

**Stack:** Markdown architecture · gate checklists · Python helper scripts  
**Status:** Design stage; not launched.

---

## How I engineer

> **Chat is temporary. The repository is the truth.** Architecture decisions, rejected ideas, defects, lessons, and open questions are versioned next to the code. Documentation is how a solo builder and a rotating set of AI agents keep one memory.

- **Independent systems, shared standards.** Each project keeps its own repository, truth, data model, and failure modes. I carry patterns across domains, not code or conclusions. If an idea proves itself in one system, it still has to earn its place in the next.

- **Evidence before belief.** In trading: edge first, sizing second. Calculate expectancy before discussing size, test out of sample, and move through practice or testnet stages before real capital. In research and software work: define acceptance criteria first, measure against real data, and record negative results too. "Preserved" is checked field by field, not by whether a section still exists.

- **Panorama before tunnel. Depth is a feature.** Read the principles, check the decision records, map the blast radius, then touch one part. These systems exist to read more than a person can hold in their head, not to be easy to write. I reduce cost and duplication, not fields, checks, or understanding; when depth and simplicity truly trade off, the human decides.

- **Fail closed. Stay human.** Missing or contradictory data stops a decision. Kill switches, reduce-only exits, hard risk caps, and explicit live gates are designed before anything can trade. AI can analyze, debate, and score; it does not hold the final pen. Going live, adding capital, and signing off belong to a person.

- **The builder is not the reviewer.** Work is checked by someone other than its author, against tests designed to fail when a guard is removed, plus independent audits and written evidence. "Done" means the effect is observed on the running system, not that a branch was merged.

## Working with AI

AI is a colleague, not an oracle. It writes much of the implementation across these projects; I act as the creator and architect, choosing the problem, the philosophy, the constraints, and the acceptance gates. Agents implement inside that boundary and must surface anything they cannot verify.

The working rules are deliberately strict: give the agent the whole system before a local change; separate the builder from the reviewer; run independent tests and audits around generated code; let agents propose but not approve their own work; make tool failures loud; and reserve irreversible decisions for a human. The aim is a traceable system that a future collaborator — human or AI — can read, audit, and continue.

## What this demonstrates

- **Automated market infrastructure** — market-data ingestion, deterministic filters, adversarial LLM review, risk-gated execution, kill switches, and paper/testnet gates.
- **Decision systems** — game-theoretic solving, self-play and baseline evaluation, statistical acceptance criteria, shadow deployment, and a strong bias toward failing closed.
- **AI operations and knowledge systems** — role-bounded agents, independent review, drift and secret scanning, decision records, and long-form design documentation that preserves the "why."
- **Research discipline** — pass or cut lines are set before a run; a system that misses the line is rebuilt, not left running. Negative results are recorded, and branch work stays out of the default path until it earns promotion.

---

## Contact

The working index is at [jangdaiwha.github.io/jangdaiwha/](https://jangdaiwha.github.io/jangdaiwha/). Broader work outside these repositories is on [the about page](https://jangdaiwha.github.io/jangdaiwha/about/). For project walkthroughs or collaboration, open an issue on [this profile repository](https://github.com/jangdaiwha/jangdaiwha/issues).

*Last reviewed: 29 December 2026.*
