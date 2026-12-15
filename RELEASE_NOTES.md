# True Comp Duplicator CN — v3.9.14-cn

**Release date:** 2026-12-15  
**Based on:** True Comp Duplicator v3.9.14 by Brennan Chapman  
**Language:** Simplified Chinese

An unofficial Simplified Chinese localization release of True Comp Duplicator for Adobe After Effects.

## What's new

- **Full Simplified Chinese localization**
  - Main panel: panel title, section titles, checkboxes, labels, dropdown items, and buttons.
  - Progress dialog: window/task titles, Cancel/OK buttons, and result summaries.
  - Help window: complete help text, header, and website button.
  - Expression error window: title, message, and OK button.
  - All validation and error `alert` messages.
  - Source comments and version-history comments.
- **Preference compatibility** — added `tcd_prefValueMap` so English preference values saved by the original version (`Prefix`, `Suffix`, `Matching Regex`, `First`, `Last`) automatically map to the new Chinese dropdown items.
- **Curly-quote fix** — replaced the original `properties:{name:’cancel’}` (U+2019) with ASCII `'cancel'`.
- **Case handling cleanup** — removed five redundant `.toLowerCase()` calls used for English dropdown comparisons.
- **Encoding** — released as UTF-8 with BOM (matching the original), LF line endings.

## Assets

| Asset | Description |
| --- | --- |
| `TrueCompDuplicator-CN-v3.9.14-cn.jsx` | Localized script (UTF-8 with BOM) |
| `TrueCompDuplicator-CN-v3.9.14-cn.zip` | Script, English/Chinese README, notice, and release notes |

**SHA-256 of `TrueCompDuplicator-CN-v3.9.14-cn.jsx`:**  
`94B40F48D6B859F8FB28E612B238E99C8CC5F48C436A3EA01409450C55B909C3`

## Installation

1. Copy `True Comp Duplicator CN.jsx` to your After Effects `Support Files/Scripts/` folder.
2. For a dockable panel, place it in `Support Files/Scripts/ScriptUI Panels/`.
3. Run it from **File → Scripts → Run Script File…**, or restart After Effects and open it from **Window**.
4. Requires After Effects CS3 or later.

## Verification

- `node --check` on a `.js` copy of the script: exit code 0.
- Static comparison against the original: all 33 function definitions and existing `tcd_*` identifiers preserved; only new identifier is `tcd_prefValueMap`; braces/parentheses/brackets balanced; string continuations, escapes, and regex literals intact.
- Binary checks: UTF-8 with BOM (`EF BB BF`), LF line endings, 74,221 bytes.
- **Not verified:** execution in a live After Effects session.

## Notes

- `tcd_scriptName` remains `True Comp Duplicator` because it is also the preference-settings key; window titles therefore keep the English script name.
- Undo-group names remain in English (`True Comp Duplicator`, `Collect Dependencies`).
- Pre-existing issues in the original script are intentionally preserved and documented in [README.md](README.md).
- This is an unofficial community localization. Original script copyright and terms remain with Brennan Chapman and the respective rights holders; see [NOTICE.md](NOTICE.md).
