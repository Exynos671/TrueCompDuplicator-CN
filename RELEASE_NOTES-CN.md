# True Comp Duplicator CN — v3.9.14-cn

**发布日期：** 2026-12-15  
**基于版本：** True Comp Duplicator v3.9.14（作者：Brennan Chapman）  
**语言：** 简体中文

这是 Adobe After Effects 脚本 True Comp Duplicator 的非官方简体中文汉化版发布。

## 更新内容

- **完整简体中文汉化**
  - 主面板：面板标题、分组标题、复选框、静态文本、下拉列表选项和按钮。
  - 进度对话框：窗口/任务标题、取消/确定按钮、结果统计文案。
  - 帮助窗口：完整帮助正文、标题和官网按钮。
  - 表达式错误窗口：标题、提示语和确定按钮。
  - 全部输入校验与错误 `alert` 提示。
  - 源码注释与版本历史注释。
- **偏好设置兼容** — 新增 `tcd_prefValueMap`，原版保存的英文偏好值（`Prefix`、`Suffix`、`Matching Regex`、`First`、`Last`）会自动映射为新的中文下拉选项。
- **弯引号修复** — 将原版 `properties:{name:’cancel’}`（U+2019）改为 ASCII 的 `'cancel'`。
- **大小写处理清理** — 移除 5 处用于英文下拉比较的冗余 `.toLowerCase()`。
- **编码** — 以 UTF-8 带 BOM 发布（与原版一致），LF 换行。

## 发布资产

| 资产 | 说明 |
| --- | --- |
| `TrueCompDuplicator-CN-v3.9.14-cn.jsx` | 汉化脚本（UTF-8 带 BOM） |
| `TrueCompDuplicator-CN-v3.9.14-cn.zip` | 脚本、中英文 README、版权声明和发布说明 |

**`TrueCompDuplicator-CN-v3.9.14-cn.jsx` 的 SHA-256：**  
`94B40F48D6B859F8FB28E612B238E99C8CC5F48C436A3EA01409450C55B909C3`

## 安装方法

1. 将 `True Comp Duplicator CN.jsx` 复制到 After Effects 的 `Support Files/Scripts/` 目录。
2. 如需作为可停靠面板使用，请放入 `Support Files/Scripts/ScriptUI Panels/`。
3. 从 **文件 → 脚本 → 运行脚本文件…** 运行，或重启 After Effects 后从 **窗口** 菜单打开。
4. 需要 After Effects CS3 或更高版本。

## 验证

- 将脚本复制为 `.js` 后执行 `node --check`：退出码为 0。
- 与原版静态比对：33 个函数定义和全部原有 `tcd_*` 标识符均保留；唯一新增标识符为 `tcd_prefValueMap`；`{}`、`()`、`[]` 配平；字符串续行、转义序列和正则字面量保持原样。
- 文件检查：UTF-8 带 BOM（`EF BB BF`）、LF 换行、74,221 字节。
- **未验证：** 未在真实 After Effects 环境中运行测试。

## 说明

- `tcd_scriptName` 保持为 `True Comp Duplicator`，因为它同时是偏好设置存储键，因此窗口标题仍保留英文脚本名。
- 撤销组名称保持英文（`True Comp Duplicator`、`Collect Dependencies`）。
- 原版脚本中已存在的问题按原样保留，具体说明见 [README-CN.md](README-CN.md)。
- 本项目为非官方社区汉化。原版脚本的版权与使用条款归 Brennan Chapman 及相关权利人所有，详见 [NOTICE.md](NOTICE.md)。
