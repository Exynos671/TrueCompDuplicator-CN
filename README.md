# True Comp Duplicator — Simplified Chinese Localization

[简体中文](README-CN.md) | English

An **unofficial** Simplified Chinese localization of [True Comp Duplicator v3.9.14](https://aescripts.com/true-comp-duplicator/), the After Effects script by Brennan Chapman.

- **Localized version:** `v3.9.14-cn`
- **Latest release:** [GitHub Releases](https://github.com/Exynos671/TrueCompDuplicator-CN/releases/latest)
- **Repository:** [Exynos671/TrueCompDuplicator-CN](https://github.com/Exynos671/TrueCompDuplicator-CN)

> This repository is a community translation, not an official release from Brennan Chapman or aescripts. The original script's copyright and terms remain with their respective owners — see [NOTICE.md](NOTICE.md).

## Download

Grab the latest release assets from the [Releases](https://github.com/Exynos671/TrueCompDuplicator-CN/releases/latest) page:

| Asset | Description |
| --- | --- |
| `TrueCompDuplicator-CN-v3.9.14-cn.jsx` | The localized script (UTF-8 with BOM) |
| `TrueCompDuplicator-CN-v3.9.14-cn.zip` | Script plus English/Chinese README, notice, and release notes |

You can also use the source file directly: [release/True Comp Duplicator CN.jsx](<release/True Comp Duplicator CN.jsx>).

## Installation

1. Copy `True Comp Duplicator CN.jsx` into the After Effects scripts folder:
   - `…/Adobe After Effects <version>/Support Files/Scripts/`
2. Optional — to use it as a dockable panel, place the file in:
   - `…/Support Files/Scripts/ScriptUI Panels/`
3. Run it from **File → Scripts → Run Script File…**, or restart After Effects and choose it from the **Window** menu.
4. Requires After Effects CS3 or later.

The script provides the original functionality: duplicate comp hierarchies including sub-comps, rename copies, update expressions, duplicate footage/solids, exclude items by prefix/suffix/regex, limit recursion depth, group duplicates into a folder, select duplicates, and collect dependencies.

## What is localized

| Area | Localized content |
| --- | --- |
| Main panel | Panel title, section titles (新项目命名 / 选项 / 工具), all checkboxes and static labels, dropdown items (前缀 / 后缀 / 首位 / 末位 / 正则匹配), buttons |
| Progress dialog | Window and task titles, Cancel / OK buttons, result summary text |
| Help window | Full help text, header, and website button |
| Expression error window | Window title, message, OK button |
| Validation and alerts | Depth limit, copy count, prefix/suffix, search/replace, exclude filter, folder grouping, selection checks, and all other `alert` texts |
| Source comments | Version history, section comments, function comments, and commented-out debug lines |

## Differences from the original (beyond text)

1. **`tcd_prefValueMap` added**: dropdown items are Chinese, so preferences saved by the original English version (`Prefix` / `Suffix` / `Matching Regex` / `First` / `Last`) would otherwise be silently ignored. The map converts those values to the matching Chinese UI items on load. It only affects the `DropDownList` branch; checkbox and text-field logic is unchanged.
2. **Curly-quote fix**: the original progress dialog uses `properties:{name:’cancel’}` with U+2019 curly quotes, which ExtendScript does not accept as string delimiters. The localized version uses ASCII `'cancel'`.
3. **Removed five redundant `.toLowerCase()` calls**: the original lowercased dropdown text before comparing it to English literals. Chinese items have no case, so the comparisons are direct and equivalent.
4. **Pre-existing defects preserved**: undefined `prevComps` in `tcd_collect`, the `aligment` typo, the 2-vs-3 argument mismatch in `tcd_processExpressions`, and unused helpers (`escapeRegExp`, `tcd_getItemWithID`, `tcd_folderNameDef`, `newSel`) are intentionally left unchanged.

## Intentionally left in English

- `tcd_scriptName = "True Comp Duplicator"` — this is also the preference-settings storage key, so changing it would invalidate existing user preferences. It appears in window titles (for example, `True Comp Duplicator v3.9.14`).
- Undo-group names: `True Comp Duplicator` and `Collect Dependencies` (shown in After Effects' Edit → Undo menu).
- After Effects proper nouns and API syntax: `After Effects CS3`, `Scripts`, `ScriptUI Panels`, `comp("…").layer("…")`.
- Label color names (including the `"Red"` default): these come from After Effects' own preferences via `tcd_getColorNames()`.
- Runtime strings supplied by After Effects: comp names, layer names, and error object text.

## Compatibility and verification

- The file is **UTF-8 with BOM** (matching the original English script, which also has a BOM), uses LF line endings, and is 74,221 bytes.
- Syntax check passed: `node --check` on a `.js` copy exits with code 0.
- Static comparison against the original: 33 function definitions and all `tcd_*` identifiers are present 1:1 (the only new identifier is `tcd_prefValueMap`); executable code was not added or removed beyond the documented changes; braces, parentheses, and brackets are balanced; string continuations, escape sequences, and regex literals are intact.
- SHA-256 of the script: `94B40F48D6B859F8FB28E612B238E99C8CC5F48C436A3EA01409450C55B909C3`.
- **Not verified:** execution inside a live After Effects session. The verification was static plus a Node parser check.

If After Effects displays garbled Chinese characters, open the script in an editor and save it explicitly as **UTF-8 with BOM**.

## Credits

- **True Comp Duplicator** © 2010 Brennan Chapman. Author: Brennan Chapman. 2.0 enhancements: Brennan Chapman & Lloyd Alvarez.
- Original distribution and support: [aescripts.com](https://aescripts.com/true-comp-duplicator/).
- Simplified Chinese localization: community contribution in this repository. This project is not affiliated with or endorsed by Brennan Chapman or aescripts.

If you are a rights holder and want content changed or removed, please open an issue in this repository.
