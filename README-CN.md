# True Comp Duplicator 简体中文汉化版

简体中文 | [English](README.md)

这是 After Effects 脚本 [True Comp Duplicator v3.9.14](https://aescripts.com/true-comp-duplicator/)（作者：Brennan Chapman）的**非官方**简体中文汉化版。

- **汉化版本：** `v3.9.14-cn`
- **最新发布：** [GitHub Releases](https://github.com/Exynos671/TrueCompDuplicator-CN/releases/latest)
- **仓库地址：** [Exynos671/TrueCompDuplicator-CN](https://github.com/Exynos671/TrueCompDuplicator-CN)

> 本仓库为社区汉化项目，并非 Brennan Chapman 或 aescripts 的官方发布。原版脚本的版权与使用条款归其权利人所有，详见 [NOTICE.md](NOTICE.md)。

## 下载

从 [Releases](https://github.com/Exynos671/TrueCompDuplicator-CN/releases/latest) 页面下载最新版本资产：

| 资产 | 说明 |
| --- | --- |
| `TrueCompDuplicator-CN-v3.9.14-cn.jsx` | 汉化后的脚本（UTF-8 带 BOM） |
| `TrueCompDuplicator-CN-v3.9.14-cn.zip` | 脚本 + 中英文 README、版权声明与发布说明 |

也可以直接使用仓库中的源文件：[release/True Comp Duplicator CN.jsx](<release/True Comp Duplicator CN.jsx>)。

## 安装与使用

1. 把 `True Comp Duplicator CN.jsx` 复制到 After Effects 的脚本目录：
   - `…/Adobe After Effects <版本>/Support Files/Scripts/`
2. 可选：想作为可停靠面板使用，就放入：
   - `…/Support Files/Scripts/ScriptUI Panels/`
3. 从 AE 菜单 **文件 → 脚本 → 运行脚本文件…** 运行，或重启 AE 后从 **窗口** 菜单中调用。
4. 需要 After Effects CS3 或更高版本。

脚本功能与原版一致：完整复制合成层级（含所有子合成）、重命名副本、更新表达式、复制素材/纯色层、按前缀/后缀/正则排除项目、限制递归深度、将项目归入新文件夹、选中新副本、收集依赖项等。

## 汉化范围

| 位置 | 汉化内容 |
| --- | --- |
| 主面板 | 面板标题、分组标题（新项目命名 / 选项 / 工具）、全部复选框和静态文本、下拉选项（前缀 / 后缀 / 首位 / 末位 / 正则匹配）、按钮 |
| 进度对话框 | 窗口与任务标题、取消 / 确定按钮、结果统计文案 |
| 帮助窗口 | 完整帮助正文、标题、官网按钮 |
| 表达式错误窗口 | 窗口标题、提示语、确定按钮 |
| 输入校验与错误提示 | 深度限制、复制份数、前缀/后缀、搜索替换、排除过滤、归入文件夹、选择校验等全部 `alert` 文本 |
| 源码注释 | 版本历史、章节注释、函数说明、被注释掉的调试代码说明 |

## 与原版的差异（除文案外）

1. **新增 `tcd_prefValueMap`**：下拉选项变为中文后，原版保存的英文偏好值（`Prefix` / `Suffix` / `Matching Regex` / `First` / `Last`）会匹配不到而被静默忽略。该映射表会在载入时把它们转换成对应的中文选项。只作用于 `DropDownList` 分支，复选框和文本框逻辑未改。
2. **修复弯引号隐患**：原版进度对话框写成了 `properties:{name:’cancel’}`，使用的是 U+2019 弯引号，ExtendScript 不接受它作为字符串定界符。汉化版改用 ASCII 的 `'cancel'`。
3. **去掉 5 处多余的 `.toLowerCase()`**：原版先把下拉文本转小写再与英文比较；中文选项没有大小写，直接比较即可，行为等价。
4. **保留原版既有问题**：`tcd_collect` 中未定义的 `prevComps`、`aligment` 拼写错误、`tcd_processExpressions` 的 2 对 3 参数不匹配，以及未使用的 `escapeRegExp` / `tcd_getItemWithID` / `tcd_folderNameDef` / `newSel`，均按原样保留，未擅自修改逻辑。

## 有意保留英文的部分

- `tcd_scriptName = "True Comp Duplicator"`：它同时是 `app.settings` 的偏好设置存储键，改成中文会让老用户的设置全部失效；因此面板标题等位置仍会显示 `True Comp Duplicator v3.9.14`。
- 撤销组名称：`True Comp Duplicator` 与 `Collect Dependencies`，显示在 AE 的「编辑 → 撤销」菜单中。
- AE 专有名词和 API 写法：`After Effects CS3`、`Scripts`、`ScriptUI Panels`、`comp("…").layer("…")`。
- 标签颜色名称（包括默认的 `"Red"`）：来自 AE 自身的偏好设置，由 `tcd_getColorNames()` 读取。
- AE 运行时提供的合成名、图层名和错误对象文本。

## 兼容性与验证

- 文件编码为 **UTF-8 带 BOM**（与原版英文脚本一致），换行符为 LF，大小 74,221 字节。
- 语法检查通过：复制为 `.js` 后运行 `node --check`，退出码为 0。
- 与原版静态比对：33 个函数定义和全部 `tcd_*` 标识符一一对应（唯一新增标识符为 `tcd_prefValueMap`）；除上述已说明改动外，没有增删可执行代码；`{}`、`()`、`[]` 配平；字符串续行、转义序列和正则字面量保持原样。
- 脚本 SHA-256：`94B40F48D6B859F8FB28E612B238E99C8CC5F48C436A3EA01409450C55B909C3`。
- **未验证：** 未在真实 After Effects 环境中运行测试，以上为静态比对与 Node 语法解析检查。

如果 After Effects 中仍显示中文乱码，请用编辑器把脚本另存为 **UTF-8 带 BOM** 后再试。

## 致谢

- **True Comp Duplicator** © 2010 Brennan Chapman。作者：Brennan Chapman。2.0 版增强：Brennan Chapman 与 Lloyd Alvarez。
- 原版发布与支持：[aescripts.com](https://aescripts.com/true-comp-duplicator/)。
- 简体中文汉化：本仓库社区贡献。本项目与 Brennan Chapman 及 aescripts 无关联，也未获其背书。

如果你是版权方并希望修改或移除本仓库内容，请在本仓库提交 Issue。
