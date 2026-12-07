# Obsidian Daily Note and Journal Flow

A cross-platform Obsidian journal for direction, relief, and reconciliation: three small daily anchors, with conditional standalone CBT entries.

## What this package provides

- Morning release / pre-flight, midday reset, and evening close (~2 minutes each). Fragments count; missed days incur no catch-up debt.
- Typed Top 3: a main thread, a nagging/admin clear, and a future/long-term step.
- A separate weekly/monthly Periodic Review for perspective and deliberate done / delete / re-choose decisions, never automatic daily task migration.
- Optional standalone **Check-in** and **Analyze Thought** notes when off-balance, unfocused, or mentally messy, stored under dated `Journal` folders.
- Persisted canonical links from each Daily Note to its journal entries.
- A QuickAdd workflow that runs on macOS and iOS.
- The Click Guard plugin prevents accidental Live Preview edits on card backgrounds while preserving controls, labels, and links. Use Ctrl+click (Cmd+click on macOS), Alt+click, or double-click to intentionally edit card text.
- An optional CSS snippet for a restrained teal, card-based appearance.

## Recommended vault structure

```text
Daily/
└── 2026-08-13/
    └── 2026-08-13.md

Journal/
└── 2026-08-13/
    ├── 2026-08-13 0742 Check-in.md
    └── 2026-08-13 0746 Analyze Thought.md

Templates/
├── Daily Note.md
├── Periodic Review.md
└── Journal/
    ├── Check-in.md
    └── Analyze Thought.md
```

The Daily Note gives direction and reconciles the day; it is not a task store. Brain remains the current source of truth; Apple Reminders is the capture/park tool. Journal entries remain specialized child notes. The Journal folder is created lazily when the first journal workflow runs.

## Workflow

1. **Morning:** audit the obvious carryover focus before diving in; what would it crowd out? Choose main/admin/future Top 3.
2. **Midday:** check delegated threads (moving / stalled / done); handle only blocked-on-you exceptions and re-choose afternoon #1. Coordinators/watchdogs own stall-watching.
3. **Evening:** name actual and unplanned work, what worked/didn't, feelings and a balanced view, one adjustment. Park open loops in Reminders; nominate tomorrow's main thread for a fresh morning audit.

Use hard START edges and soft END decision points: wrap with a ~5-minute parking note (state, next step, loose ends), or extend deliberately. Ask “What do I fear will go wrong if I stop now?” Turn concrete fear into a handoff constraint/check, then stop; vague comfort/momentum means stop anyway. Delegable SWE succeeds when an agent can continue without you; only-you study/decisions may justify extending.

When useful, run `New Check-in` or `New Analyze Thought`. The entry is created under `Journal/YYYY-MM-DD/` and linked once under its Daily Note subtype. A date mismatch lets you choose the active note or today's note. Existing commands and synced Markdown script work on macOS and iOS; platform UAT remains user-owned.

For periodic perspective, create a separate note wherever you keep reviews and insert `Periodic Review` with core Templates. Rescue forgotten items from Reminders/selected old notes; decide done, delete, or deliberately re-choose. No backlog is copied into a new day; a missed review creates no debt.

**Open decision:** Structured's role (stay, plan differently, or go) is unresolved; this workflow makes no integration/removal decision. See [ADR-0002](docs/architecture/adr/0002-journal-refocus.md), the [spec](docs/refocus-spec.md), and [tickets](docs/refocus-tickets.md).

## Plugins

Keep **Daily notes**, **Templates**, **Search**, and **Word count** enabled. Install and enable **QuickAdd** from Community plugins, then configure the two macros documented in [SETUP.md](SETUP.md). Enable **Journal Flow Click Guard** under **Installed plugins** (it is a local homebrewed plugin that never appears in public Community search; reload plugins after copying) to prevent accidental Live Preview edits when clicking card backgrounds.

## Agent-assisted installation

Read `AGENTS.md` and `setup/manifest.json`. Get the exact active-vault path from the running Obsidian console with `app.vault.adapter.basePath`, canonicalize it, and never infer a parent or child vault. Enumerate and record ancestor/descendant `.obsidian` roots as separate candidates; with runtime identity and direct `<canonical-active-vault>/.obsidian` present, do not stop merely because other roots exist. Stop only when runtime identity is unavailable, the direct config is absent, or the path cannot be proved.

Show the complete dry-run, then obtain authorization repeating that exact canonical path before applying:

```bash
node setup/install.mjs --vault "<canonical-active-vault>" --dry-run
node setup/install.mjs --vault "<canonical-active-vault>" --apply
node setup/verify.mjs --vault "<canonical-active-vault>"
```

After apply, fully restart/reload Obsidian, confirm Click Guard under Installed plugins and with the developer-console registry checks in `AGENTS.md`. QuickAdd `data.json` remains a schema-sensitive UI step unless an approved schema is available.

## Start here

Read [SETUP.md](SETUP.md), then copy `Templates`, `Scripts`, `Snippets`, and `Plugins` into the vault.
