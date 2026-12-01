# ADR-0002: Refocus the Journal on Three Small Anchors

- Status: Accepted (Structured decision remains open)
- Date: 2026-11-30

## Context

The Clarity-style CBT journal accumulated Bullet Journal task migration. The resulting daily homework competes with its purpose: helping Jermaine (ADHD inattentive) own the day and focus on the right things. An apparently self-evident carryover focus can cause tunnel vision and make the morning journal feel unnecessary. Missed days must not create catch-up debt.

Inspection of this checkout found a general Daily Note, optional standalone CBT entries, and QuickAdd journal creation/linking; no unfinished-task migration automation exists to relocate. Preserve that absence rather than introducing a migration engine.

## Decision

The journal provides direction, relief, and reconciliation through three anchors, roughly two minutes each. A few words count; returning after missed days is a fresh start, not a backlog review.

1. **Morning release / pre-flight:** audit yesterday's apparently obvious focus before accepting it. Choose a typed Top 3: one main thread, one nagging/admin clear, one future/long-term step (for example NeetCode for early-2027 interviews).
2. **Midday reset:** check handed-off threads as moving / stalled / done; surface only blocked-on-Jermaine exceptions. Re-choose the afternoon #1.
3. **Evening close:** reconcile where time actually went, including unplanned work; what worked/didn't; feelings and a balanced interpretation; one adjustment. Park open loops and deliberately nominate tomorrow's main thread, subject to morning review.

Full CBT Check-in and Analyze Thought remain conditional tools for feeling off-balance, unfocused, or mentally messy, not required daily work. Preserve their commands, separate storage, and managed headings from ADR-0001.

Hard START edges define a contained beginning; soft END edges require a decision. Wrap with a roughly five-minute parking note (state, next step, loose ends) or extend deliberately. Ask: “What do I fear will go wrong if I stop now?” Record concrete fears as handoff constraints/checks, then stop; vague comfort/momentum is a reason to stop anyway. Delegable SWE is setup-and-release: success means the coordinator agent can continue without Jermaine. Watchdogs/coordinators own stall-watching; only-you study/decisions may justify a deliberate extension.

Move task review out of the daily flow into an on-demand weekly/monthly periodic review template: regain perspective, rescue forgotten items, then mark done, delete deliberately, or deliberately re-choose. Never auto-copy unfinished tasks into a daily note. Preserve historical notes; deleting a task is the user's review decision, not installer behavior.

The brain is currently the source of truth. Apple Reminders is the familiar capture/park tool. The journal records direction and handoff context, not a competing task database. No integrations, schedulers, reminder synchronization, or new dependencies are needed.

## Alternatives considered

- **ADR-only:** rejected; records intent but leaves the distracting daily surface unchanged.
- **Full wayfinder pipeline:** rejected; orchestration, task storage, and integrations add maintenance and homework without serving the three anchors.
- **Daily automatic BuJo migration:** rejected; copied unfinished tasks create debt rather than a fresh decision.

## Open decision

Whether Structured stays, is planned differently, or goes is explicitly undecided. A separate decision ticket must gather Jermaine's decision; this work neither integrates, endorses, nor removes Structured.

## Tradeoffs

Plain Markdown anchors work without new plugins. A separate periodic template uses Obsidian's existing Templates command. Review and boundaries remain human choices, not enforced timers. Source and Vault Overlay templates, manifest, example, and setup guidance must agree. Existing Daily/Journal notes are never rewritten. macOS/iOS usability and two-minute relief remain user-owned UAT, not claims proved by Node tests.

## Rationale

Three short anchors make the desired daily decisions visible without importing a backlog. Reusing Markdown, core Templates, and existing optional CBT commands changes the daily experience without introducing another system to maintain.
