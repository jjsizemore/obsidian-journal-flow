# Spec: Journal direction, relief, and reconciliation

## Issue filing

Target repository: `jjsizemore/obsidian-journal-flow`. Suggested issue title: `Refocus daily journaling on three small anchors`. This is the full issue body for coordinator filing; local ticket keys in [refocus-tickets.md](refocus-tickets.md) are not GitHub issue numbers. Auth is unavailable on this host; local documents replace /to-spec and /to-tickets under explicit authorization. Coordinator owns issue filing, native blocked-by links where supported, push, and PR against main; do not merge.

## Why / rationale and design

Implement [ADR-0002](architecture/adr/0002-journal-refocus.md), preserving [ADR-0001](architecture/adr/0001-separate-daily-and-journal-storage.md). Journal's job: direction + relief + reconciliation. Opening it should clear the head and restore ownership of the day, not assign homework. Three anchors target about two minutes apiece; fragments count and skipped days require no catch-up or migration debt.

## Scope and behavior

### Morning release / pre-flight

Before resuming the obvious carryover focus, ask what makes it right today and what it crowds out. Yesterday's nomination is input, not a commitment. Set three distinct slots: main thread; nagging/admin clear (inbox/statements); future/long-term step (e.g. NeetCode for early-2027 interviews). A fresh day requires no reading of missed days.

### Midday reset

Check handed-off/delegated threads as moving / stalled / done. Watchdogs/coordinators own stall-watching. Only blocked-on-Jermaine exceptions need his intervention. Re-choose an afternoon #1, including permission to change direction.

### Evening close

Name where time really went, including unplanned work: named work is not wasted. Record what worked/didn't, how it felt, a balanced interpretation, and one adjustment. Park open loops in Apple Reminders (brief journal context or links are enough). Deliberately nominate tomorrow's main thread; morning audits it afresh.

### Work-window boundaries

Provide compact, reusable prompts: hard START time/first action; soft END decision point to wrap or extend deliberately. Parking note takes about five minutes: current state, next step, loose ends. Ask exactly “What do I fear will go wrong if I stop now?” Concrete fear becomes a handoff constraint/check, then stop. Vague fear is comfort/momentum: stop anyway. Delegable SWE success means the coordinator agent can continue without him (setup-and-release). Only-you study/decisions may justify extending with a new end decision point. Do not implement timers, agents, or watchdog infrastructure.

### Conditional CBT

Keep `New Check-in` and `New Analyze Thought`, standalone Journal storage, backlinks, retries, and the managed `## Journal`, `### Check-ins`, `### Analyze Thoughts` headings. Explain that full CBT is conditional on feeling off-balance/unfocused/head messy, not a fourth daily anchor. Avoid exposing a full CBT checklist as compulsory daily work.

### Periodic review, not daily migration

Supply `Templates/Periodic Review.md`, usable manually through core Templates in a user-chosen review note, weekly or monthly when useful. Prompt perspective, forgotten-item rescue (Reminders and selected older notes), then done / delete / deliberately re-choose. Delete means an intentional user task decision, never automatic deletion of historical notes. Capture a chosen action in Reminders, or explicitly nominate it for a future Top 3; do not bulk-copy a backlog. Missed reviews create no review debt.

Inspection found no task migration engine in the starting revision. Preserve fresh daily rendering and add no unfinished-task queries, copying, task database, new macro, integration, or dependency. Brain remains current source of truth; Apple Reminders remains capture/park.

## Open decision — not implementation authority

**Structured app:** stays, planned differently, or goes? Leave unresolved in a dedicated decision ticket owned by Jermaine. No default, integration, removal, or endorsement is authorized here. This decision does not block the independent Markdown anchors.

## Files and installation contract

Update canonical Daily Note and supporting docs/example; mirror copied templates in `Vault Overlay`. Add Periodic Review to the manifest allowlist with the identical source/destination relative path, plus mirror and installation instructions. Existing QuickAdd script needs no behavior changes. Keep Daily/Journal paths and macro schema unchanged. No vault installation is requested; do not access a real vault or infer its identity. Preserve config backup policies and the runtime-vault/authorization/reload gates. Never rewrite QuickAdd data.json, workspace state, credentials, existing Daily notes, or existing Journal entries.

## Acceptance criteria

1. New daily notes start with a fresh-start message and the three small anchors; Top 3 has all three distinct types, not a generic backlog.
2. Carryover audit, delegation status/exception check, afternoon re-choice, actual-time reconciliation, feelings/adjustment, open-loop parking, and tomorrow nomination are usable editable prompts.
3. Hard starts, soft ends, parking context, concrete/vague fear handling, and delegable vs only-you success are described without automation.
4. CBT remains optional; both existing entry commands still create, backlink, deduplicate, and recover as before.
5. Periodic review is outside daily creation and explicitly requires done/delete/re-choose decisions; no automatic migration or competing task store exists.
6. Creating a new daily note after a multi-day gap does not copy old unfinished tasks, modify old notes, create missed-day notes, or create a Journal entry. Adding an optional CBT entry preserves filled anchors and unrelated text.
7. Manifest, sources, mirrors, README, SETUP, example, and handoff package inventory agree. New Periodic Review installs/verifies through the existing manifest consumer; no config-policy changes.
8. Light Node checks pass without weaker assertions. Run installation-guidance audit; record applicability and proof in the handoff. No macOS/iOS UAT claim without human testing.

## Verification and rollout

Run `node --test Scripts/Journal\ Flow.test.mjs setup/install.test.mjs` sequentially/lightly. Extend the existing workflow tests only for fresh-start preservation and populated-anchor/link preservation. Check all manifest source/overlay bytes, frontmatter delimiters, script parseability, and CSS braces. Installation tests use disposable fixtures, not a live vault. Read-only inspection/Markdown preview cannot establish Obsidian runtime behavior; Jermaine performs macOS/iOS UAT after a separately authorized install/reload.

For UAT: return after missed days without catch-up; try each anchor in about two minutes; audit an obvious carryover focus; hand off SWE without watching it; try a stop fear/parking note; optionally create both CBT types; create a periodic review using Templates without daily backlog insertion. Structured remains unresolved.

Rollback repository changes by reverting the implementation commit; no existing vault or notes are touched by this task. Future installation uses the existing preview-first identity and backup flow, not automatic rollout. Local-only endpoint: committed artifacts and checks, then coordinator issue filing/push/PR. No merge.
