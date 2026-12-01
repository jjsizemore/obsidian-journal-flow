# Journal refocus tickets

Target: `jjsizemore/obsidian-journal-flow`. Parent spec: [refocus-spec.md](refocus-spec.md). Each section below is a complete issue body. Coordinator: file the spec first, replace local keys with real issue links, and add native blocked-by relationships where supported (otherwise retain explicit linked Blocked by text). Do not fabricate issue numbers. Implementation tickets R1–R3 are delivered together locally; R4 stays open and needs Jermaine's decision.

## R1 — Refocus the daily template on three small anchors

**Parent:** Journal refocus spec. **Blocked by:** none. **Type:** implementation.

### Change

Implement ADR-0002 in the Daily Note and its overlay mirror. Lead with fresh-start permission and roughly two-minute anchors. Morning audits obvious carryover focus and chooses main/admin/future Top 3. Midday checks moving/stalled/done handoffs, blocked-on-Jermaine exceptions, and afternoon #1. Evening reconciles actual/unplanned work, what worked/didn't, feelings/balanced interpretation, one adjustment, open-loop parking, and tomorrow nomination. Include a compact work-window prompt: hard start, soft end, five-minute state/next-step/loose-end parking, stop fear converted to constraint/check if concrete or stop anyway if vague. Explain setup-and-release vs only-you extension. Keep full CBT conditional and preserve managed headings/commands. Do not add a task store or change scripts without need.

### Acceptance

- Editable prompts cover all three typed priorities and anchors without catch-up debt.
- No generic daily task backlog, automatic carryover, or mandatory CBT checklist.
- Managed Journal headings remain exact; filled anchors survive optional journal link insertion.
- Canonical template and overlay match byte-for-byte.

## R2 — Put deliberate task decisions in a periodic review

**Parent:** Journal refocus spec. **Blocked by:** none. **Type:** implementation.

### Change

Add a plain Markdown `Templates/Periodic Review.md` and identical overlay. Weekly/monthly, on demand: perspective, forgotten-item rescue from Reminders/selected old notes, explicit done/delete/deliberately re-choose decisions. Keep capture/park in Apple Reminders; brain remains current source of truth. Re-choosing is not copying all unfinished tasks. Do not migrate or delete historical notes, build an automation engine, or add a QuickAdd macro. Register the exact template source/destination in `setup/manifest.json` with existing backup behavior.

### Acceptance

- Core Templates can insert the review into a user-chosen note independently of daily creation.
- Review prompts cover perspective and deliberate decisions; skipped reviews incur no debt.
- Existing manifest-driven install/verify includes the review; source and overlay match.
- Daily creation does not read or copy unfinished tasks or create reviews.

## R3 — Align guidance/example and verify the refocused flow

**Parent:** Journal refocus spec. **Blocked by:** R1, R2. **Type:** implementation/verification.

### Change

Update README, SETUP, the install handoff inventory, and Daily example to describe anchors, conditional CBT, periodic review, Reminders split, boundaries/delegation, and the unresolved Structured decision. Preserve active-vault identity, dry-run/path-repeating authorization, backups, QuickAdd schema, and reload/manual UAT gates. Add focused behavioral regressions to existing workflow tests: fresh daily creation across missed days leaves old tasks/notes untouched and optional journal entries preserve filled anchors. Use the actual templates. Run light workflow/install checks and the repo-local installation-guidance audit; no heavy parallel suites or live-vault writes.

### Acceptance

- Docs point to ADR/spec and match installed files and unchanged macros/storage.
- Example demonstrates a main/admin/future day, delegation, actual/unplanned work and parking without a backlog.
- `node --test Scripts/Journal\ Flow.test.mjs setup/install.test.mjs` passes; existing tests are not weakened.
- Source/mirror/manifest checks and installation-guidance audit have recorded commands/results.
- macOS/iOS UAT and real-vault installation remain human-owned, not falsely reported as tested.

## R4 — Decide Structured's role without assuming an integration

**Parent:** Journal refocus spec. **Blocked by:** none (independent decision). **Type:** decision. **Owner:** Jermaine. **Status:** open; not implemented.

### Question

Should Structured stay as-is, be planned differently, or go? The anchor implementation must not silently select any option. Gather which current use provides containment/relief versus homework or duplicate planning, and what belongs in Reminders versus a journal work window. Do not install, remove, sync, or recommend a default app role before the decision.

### Acceptance

- Jermaine explicitly chooses and records the role and rationale, including any trial criteria.
- Any resulting implementation/integration/removal is separately scoped and authorized.
- Until then, docs label Structured unresolved; this issue does not block R1–R3.
