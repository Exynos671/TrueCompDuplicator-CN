function bc_TrueCompDuplicator (thisObj) {
    /////////////////////////////////////////////////////////////////////////
    //
    // True Comp Duplicator v3  ——  简体中文汉化版
    //
    // ©2010 Brennan Chapman
    // 作者: Brennan Chapman
    // 2.0 版增强: Brennan Chapman & Lloyd Alvarez
    //
    // 本脚本可以完整复制合成层级结构（包括其下的所有子合成）。
    // 同时会保证：如果同一个合成被多次引用，它只会被复制一次，
    // 其余所有引用都会指向第一个复制出来的合成。
    //
    // 版本历史
    // 1.0 首次发布 - 04/2010
    // 2.0 增加界面、复制项名称的搜索替换、保持层级结构并归入新文件夹选项、非英文版 AE 支持，通过 CS5 测试 - 05/2010
    // 2.1 修复使用“归入新文件夹”选项时的文件夹层级问题，以及 CS3 合成名称长度限制的缺陷 - 08/2010
    // 2.2 修复从“脚本”菜单运行脚本时的缺陷 - 02/2011 (LA)
    // 3.0 大规模更新
    //      - 更新表达式
    //      - 多份复制
    //      - 深度限制
    //      - 复制素材项
    //      - 排除过滤器
    //      - 可一次选择多个合成
    //      - 改进命名
    //      - 帮助
    //      - 进度对话框
    // 3.1 - 修复
    //      新功能
    //      - 表达式错误窗口
    //      - 新的表达式更新算法及帮助信息
    //      缺陷修复
    //      - 修复合成名称中特殊字符（* / # $ %）导致的错误。
    //      - 修复替换合成名称和图层名称时出现的表达式错误。
    //      - 修复表达式计数器未重置的问题。
    //      - 修复多份复制时表达式只使用最后一份的问题。
    // 3.2 - 修复
    //      - 修复变量问题：Elementary 脚本与 tcd_prefsToSave 冲突
    // 3.3 - 修复
    //      - 修复名称中的搜索替换以及末位数字递增功能
    //      - 增加“递增末位数字”的界面选项
    // 3.4 - 修复
    //      - 调整重命名中递增与搜索替换的执行顺序
    // 3.5 - 修复
    //      - 修复替换表达式时的正则表达式错误，并支持一行中
    //         出现多个 comp("***").layer("***") 表达式
    // 3.6 - 修复
    //      - 修复 CS3 之后名称长度可超过 31 个字符的问题
    //      - 增加为副本设置标签颜色的功能
    // 3.7 - 修复
    //      - 调整递增的执行顺序，使其在搜索替换之后进行
    //      - 增加可递增名称首位或末位字符的功能
    // 3.8 - 修复
    //      - 修复在所有 After Effects 版本中获取标签颜色的兼容性
    //
    // 3.9 - 修复
    //      - 修复与 After Effects CC 的兼容性
    // 3.9.1 - 修复
    //      - After Effects CS4 修复：CS4 只有 15 种标签颜色，而当前版本为 16 种
    // 3.9.2 - 修复
    //      - 修复去除前导零的问题
    // 3.9.3 - 修复
    //      - 修复文件夹名称中不含数字时“将项目归入文件夹”的缺陷
    // 3.9.4 - 功能与修复
    //      - 修复多余的调试代码被启用而弹出脚本编辑器的问题
    //      - 为排除功能增加正则表达式选项
    // 3.9.5 - 修复正则表达式缺陷 - 注释掉第 974 行的 $.writeln - LA
    // 3.9.6 - 修复
    //      - 为标签颜色增加 try / catch 容错
    // 3.9.7 - 功能
    //      - 增加复制纯色层
    //      - 当复制的选择中包含合成以外的项目时弹出错误对话框
    //      - 增加“选中副本”选项，复制后可自动选中新生成的顶层副本
    // 3.9.8 - 修复
    //      - 修复因偏好设置导致复制无法工作的缺陷
    // 3.9.9 - 修复
    //      - 修复未勾选递增时 AE 仍自动递增名称的问题
    // 3.9.10 - 功能
    //      - 加快表达式的更新速度
    // 3.9.11 - 功能
    //      - 修复帮助界面中的版本标识
    // 3.9.12 - 修复
    //      - 修复加载偏好设置时的 Unicode 错误
    // 3.9.13 - 修复
    //      - 修复调试输出
    // 3.9.14 - 修复
    //      - 将工具封装为全局函数，修复全局内存空间问题
    //
    // 简体中文汉化版说明
    //      - 界面、提示、帮助、进度与错误信息全部汉化。
    //      - 内部脚本名（用于保存偏好设置）保持英文，以兼容原版设置。
    //      - 新增 tcd_prefValueMap，可自动识别原版保存的英文选项值并映射为中文选项。
    //      - 修复原版 progressDlg 中取消按钮 properties 使用弯引号（’cancel’）导致的隐患。
    //      - 新增文件: release/True Comp Duplicator CN.jsx（UTF-8 带 BOM 编码）
    ////////////////////////////////////////////////////////////////////////

    // 全局变量
    var tcd_origParentFolder, tcd_parentFolder, tcd_fixExp, tcd_maxDepth, tcd_copyNum, tcd_progDlg;
    var tcd_scriptName = "True Comp Duplicator";
    var tcd_version = "3.9.14";
    var tcd_folderNameDef = "复制的合成";
    var tcd_strHelpHeader = tcd_scriptName + " v" + tcd_version;
    var tcd_strHelpText = "本脚本可以完整复制所选合成的层级结构，包括其下的所有子合成。\n\
如果同一个合成被多次引用，它只会被复制一次，其余所有引用都会指向第一个复制出来的合成。\n\
如果这些合成在项目面板中位于特定的文件夹层级中，复制时会保留或一并复制该文件夹层级（取决于你的设置）。\n\
本版本提供了对复制过程更强的控制能力，可以为你节省更多时间。\n\
新项目命名\n\
- 你可以为复制出的项目名称添加前缀或后缀。\
\t（合成、文件夹和素材都适用）\
- 你可以对复制出的项目名称执行搜索并替换文字。\
\t注意：搜索字符串不区分大小写。\n\
选项\n\
- 将复制出的项目归入指定名称的新文件夹中。\
- 排除名称中包含指定前缀/后缀的项目。\
\t这样可以只复制部分嵌套的合成/素材。\
- 深度限制：控制复制过程向下递归的层数。\
- 随复制引起的合成名称变化同步更新表达式。\
\t注意：更新表达式时，只有以下项目引用会被更新。\
      comp(\"副本项目名称\")\
      comp(\"副本项目名称\").layer(\"副本项目名称\")\
      thisComp.layer(\"副本项目名称\")\
- “复制素材”会复制项目面板中的素材引用。\
\t之后你可以右键点击复制出的素材，\
\t将其替换为其他图片/视频。\
\t注意：这并不会真正复制硬盘上的文件，\
\t只会复制项目中的引用。它不会复制纯色层、\
\t调整图层或空对象。\n\
- “复制纯色层”会复制合成中使用的纯色层。\n\
- “选中副本”会在复制完成后自动选中新生成的顶层副本。\n\
你还可以指定复制的份数。\
注意：每一份名称中的最后一个数字会自动递增；如果名称中没有数字，则会自动添加一个。\n\
本版本脚本需要 After Effects CS3 或更高版本。将脚本放入 Scripts 文件夹下的 ScriptUI Panels 子文件夹中，即可作为可停靠面板使用，之后可从“窗口”菜单中调用本脚本。";
    var previousComps = [];
    var previousFolders = [];
    var previousFootage = [];
    var tcd_prefsToSave = [];
    var tcd_expFixCount = 0;

    // 汉化版新增：旧版（英文界面）保留下来的偏好设置值到中文界面值的映射表。
    // 这样从原版升级到汉化版时，之前保存的选项（如“First/Last”“Matching Regex”）
    // 仍然能够正确地对应到界面上的中文选项，不会出现下拉列表选错项的情况。
    var tcd_prefValueMap = {
        "Prefix": "前缀",
        "Suffix": "后缀",
        "Matching Regex": "正则匹配",
        "First": "首位",
        "Last": "末位"
    };

    // -- 原型扩展
    if (typeof String.prototype.startsWith != 'function') {
        String.prototype.startsWith = function (str) {
            return this.indexOf(str) == 0;
        };
    }

    if (typeof String.prototype.endsWith != 'function') {
        String.prototype.endsWith = function (str) {
            return this.slice(-str.length) == str;
        };
    }

    // -- 函数
    function escapeRegExp(str) {
        return str.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
    }

    // 按 1-16 的顺序获取标签颜色的名称
    function tcd_getColorNames() {
        var colors = [];

        // 查找有效的标签偏好设置键
        var prefKeyBase = "Label Preference Text Section ";
        var prefKey = null;
        for (var i = 1; i <= 10; i++) {
            var newPrefKey = prefKeyBase + i;
            if (parseFloat(app.version) >= 12) {
                // After Effects CC 将偏好设置文件拆分成了不同的组
                // 添加第三个参数可以指定要查找的偏好设置文件
                if (app.preferences.havePref(newPrefKey, "Label Text ID 2 # 1", PREFType.PREF_Type_MACHINE_INDEPENDENT)) {
                    prefKey = newPrefKey;
                    break;
                }
            } else {
                if (app.preferences.havePref(newPrefKey, "Label Text ID 2 # 1")) {
                    prefKey = newPrefKey;
                    break;
                }
            }
        }

        if (prefKey) {
            if (parseFloat(app.version) >= 12) {
                for (var i = 1; i <= 16; i++) {
                    if (app.preferences.havePref(newPrefKey, "Label Text ID 2 # " + i, PREFType.PREF_Type_MACHINE_INDEPENDENT)) {
                        try {
                            var col = app.preferences.getPrefAsString(prefKey, "Label Text ID 2 # " + i, PREFType.PREF_Type_MACHINE_INDEPENDENT);
                            colors.push(col);
                        } catch (e) { };
                    }
                }
            } else {
                for (var i = 1; i <= 16; i++) {
                    if (app.preferences.havePref(newPrefKey, "Label Text ID 2 # " + i)) {
                        try {
                            var col = app.preferences.getPrefAsString(prefKey, "Label Text ID 2 # " + i);
                            colors.push(col);
                        } catch (e) { };
                    }
                }
            }
        } else {
            //$.writeln("prefkey not found");   // 未找到偏好设置键
        }
        return colors;
    }

    function tcd_loadAndRegPref(prop, def) {
        // 载入并登记一个保存在偏好设置中的选项
        // 设置名称根据界面中该属性的名称自动确定

        // 获取该属性的名称
        var name = null;
        for (var child in prop.parent) {
            if (prop.parent[child] == prop) {
                name = child;
            }
        }

        if (name != null) {
            var value = def;
            if (app.settings.haveSetting(tcd_scriptName, name)) {
                try {
                    value = unescape(app.settings.getSetting(tcd_scriptName, name));
                } catch (exc) {
                    // $.writeln("Failed to load pref: " + name + exc.toString());   // 载入偏好设置失败
                }
            }

            // 根据控件类型应用该值
            if (prop instanceof Checkbox) {
                prop.value = !(/^true$/i).test(value); // 取反，因为 notify() 会再次反转
                prop.notify(); // 更新启用/禁用状态
            } else if (prop instanceof EditText) {
                prop.text = value;
            } else if (prop instanceof DropDownList) {
                // 汉化版：若读取到的是旧版英文选项值，则先转换为对应的中文选项值
                if (tcd_prefValueMap[value] != undefined) {
                    value = tcd_prefValueMap[value];
                }
                for (var i = 0; i < prop.items.length; i++) {
                    if (prop.items[i].text === value) {
                        prop.selection = i;
                    }
                }
            }
        }

        tcd_prefsToSave.push(prop);
    }

    function tcd_savePrefs() {
        // 保存 tcd_prefsToSave 中登记的所有偏好设置

        for (var i = 0; i < tcd_prefsToSave.length; i++) {
            var prop = tcd_prefsToSave[i];

            // 根据控件类型获取其值
            var value = "";
            if (prop instanceof Checkbox) {
                value = prop.value;
            } else if (prop instanceof EditText) {
                value = prop.text;
            } else if (prop instanceof DropDownList && prop.selection) {
                value = prop.selection.text;
            }

            // 获取该属性的名称
            var name = null;
            for (var child in prop.parent) {
                if (prop.parent[child] == prop) {
                    name = child;
                }
            }

            // 将值保存到偏好设置中
            if (name != null) {
                app.settings.saveSetting(tcd_scriptName, name, escape(value));
            }
        }
    }

    function tcd_buildUI(thisObj) {

        if (thisObj instanceof Panel) {
            var myPal = thisObj;
        } else {
            var myPal = new Window("palette", tcd_scriptName + " v" + tcd_version, undefined, { resizeable: true });
        }

        if (myPal != null) {
            var res =
                "group { \
                alignment: ['fill', 'fill'], \
                alignChildren: ['left','top'], \
                orientation: 'column', \
            newNamesGrp: Panel { \
                alignment: ['fill','top'], \
                alignChildren: ['left','top'], \
                text:'新项目命名', \
                preSufGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    preSufChk: Checkbox {text:''}, \
                    preSufDrp: DropDownList {alignment: ['left', 'center']}, \
                    preSufTxt: EditText {alignment: ['fill','center']}, \
                }, \
                replGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    replChk: Checkbox {text:''}, \
                    replSrchLbl: StaticText {text:'搜索', aligment:['left','left']}, \
                    replSrchTxt: EditText {alignment: ['left','left'], preferredSize:[100,20]}, \
                    replReplLbl: StaticText {text:'替换为', alignment:['left','left']}, \
                    replReplTxt: EditText {alignment:['fill','left'], preferredSize:[100,20]}, \
                }, \
                incGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    incChk: Checkbox {text:''}, \
                    incLbl: StaticText {text:'递增 '}, \
                    incDrp: DropDownList {}, \
                    incLbl2: StaticText {text:' 名称中的数字', alignment:['fill','left']}, \
                }, \
                colGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    colChk: Checkbox {text:''}, \
                    colLbl: StaticText {text:'标签颜色'}, \
                    colDrp: DropDownList {alignment: ['left', 'center']}, \
                }, \
            }, \
            optionsGrp: Panel { \
                alignment: ['fill','top'], \
                alignChildren: ['left','top'], \
                text:'选项', \
                grpFldGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    grpFldChk: Checkbox {text:''}, \
                    grpFldLbl: StaticText {text:'将项目归入文件夹', alignment:['left','left']}, \
                    grpFldTxt: EditText {alignment:['fill','left']}, \
                }, \
                incExcGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    incExcChk: Checkbox {text:''}, \
                    incExcLbl: StaticText {text:'排除项目', alignment:['left','left']}, \
                    incExcDrp: DropDownList {alignment:['left','center']}, \
                    incExcTxt: EditText {alignment:['fill','left'], preferredSize:[100,20]}, \
                }, \
                depGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    depChk: Checkbox {text:''}, \
                    depLbl: StaticText {text:'深度限制'}, \
                    depTxt: EditText {alignment:['left','left'], text:'1', preferredSize:[30,20]}, \
                }, \
                expGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    expChk: Checkbox {text:''}, \
                    expLbl: StaticText {text:'更新表达式', alignment:['fill','left']}, \
                }, \
                dupFtgGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    dupFtgChk: Checkbox {text:''}, \
                    dupFtgLbl: StaticText {text:'复制素材（较慢）', alignment:['fill','left']}, \
                } \
                dupSldGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    dupSldChk: Checkbox {text:''}, \
                    dupSldLbl: StaticText {text:'复制纯色层', alignment:['fill','left']}, \
                } \
                selDupGrp: Group { \
                    orientation: 'row', \
                    alignment: ['fill','top'], \
                    selDupChk: Checkbox {text:''}, \
                    selDupLbl: StaticText {text:'选中副本', alignment:['fill','left']}, \
                } \
            }, \
            toolsGrp: Panel { \
                alignment: ['fill','top'], \
                alignChildren: ['left','top'], \
                text:'工具', \
                collectGrp: Group { \
                    orientation: 'row', \
                    collectBtn: Button {text:'收集依赖项', alignment:['right','top']} \
                } \
            }, \
            btnGrp: Group { \
                orientation: 'row', \
                alignment: ['fill','top'], \
                helpBtn: Button {text:'?', alignment:['left','top'], preferredSize:[30,20]}, \
                copyLbl: StaticText {text:'份数', alignment:['right','center']}, \
                copyTxt: EditText {text:'1', alignment:['right','top'], preferredSize:[30,20]}, \
                dupSelBtn: Button {text:' 复制所选合成 ', alignment:['right','top']}, \
            } \
        }";

            myPal.grp = myPal.add(res);

            // -- 根据复选框状态启用/禁用相关控件

            // 前缀/后缀
            myPal.grp.newNamesGrp.preSufGrp.preSufDrp.enabled = myPal.grp.newNamesGrp.preSufGrp.preSufChk.enabled.value;
            myPal.grp.newNamesGrp.preSufGrp.preSufTxt.enabled = myPal.grp.newNamesGrp.preSufGrp.preSufChk.enabled.value;
            myPal.grp.newNamesGrp.preSufGrp.preSufChk.onClick = function () {
                myPal.grp.newNamesGrp.preSufGrp.preSufDrp.enabled = this.value;
                myPal.grp.newNamesGrp.preSufGrp.preSufTxt.enabled = this.value;
            }

            // 搜索/替换
            myPal.grp.newNamesGrp.replGrp.replSrchTxt.enabled = myPal.grp.newNamesGrp.replGrp.replChk.enabled.value;
            myPal.grp.newNamesGrp.replGrp.replReplTxt.enabled = myPal.grp.newNamesGrp.replGrp.replChk.enabled.value;
            myPal.grp.newNamesGrp.replGrp.replChk.onClick = function () {
                myPal.grp.newNamesGrp.replGrp.replSrchTxt.enabled = this.value;
                myPal.grp.newNamesGrp.replGrp.replReplTxt.enabled = this.value;
            }

            // 递增
            myPal.grp.newNamesGrp.incGrp.incDrp.enabled = myPal.grp.newNamesGrp.incGrp.incChk.enabled.value;
            myPal.grp.newNamesGrp.incGrp.incChk.onClick = function () {
                myPal.grp.newNamesGrp.incGrp.incDrp.enabled = this.value;
            }

            // 标签颜色
            myPal.grp.newNamesGrp.colGrp.colDrp.enabled = myPal.grp.newNamesGrp.colGrp.colChk.enabled.value;
            myPal.grp.newNamesGrp.colGrp.colChk.onClick = function () {
                myPal.grp.newNamesGrp.colGrp.colDrp.enabled = this.value;
            }

            // 排除
            myPal.grp.optionsGrp.incExcGrp.incExcDrp.enabled = myPal.grp.optionsGrp.incExcGrp.incExcChk.enabled.value;
            myPal.grp.optionsGrp.incExcGrp.incExcTxt.enabled = myPal.grp.optionsGrp.incExcGrp.incExcChk.enabled.value;
            myPal.grp.optionsGrp.incExcGrp.incExcChk.onClick = function () {
                myPal.grp.optionsGrp.incExcGrp.incExcDrp.enabled = this.value;
                myPal.grp.optionsGrp.incExcGrp.incExcTxt.enabled = this.value;
            }

            // 归入文件夹
            myPal.grp.optionsGrp.grpFldGrp.grpFldTxt.enabled = myPal.grp.optionsGrp.grpFldGrp.grpFldChk.enabled.value;
            myPal.grp.optionsGrp.grpFldGrp.grpFldChk.onClick = function () {
                myPal.grp.optionsGrp.grpFldGrp.grpFldTxt.enabled = this.value;
            }

            // 深度限制
            myPal.grp.optionsGrp.depGrp.depTxt.enabled = myPal.grp.optionsGrp.depGrp.depChk.enabled.value;
            myPal.grp.optionsGrp.depGrp.depChk.onClick = function () {
                myPal.grp.optionsGrp.depGrp.depTxt.enabled = this.value;
            }

            // -- 填充下拉列表

            // 前缀/后缀下拉列表
            var preSufOptions = ["前缀", "后缀"];
            for (var i = 0; i < preSufOptions.length; i++) {
                myPal.grp.newNamesGrp.preSufGrp.preSufDrp.add("item", preSufOptions[i]);
            }
            myPal.grp.newNamesGrp.preSufGrp.preSufDrp.selection = 1;

            // 递增位置下拉列表
            var incOptions = ["首位", "末位"];
            for (var i = 0; i < incOptions.length; i++) {
                myPal.grp.newNamesGrp.incGrp.incDrp.add("item", incOptions[i]);
            }
            myPal.grp.newNamesGrp.incGrp.incDrp.selection = 1;

            // 排除方式下拉列表
            var incExcOptionsB = ["前缀", "后缀", "正则匹配"];
            for (var i = 0; i < incExcOptionsB.length; i++) {
                myPal.grp.optionsGrp.incExcGrp.incExcDrp.add("item", incExcOptionsB[i]);
            }
            myPal.grp.optionsGrp.incExcGrp.incExcDrp.selection = 1;

            // 颜色下拉列表
            var colors = tcd_getColorNames();
            for (var i = 0; i < colors.length; i++) {
                myPal.grp.newNamesGrp.colGrp.colDrp.add("item", colors[i]);
            }
            myPal.grp.newNamesGrp.colGrp.colDrp.selection = 0;

            // -- 输入校验

            // 深度限制
            myPal.grp.optionsGrp.depGrp.depTxt.onChange = function () {
                // 确保输入的是正整数
                if (/^\d*$/.test(this.text) != true) {
                    alert("错误：深度限制无效。\n必须为正整数。");
                    this.text = "1";
                }
            }

            // 份数
            myPal.grp.btnGrp.copyTxt.onChange = function () {
                // 确保输入的是正整数
                if (/^\d*$/.test(this.text) != true) {
                    alert("错误：复制份数无效。\n必须为大于零的正整数。");
                    this.text = "1";
                }
            }

            // -- 载入并登记偏好设置
            var grp = myPal.grp

            // newNamesGrp（新项目命名）
            tcd_loadAndRegPref(grp.newNamesGrp.preSufGrp.preSufChk, false);
            tcd_loadAndRegPref(grp.newNamesGrp.preSufGrp.preSufTxt, "");
            tcd_loadAndRegPref(grp.newNamesGrp.replGrp.replChk, false);
            tcd_loadAndRegPref(grp.newNamesGrp.replGrp.replSrchTxt, "");
            tcd_loadAndRegPref(grp.newNamesGrp.replGrp.replReplTxt, "");
            tcd_loadAndRegPref(grp.newNamesGrp.incGrp.incChk, true);
            tcd_loadAndRegPref(grp.newNamesGrp.incGrp.incDrp, "末位");
            tcd_loadAndRegPref(grp.newNamesGrp.colGrp.colDrp, "Red");

            // optionsGrp（选项）
            tcd_loadAndRegPref(grp.optionsGrp.grpFldGrp.grpFldChk, false);
            tcd_loadAndRegPref(grp.optionsGrp.grpFldGrp.grpFldTxt, "");
            tcd_loadAndRegPref(grp.optionsGrp.incExcGrp.incExcChk, false);
            tcd_loadAndRegPref(grp.optionsGrp.incExcGrp.incExcDrp, "前缀");
            tcd_loadAndRegPref(grp.optionsGrp.incExcGrp.incExcTxt, "_");
            tcd_loadAndRegPref(grp.optionsGrp.depGrp.depChk, false);
            tcd_loadAndRegPref(grp.optionsGrp.depGrp.depTxt, "1");
            tcd_loadAndRegPref(grp.optionsGrp.expGrp.expChk, true);
            tcd_loadAndRegPref(grp.optionsGrp.dupFtgGrp.dupFtgChk, false);
            tcd_loadAndRegPref(grp.optionsGrp.dupSldGrp.dupSldChk, false);
            tcd_loadAndRegPref(grp.optionsGrp.selDupGrp.selDupChk, false);

            // btnGrp（按钮区）
            tcd_loadAndRegPref(grp.btnGrp.copyTxt, "1");

            // -- 按钮

            // 帮助
            myPal.grp.btnGrp.helpBtn.onClick = function () {
                if (typeof (helpWindow_unitTest) == "undefined") {
                    new helpWindow().run();
                }
            }

            // 复制所选合成
            myPal.grp.btnGrp.dupSelBtn.onClick = function () {

                tcd_expFixCount = 0; // 重置

                // -- 校验输入
                var errors = [];

                // 前缀/后缀
                if (myPal.grp.newNamesGrp.preSufGrp.preSufChk.value) {
                    if (myPal.grp.newNamesGrp.preSufGrp.preSufTxt.text === "") {
                        errors.push("未填写" + myPal.grp.newNamesGrp.preSufGrp.preSufDrp.selection.text + "内容");
                    }
                }

                // 搜索/替换
                if (myPal.grp.newNamesGrp.replGrp.replChk.value) {
                    if (myPal.grp.newNamesGrp.replGrp.replSrchTxt.text === "" ||
                        myPal.grp.newNamesGrp.replGrp.replReplTxt.text == "") {
                        errors.push("搜索替换的搜索内容或替换内容未填写");
                    }
                }

                // 排除
                if (myPal.grp.optionsGrp.incExcGrp.incExcChk.value) {
                    if (myPal.grp.optionsGrp.incExcGrp.incExcTxt.text == "") {
                        errors.push("未填写" + myPal.grp.optionsGrp.incExcGrp.incExcLbl.text + "的" + myPal.grp.optionsGrp.incExcGrp.incExcDrp.selection.text + "内容");
                    }
                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.incExcGrp.incExcDrp.selection.text == "正则匹配") {
                        // 确保正则表达式有效
                        try {
                            var re = new RegExp(myPal.grp.optionsGrp.incExcGrp.incExcTxt.text, "g");
                        } catch (e) {
                            errors.push("排除所用的正则表达式无效: " + myPal.grp.optionsGrp.incExcGrp.incExcTxt.text);
                        }
                    }
                }

                // 将项目归入文件夹
                if (myPal.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
                    if (myPal.grp.optionsGrp.grpFldGrp.grpFldTxt.text == "") {
                        errors.push("未填写" + myPal.grp.optionsGrp.grpFldGrp.grpFldLbl.text + "的名称");
                    }
                }

                // -- 确保在项目面板中选中了项目
                var selItems = app.project.selection.slice(0); // 为安全起见复制一份
                if (selItems.length <= 0) {
                    errors.push("项目面板中没有选中任何项目。");
                }

                // -- 确保选中的内容只包含合成
                for (var i = 0; i < selItems.length; i++) {
                    if (!(selItems[i] instanceof CompItem)) {
                        errors.push("所选内容中包含合成以外的项目，请只选择你要复制的顶层合成");
                        break;
                    }
                }

                // -- 保存设置
                // 这些设置已在载入时登记，将被保存
                tcd_savePrefs();

                // 决定在 replaceSource 时是否修复表达式
                tcd_fixExp = TRUECOMPDUP_PALETTE.grp.optionsGrp.expGrp.expChk.value;

                // 确定最大深度
                if (TRUECOMPDUP_PALETTE.grp.optionsGrp.depGrp.depChk.value) {
                    tcd_maxDepth = TRUECOMPDUP_PALETTE.grp.optionsGrp.depGrp.depTxt.text;
                } else {
                    tcd_maxDepth = -1;
                }

                // 确定复制份数
                var copies = parseInt(myPal.grp.btnGrp.copyTxt.text);

                // -- 如果没有错误，则开始复制
                var expErrors = [];
                if (errors.length > 0) {
                    alert("错误\n" + errors.join("\n"));
                } else {
                    app.beginUndoGroup("True Comp Duplicator");
                    app.beginSuppressDialogs();

                    var max = app.project.numItems * copies;
                    if (tcd_fixExp) { max = max * 2; }
                    tcd_progDlg = new progressDlg().create("正在复制所选合成...", max);

                    var newComps = [];
                    var newFolders = [];
                    var newFootage = [];

                    try {
                        for (var c = 0; c < copies; c++) {
                            tcd_progDlg.setTitle("正在复制所选合成...");

                            // 每次复制前重置列表
                            previousComps = []; previousFolders = []; previousFootage = [];

                            // 保存当前份数，供其他函数使用
                            tcd_copyNum = c;

                            // 如果指定了，就创建归类文件夹
                            if (TRUECOMPDUP_PALETTE.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
                                tcd_createGroupFolder(selItems[0]);
                            }

                            // 复制项目
                            var result = {};
                            for (var s = 0; s < selItems.length; s++) {
                                result = tcd_duplicate(selItems[s]);
                            }

                            // 汇总新合成的列表
                            for (var i = 0; i < result.comps.length; i++) {
                                newComps.push(result.comps[i].dest);
                            }

                            // 汇总新文件夹的列表
                            for (var i = 0; i < result.folders.length; i++) {
                                newFolders.push(result.folders[i].dest);
                            }

                            // 汇总新素材的列表
                            for (var i = 0; i < result.footage.length; i++) {
                                newFootage.push(result.footage[i].dest);
                            }

                            // 如有需要，修复表达式
                            if (tcd_fixExp) {
                                tcd_progDlg.setTitle("正在更新表达式...");
                                var expComps = [];
                                for (var i = 0; i < result.comps.length; i++) {
                                    expComps.push(result.comps[i].dest);
                                }
                                var errors = tcd_updateExpressions(expComps);
                                expErrors.push.apply(expErrors, errors);
                            }

                            // 为合成设置标签颜色
                            if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colChk.value) {
                                // 新合成
                                for (var i = 0; i < newComps.length; i++) {
                                    var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                    newComps[i].label = index;
                                }

                                // 新文件夹
                                for (var i = 0; i < newFolders.length; i++) {
                                    var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                    newFolders[i].label = index;
                                }

                                // 新素材
                                for (var i = 0; i < newFootage.length; i++) {
                                    var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                    newFootage[i].label = index;
                                }
                            }
                        }
                    } catch (err) {
                        alert(err);
                    }

                    var statusTxt = "已复制 " + (newComps.length + newFolders.length + newFootage.length) + " 个项目";
                    if (tcd_fixExp) {
                        statusTxt = statusTxt + "，已更新 " + tcd_expFixCount + " 个表达式";
                    }

                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.selDupGrp.selDupChk.value) {
                        var newSel = [];
                        for (var i = 0; i < result.comps.length; i++) {
                            for (var s = 0; s < selItems.length; s++) {
                                if (selItems[s] == result.comps[i].source) {
                                    selItems[s].selected = false;
                                    result.comps[i].dest.selected = true;
                                }
                            }
                        }
                    }

                    tcd_progDlg.complete("处理完成！", statusTxt);
                    app.endSuppressDialogs(false);
                    app.endUndoGroup();
                }
                if (expErrors.length > 0) {
                    new expErrWindow().run(expErrors);
                }
            }




            // 收集依赖项
            myPal.grp.toolsGrp.collectGrp.collectBtn.onClick = function () {

                tcd_expFixCount = 0; // 重置

                // -- 校验输入
                var errors = [];

                // 排除
                if (myPal.grp.optionsGrp.incExcGrp.incExcChk.value) {
                    if (myPal.grp.optionsGrp.incExcGrp.incExcTxt.text == "") {
                        errors.push("未填写" + myPal.grp.optionsGrp.incExcGrp.incExcLbl.text + "的" + myPal.grp.optionsGrp.incExcGrp.incExcDrp.selection.text + "内容");
                    }
                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.incExcGrp.incExcDrp.selection.text == "正则匹配") {
                        // 确保正则表达式有效
                        try {
                            var re = new RegExp(myPal.grp.optionsGrp.incExcGrp.incExcTxt.text, "g");
                        } catch (e) {
                            errors.push("排除所用的正则表达式无效: " + myPal.grp.optionsGrp.incExcGrp.incExcTxt.text);
                        }
                    }
                }

                // 将项目归入文件夹
                if (myPal.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
                    if (myPal.grp.optionsGrp.grpFldGrp.grpFldTxt.text == "") {
                        errors.push("未填写" + myPal.grp.optionsGrp.grpFldGrp.grpFldLbl.text + "的名称");
                    }
                } else {
                    errors.push("要收集依赖项，必须先勾选“将项目归入文件夹”")
                }

                // -- 确保在项目面板中选中了项目
                var selItems = app.project.selection.slice(0); // 为安全起见复制一份
                if (selItems.length <= 0) {
                    errors.push("项目面板中没有选中任何项目。");
                }

                // -- 确保选中的内容只包含合成
                for (var i = 0; i < selItems.length; i++) {
                    if (!(selItems[i] instanceof CompItem)) {
                        errors.push("所选内容中包含合成以外的项目，请只选择你要收集依赖项的顶层合成。");
                        break;
                    }
                }

                // -- 保存设置
                // 这些设置已在载入时登记，将被保存
                tcd_savePrefs();

                // 确定最大深度
                if (TRUECOMPDUP_PALETTE.grp.optionsGrp.depGrp.depChk.value) {
                    tcd_maxDepth = TRUECOMPDUP_PALETTE.grp.optionsGrp.depGrp.depTxt.text;
                } else {
                    tcd_maxDepth = -1;
                }

                // -- 如果没有错误，则开始收集
                var expErrors = [];
                if (errors.length > 0) {
                    alert("错误\n" + errors.join("\n"));
                } else {
                    app.beginUndoGroup("Collect Dependencies");
                    app.beginSuppressDialogs();

                    tcd_progDlg = new progressDlg().create("正在收集依赖项...");

                    var newComps = [];
                    var newFolders = [];
                    var newFootage = [];

                    try {
                        tcd_progDlg.setTitle("正在收集依赖项...");

                        // 每次收集前重置列表
                        previousComps = []; previousFolders = []; previousFootage = [];

                        // 创建归类文件夹
                        tcd_createGroupFolder(selItems[0]);

                        // 收集
                        var results = [];
                        for (var s = 0; s < selItems.length; s++) {
                            results.push(tcd_collect(selItems[s]))
                        }

                        var newComps = []
                        var newFolders = []
                        var newFootage = []
                        for (var r = 0; r < results.length; r++) {
                            var result = results[r]
                            newComps.push.apply(newComps, result.newComps)
                            newFolders.push.apply(newFolders, result.newFolders)
                            newFootage.push.apply(newFootage, result.newFootage)
                        }

                        // 为合成设置标签颜色
                        if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colChk.value) {
                            // 新合成
                            for (var i = 0; i < newComps.length; i++) {
                                var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                newComps[i].label = index;
                            }

                            // 新文件夹
                            for (var i = 0; i < newFolders.length; i++) {
                                var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                newFolders[i].label = index;
                            }

                            // 新素材
                            for (var i = 0; i < newFootage.length; i++) {
                                var index = TRUECOMPDUP_PALETTE.grp.newNamesGrp.colGrp.colDrp.selection.index + 1;
                                newFootage[i].label = index;
                            }
                        }
                    } catch (err) {
                        alert(err);
                    }

                    var statusTxt = "已收集 " + (newComps.length + newFolders.length + newFootage.length) + " 个项目";

                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.selDupGrp.selDupChk.value) {
                        var newSel = [];
                        // 取消选中原有项目
                        for (var s = 0; s < selItems.length; s++) {
                            selItems[s].selected = false;
                        }

                        // 选中这些合成
                        for (var i = 0; i < prevComps.length; i++) {
                            prevComps[i].selected = true;
                        }
                    }

                    tcd_progDlg.complete("处理完成！", statusTxt);
                    app.endSuppressDialogs(false);
                    app.endUndoGroup();
                }
                if (expErrors.length > 0) {
                    new expErrWindow().run(expErrors);
                }
            }

            // -- 收尾处理
            myPal.layout.layout(true);
            myPal.layout.resize();
            myPal.onResizing = myPal.onResize = function () { this.layout.resize(); }
        }
        return myPal;
    }

    // -- 进度对话框
    function progressDlg() {
        this.windowRef = null;
    }

    progressDlg.prototype.create = function (title, max) {
        var win = new Window("palette", tcd_scriptName + " 进度", undefined, { resizeable: true, closeButton: false });  // bounds = [left, top, right, bottom]
        this.windowRef = win;

        var res =
            "group { \
        alignment: ['fill', 'fill'], \
        alignChildren: ['left','top'], \
        orientation: 'column', \
        titleTxt: StaticText {text:'"+ title + "', alignment:['fill','left']}, \
        statusTxt: StaticText {text:'', alignment:['fill','left']}, \
        progGrp: Group { \
            orientation: 'row', \
            alignment: ['fill','top'], \
            progBar: Progressbar {alignment:['fill','center'], preferredSize:[200,-1], maxvalue:'"+ max + "'}, \
            progBtn: Button {text:'取消', alignment:['right','center'], properties:{name:'cancel'}}, \
        }, \
    }";

        win.grp = win.add(res);
        win.cancelElement = win.grp.progGrp.progBtn;
        win.defaultElement = win.grp.progGrp.progBtn;

        // 取消按钮
        this.cancel = false;
        win.grp.progGrp.progBtn.onClick = function () {
            this.cancel = true;
            win.close();
        }

        // -- 收尾处理
        win.layout.layout(true);
        win.layout.resize();
        win.onResizing = win.onResize = function () { this.layout.resize(); }


        // 显示窗口
        win.center();
        win.show();
        return this;
    }

    progressDlg.prototype.setTitle = function (titleTxt) {
        this.windowRef.grp.titleTxt.text = titleTxt;
    }

    progressDlg.prototype.update = function (increment, statusTxt) {
        this.windowRef.grp.progGrp.progBar.value = this.windowRef.grp.progGrp.progBar.value + increment;
        this.windowRef.grp.statusTxt.text = statusTxt;
    }

    progressDlg.prototype.close = function () {
        this.windowRef.close();
    }

    progressDlg.prototype.complete = function (titleTxt, statusTxt) {
        this.windowRef.grp.titleTxt.text = titleTxt;
        this.windowRef.grp.statusTxt.text = statusTxt;
        this.windowRef.grp.progGrp.progBar.value = this.windowRef.grp.progGrp.progBar.maxvalue;
        this.windowRef.grp.progGrp.progBtn.text = "确定";
        this.windowRef.grp.progGrp.progBtn.active = true;
    }

    // -- 帮助窗口
    function helpWindow() {
        this.windowRef = null;
    }

    helpWindow.prototype.run = function () {
        var win = new Window("palette", tcd_scriptName, [100, 0, 580, 600]);  // bounds = [left, top, right, bottom]
        this.windowRef = win;
        win.btnPanel = win.add("group", [10, 10, 600, 600]);
        win.btnPanel.text = win.btnPanel.add("statictext", [10, 10, 400, 25], tcd_strHelpHeader);
        win.btnPanel.warnBtn = win.btnPanel.add("edittext", [10, 40, 450, 540], tcd_strHelpText, { multiline: true });
        win.btnPanel.aesBtn = win.btnPanel.add("button", [310, 550, 450, 580], "访问 aescripts.com");

        win.btnPanel.aesBtn.onClick = function () {
            openURL("https://aescripts.com");
        };

        // 显示窗口
        win.center();
        win.show();
        return true;
    }

    // -- 表达式错误窗口
    function expErrWindow() {
        this.windowRef = null;
    }

    expErrWindow.prototype.run = function (expErrors) {
        var win = new Window("palette", tcd_scriptName + " - 表达式错误", [100, 0, 580, 600]);  // bounds = [left, top, right, bottom]
        this.windowRef = win;
        win.btnPanel = win.add("group", [10, 10, 600, 600]);
        win.btnPanel.text = win.btnPanel.add("statictext", [10, 10, 400, 25], "复制已完成，但出现 " + expErrors.length + " 个表达式错误...");
        win.btnPanel.warnBtn = win.btnPanel.add("edittext", [10, 40, 450, 540], expErrors.join("\n\n"), { multiline: true });
        win.btnPanel.aesBtn = win.btnPanel.add("button", [310, 550, 450, 580], "确定");

        win.btnPanel.aesBtn.onClick = function () {
            win.close();
        };

        // 显示窗口
        win.center();
        win.show();
        return true;
    }


    function openURL(url)  // 该函数用于在浏览器中打开网址 - Copyright (c) 2006-2007 redefinery (Jeffrey R. Almasol). All rights reserved.
    {
        if ($.os.indexOf("Windows") != -1) {
            system.callSystem("cmd /c \"" + Folder.commonFiles.parent.fsName + "\\Internet Explorer\\iexplore.exe" + "\" " + url);
        } else {
            var cmd = "open \"" + url + "\"";  // 改用 open，速度稍快
            // $.writeln("cmd: " + cmd);
            system.callSystem(cmd);
        }
    }

    function tcd_saveProjItmSel() {
        // 保存项目面板中当前选中的项目
        var result = app.project.selection.slice(0); // 复制一份
        return result;
    }

    function tcd_loadProjItmSel(sel) {
        // 载入之前保存的项目面板选中状态
        for (var i = 0; i < sel.length; i++) { sel[i].selected = true; }
    }

    function tcd_clearProjItmSel() {
        // 取消选中所有项目
        for (var i = 1; i <= app.project.numItems; i++) { app.project.item(i).selected = false; }
    }

    function tcd_duplicateProjItem(item) {
        // 复制指定的项目
        // JavaScript 框架没有直接复制素材项的方法，
        // 所以我们使用菜单命令来完成。

        var chk = tcd_checkPreviousFootage(item);

        var result = [];
        if (chk == null) {

            // 必须确保项目面板可见，否则此操作无法生效
            app.project.showWindow(true);

            // 保存当前选择
            var sel = tcd_saveProjItmSel();

            // 取消选中所有项目
            tcd_clearProjItmSel();

            // 记录项目 ID 列表
            var beforeIDs = [];
            for (var d = 1; d <= app.project.numItems; d++) {
                beforeIDs.push(app.project.item(d).id);
            }

            // 选中指定的项目
            item.selected = true;

            // 使用菜单命令复制它
            // 查找命令 ID 的方法：
            //      app.findMenuCommandId("Duplicate"); // 结果: 2080;
            // 但该值会随语言变化，因此我们直接使用这个结果
            app.executeCommand(2080);

            // 对比复制前后的 ID 列表
            for (var d = 1; d <= app.project.numItems; d++) {
                var itm = app.project.item(d);

                var found = false;
                for (var i = 0; i < beforeIDs.length; i++) {
                    if (itm.id == beforeIDs[i]) { found = true; }
                }

                if (found == false) { result.push(itm); }
            }
            // 恢复原来的选择
            tcd_clearProjItmSel(); tcd_loadProjItmSel(sel);

            if (result.length > 0 && result[0] != null) {
                // 修改项目名称
                for (var r = 0; r < result.length; r++) {
                    result[r].name = tcd_changeName(item.name);
                }

                // 检查是否需要复制文件夹结构
                if (tcd_progDlg.cancel == false && TRUECOMPDUP_PALETTE.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
                    // 复制文件夹结构
                    result[0].parentFolder = tcd_duplicateFolderStructure(result[0].parentFolder);
                }

                // 将素材记录到 previousFootage 中
                var ftg = {};
                ftg.source = item;
                ftg.dest = result[0];
                previousFootage.push(ftg);
            }

        } else {
            result.push(chk);
        }

        // 返回新项目
        if (result.length > 1) {
            return result;
        } else if (result.length == 1) {
            return result[0];
        } else { return null; };
    }

    function tcd_collect_deps_for_comp(comp) {
        var prevComps = []
        var prevFootage = []
        var prevFolders = []

        function _get_prevComp(comp) {
            for (var i = 0; i < prevComps.length; i++) {
                if (prevComps[i].id == comp.id) {
                    return prevComps[i]
                }
            }
        }

        function _collect(comp, depth) {
            for (var i = 1; i <= comp.numLayers; i++) {
                var layer = comp.layer(i);

                if (tcd_progDlg.cancel) { break; }
                tcd_progDlg.update(1, comp.name);

                if (layer instanceof AVLayer && tcd_incExcFilter(layer.source.name)) {
                    if (layer.source && layer.source instanceof CompItem) {
                        // 该图层是一个合成

                        // 确保仍然符合深度限制
                        if (tcd_maxDepth == -1 || depth < tcd_maxDepth) {
                            // 检查该合成是否已经被复制过
                            check = _get_prevComp(layer.source);

                            if (check == null) {
                                // 之前未遇到过的合成
                                _collect(layer.source, depth + 1);

                                // 更新：将 previousComps 以对象形式存储
                                // 这样后续处理会更快。
                                prevComps.push(layer.source.id);
                            }
                        }
                    } else if (layer.source.mainSource instanceof FileSource) {
                        // // 该图层是 AVLayer 且包含 FileSource，因此我们会复制它
                        // // 复制纯色层似乎没有什么好处，所以这里不处理
                        // if (TRUECOMPDUP_PALETTE.grp.optionsGrp.dupFtgGrp.dupFtgChk.value) {

                        //     var newItem = tcd_duplicateProjItem(layer.source);
                        //     if (newItem != null) {
                        //         tcd_replaceSource(layer, newItem, tcd_fixExp);
                        //     }
                        // }
                    } else if (layer.source.mainSource instanceof SolidSource) {
                        //  if (TRUECOMPDUP_PALETTE.grp.optionsGrp.dupSldGrp.dupSldChk.value) {

                        //      var newItem = tcd_duplicateProjItem(layer.source);
                        //      if (newItem != null) {
                        //          tcd_replaceSource(layer, newItem, tcd_fixExp);
                        //      }
                        // }
                    }
                }
            }

            // 检查是否需要复制文件夹结构
            if (tcd_progDlg.cancel == false && TRUECOMPDUP_PALETTE.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
                // 复制文件夹结构
                comp.parentFolder = tcd_duplicateFolderStructure(comp.parentFolder);
            }

            return comp
        }

        _collect(comp, 0)
        result = {
            prevComps: prevComps,
            prevFootage: prevFootage,
            prevFolders: prevFolders,
        }

        return result
    }







    function tcd_duplicateCompStructure(comp, tcd_depth) {
        // 复制指定的合成结构

        // -- 复制传入的合成并设置其名称
        var newCompName = tcd_changeName(comp.name);
        var compResult = {};
        compResult.source = comp;
        var comp = comp.duplicate();
        comp.name = newCompName;
        compResult.dest = comp;
        previousComps.push(compResult);

        // -- 遍历该合成，检查其中需要复制的子合成和素材项
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);

            if (tcd_progDlg.cancel) { break; }
            tcd_progDlg.update(1, newCompName);

            if (layer instanceof AVLayer && tcd_incExcFilter(layer.source.name)) {
                if (layer.source && layer.source instanceof CompItem) {
                    // 该图层是一个合成

                    // 确保仍然符合深度限制
                    if (tcd_maxDepth == -1 || tcd_depth < tcd_maxDepth) {
                        // 检查该合成是否已经被复制过
                        check = tcd_checkPreviousComps(layer.source);

                        if (check != null) {
                            // 如果已复制，则将源替换为已复制出来的合成
                            tcd_replaceSource(layer, check, tcd_fixExp);
                        } else {
                            // 如果尚未复制，则复制它

                            // 更新：将 previousComps 以对象形式存储
                            // 这样后续处理会更快。
                            var compResult = {};
                            compResult.source = layer.source;

                            // 替换图层的源，并递归检查该子合成中的更深层子合成
                            var newComp = tcd_duplicateCompStructure(layer.source, tcd_depth + 1);
                            tcd_replaceSource(layer, newComp, tcd_fixExp);

                            compResult.dest = layer.source;
                            previousComps.push(compResult);
                        }
                    }
                } else if (layer.source.mainSource instanceof FileSource) {
                    // 该图层是 AVLayer 且包含 FileSource，因此我们会复制它
                    // 复制纯色层似乎没有什么好处，所以这里不处理
                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.dupFtgGrp.dupFtgChk.value) {

                        var newItem = tcd_duplicateProjItem(layer.source);
                        if (newItem != null) {
                            tcd_replaceSource(layer, newItem, tcd_fixExp);
                        }
                    }
                } else if (layer.source.mainSource instanceof SolidSource) {
                    if (TRUECOMPDUP_PALETTE.grp.optionsGrp.dupSldGrp.dupSldChk.value) {

                        var newItem = tcd_duplicateProjItem(layer.source);
                        if (newItem != null) {
                            tcd_replaceSource(layer, newItem, tcd_fixExp);
                        }
                    }
                }
            }
        }

        // 检查是否需要复制文件夹结构
        if (tcd_progDlg.cancel == false && TRUECOMPDUP_PALETTE.grp.optionsGrp.grpFldGrp.grpFldChk.value) {
            // 复制文件夹结构
            comp.parentFolder = tcd_duplicateFolderStructure(comp.parentFolder);
        }

        // 用于递归，返回复制出的合成
        return comp;
    }

    function tcd_replaceSource(layer, newItem, fixExp) {
        // 替换源，作为将来在此处需要改进时的占位
        layer.replaceSource(newItem, fixExp);
    }

    function tcd_incExcFilter(name) {
        // 判断是否跳过复制指定的项目
        // 返回 true 表示复制，false 表示跳过

        // 确保已勾选排除功能
        if (TRUECOMPDUP_PALETTE.grp.optionsGrp.incExcGrp.incExcChk.value) {
            // 判断我们是在匹配前缀、后缀还是正则表达式
            // 若命中则返回相应结果
            var preSufTypeB = TRUECOMPDUP_PALETTE.grp.optionsGrp.incExcGrp.incExcDrp.selection.text;
            var preSufTxt = TRUECOMPDUP_PALETTE.grp.optionsGrp.incExcGrp.incExcTxt.text;
            if (preSufTypeB == "前缀") {
                if (name.startsWith(preSufTxt)) {
                    return false;
                }
            } else if (preSufTypeB == "后缀") {
                if (name.endsWith(preSufTxt)) {
                    return false;
                }
            } else if (preSufTypeB == "正则匹配") {
                var re = new RegExp(preSufTxt, "g");
                // $.writeln("Regex match: "+ re.test(name) );
                if (re.test(name)) {
                    return false;
                }
            }
        }

        return true;
    }

    function tcd_duplicateFolderStructure(folder) {
        // 复制指定的文件夹结构

        // 检查父文件夹是否为根目录
        var check = tcd_checkPreviousFolders(folder);

        // 如果该文件夹尚未被复制过...
        if (folder == tcd_origParentFolder) {
            return tcd_parentFolder;
        } else if (check == null) {
            var sourceID = folder.id;
            var newFolder = app.project.items.addFolder(tcd_changeName(folder.name));
            var destID = newFolder.id;

            var fldr = {};
            fldr.source = folder;
            fldr.dest = newFolder;
            previousFolders.push(fldr);

            if (folder.parentFolder != null) {
                newFolder.parentFolder = tcd_duplicateFolderStructure(folder.parentFolder);
            }

            return newFolder;
        } else {
            return check;
        }
    }

    function tcd_checkPreviousComps(comp) {
        // 在之前的合成列表中查找指定项目的 ID，
        // 以确保它不会被复制两次
        for (var i = 0; i < previousComps.length; i++) {
            if (previousComps[i].source.id == comp.id) { return previousComps[i].dest; }
        }
        return null;
    }

    function tcd_checkPreviousFolders(folder) {
        // 在之前的文件夹列表中查找指定项目的 ID，
        // 以确保它不会被复制两次
        for (var i = 0; i < previousFolders.length; i++) {
            if (previousFolders[i].source.id == folder.id) { return previousFolders[i].dest; }
        }
        return null;
    }

    function tcd_checkPreviousFootage(footage) {
        // 在之前的素材列表中查找指定项目的 ID，
        // 以确保它不会被复制两次
        for (var i = 0; i < previousFootage.length; i++) {
            if (previousFootage[i].source.id == footage.id) { return previousFootage[i].dest; }
        }
        return null;
    }

    function tcd_getItemWithID(id) {
        // 返回指定 ID 的项目
        for (x = 1; x <= app.project.numItems; x++) {
            if (app.project.item(x).id == id) { return app.project.item(x); }
        }
        return null;
    }

    function tcd_changeName(name) {
        // 根据“新项目命名”中的设置调整名称
        // $.writeln("tcd_changeName: " + name);
        var origName = name;

        // 前缀/后缀
        if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.preSufGrp.preSufChk.value) {
            // 判断使用前缀还是后缀
            var typ = TRUECOMPDUP_PALETTE.grp.newNamesGrp.preSufGrp.preSufDrp.selection.text;
            var txt = TRUECOMPDUP_PALETTE.grp.newNamesGrp.preSufGrp.preSufTxt.text;

            if (typ == "前缀") {
                name = txt + name;
                if (parseFloat(app.version) < 9) name = name.substring(0, 29); // CS3 有 31 个字符的限制
            } else if (typ == "后缀") {
                // CS3 有 31 个字符的限制，我们先裁剪以便后缀能够被添加
                if (parseFloat(app.version) < 9) name = name.substring(0, 29 - txt.length); // CS3 有 31 个字符的限制
                name = name + txt;
            }
        }

        // 搜索/替换
        if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.replGrp.replChk.value) {
            // $.writeln("name: " + name);
            var srchTxt = TRUECOMPDUP_PALETTE.grp.newNamesGrp.replGrp.replSrchTxt.text;
            var replTxt = TRUECOMPDUP_PALETTE.grp.newNamesGrp.replGrp.replReplTxt.text;
            // $.writeln("srchTxt: " + srchTxt);
            // $.writeln("replTxt: " + replTxt);

            var srchClean = srchTxt.replace(/[-[\]{}()*+?.\\^$|,#\:\s]/g, "\\$&");  // 转义正则表达式的特殊字符
            // $.writeln("srchClean: " + srchClean);
            var srchTermRegex = new RegExp(srchClean, "gi");
            // $.writeln(srchTermRegex);
            //$.writeln("srchTermRegex: " + srchTermRegex);
            name = name.replace(srchTermRegex, replTxt);
            // $.writeln("result name: " + name);
            if (parseFloat(app.version) < 9) name = name.substring(0, 29);  // CS3 有 31 个字符的限制
        }


        // 递增末位数字
        //$.writeln(TRUECOMPDUP_PALETTE.grp.newNamesGrp.incGrp.incChk.value);
        if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.incGrp.incChk.value) {

            if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.incGrp.incDrp.selection.text == "首位") {
                // $.writeln("Before first increment: " + name);
                name = name.replace(/(\d+)/,
                    function (match, c1) {
                        var num = ++c1 + tcd_copyNum;
                        return tcd_pad(num, match.length);
                    }
                );
                // $.writeln("After first increment: " + name);

            } else if (TRUECOMPDUP_PALETTE.grp.newNamesGrp.incGrp.incDrp.selection.text == "末位") {
                //$.writeln("Before increment: " + name);
                name = name.replace(/(\d+)(?=\D*$)/g,
                    function (match, c1) {
                        var num = ++c1 + tcd_copyNum;
                        return tcd_pad(num, match.length);
                    }
                );
                //$.writeln("After increment: " + name);
            }
        };

        // $.writeln("tcd_changeName Result: " + name);
        return name;
    }

    function tcd_updateExpressions(newComps) {
        // 遍历每一个复制出的合成，并将每个图层交给 tcd_processExpressions() 处理

        var expErrors = [];
        for (var i = 0; i < newComps.length; i++) {
            if (tcd_progDlg.cancel) break;

            if (newComps[i] != null) {
                var myComp = newComps[i];

                for (var j = 1; j <= myComp.numLayers; j++) {
                    if (tcd_progDlg.cancel) break;
                    tcd_progDlg.update(1, "合成: " + myComp.name + " - 图层: " + myComp.layer(j).name)
                    var errors = tcd_processExpressions(myComp.layer(j), myComp, tcd_progDlg);
                    if (errors.length > 0) {
                        for (var e = 0; e < errors.length; e++) {
                            expErrors.push(errors[e]);
                        }
                    }
                }
            }
        }
        return expErrors;
    }

    var exp_compCheckRegExp = new RegExp("comp\(\"*.\"\)", "g");
    var exp_compLyrRegEx = /comp\(\"(.+?)\"\)\.layer\(\"(.+?)\"\)/g;
    var exp_thisCompLyrRegEx = /thisComp.layer\(\"(.+?)\"\)/g;

    function tcd_processExpressions(myLayer, myComp) {
        // 处理每个图层的表达式，同时支持属性组（传入 myLayer）以便递归

        var errors = [];
        for (var j = 1; j <= myLayer.numProperties; j++) { // 遍历父级属性

            var prop = myLayer.property(j);
            if (prop.isModified == false) {
                // 没有修改，可以跳过
                continue;
            }

            if (prop.numProperties != undefined && prop.numProperties > 0) {
                // 含子级的属性组，进行递归
                var err = tcd_processExpressions(prop, myComp);
                errors.push.apply(errors, err);
            }

            if (prop.canSetExpression && prop.expression != "") {
                // $.writeln ("Expression Found:\n" + myComp.name + ": "+ myLayer.name + ": "+ myLayer.property(j).name);


                var origExpression = prop.expression;
                // $.writeln("Original Expression:\n" + origExpression);

                if (prop.expressionEnabled && prop.expressionError == "") {
                    var changed = false;
                    var expression = origExpression;

                    // --------------------------------------------------------------------------------------
                    // 第一步，修复所有 comp("**") 引用
                    // --------------------------------------------------------------------------------------
                    if (exp_compCheckRegExp.test(expression)) {
                        for (var k = 0; k < previousComps.length; k++) {
                            var oldCompName = previousComps[k].source.name;
                            if (expression.indexOf("comp(\"" + oldCompName + "\")") != -1) {
                                var newCompName = previousComps[k].dest.name;
                                expression = expression.split("comp(\"" + oldCompName + "\")").join("comp(\"" + newCompName + "\")");
                            }
                        }
                    }

                    // --------------------------------------------------------------------------------------
                    // 第二步，修复所有 thisComp.layer("**") 或 comp("**").layer("**") 引用
                    // 我们逐行处理，以便正则表达式返回正确的结果
                    // --------------------------------------------------------------------------------------

                    var expLines = expression.split(/\r|\n/g);  // 确保按换行符拆分

                    var result = null;
                    for (var l = 0; l < expLines.length; l++) {
                        // 检查 thisComp.layer("**") 引用
                        result = exp_thisCompLyrRegEx.exec(expLines[l]);
                        if (result != null) {
                            var sourceLayerName = result[1];
                            var sourceComp = null;
                            for (var c = 0; c < previousComps.length; c++) {
                                if (previousComps[c].dest == myComp) {
                                    sourceComp = previousComps[c].source;
                                }
                            }
                            if (sourceComp != null) {
                                expLines[l] = fixLyrExpr(expLines[l], sourceLayerName, sourceComp, myComp);
                            }
                        }

                        // 检查 comp("**").layer("**") 引用
                        result = null;

                        // 这段略显复杂的循环用于遍历匹配对象
                        // https://stackoverflow.com/questions/7280586/javascript-regex-access-multiple-occurrences
                        // lastIndex 保存在正则表达式对象上
                        while (result = exp_compLyrRegEx.exec(expLines[l])) {
                            var sourceComp = null;
                            var destComp = null;
                            for (var c = 0; c < previousComps.length; c++) {
                                if (previousComps[c].dest.name == result[1]) {
                                    destComp = previousComps[c].dest;
                                    sourceComp = previousComps[c].source;
                                }
                            }
                            var sourceLayerName = result[2];
                            if (sourceComp != null && destComp != null) {
                                expLines[l] = fixLyrExpr(expLines[l], sourceLayerName, sourceComp, destComp);
                            }
                        }
                    }

                    expression = expLines.join("\r");

                    if (expression === origExpression) {
                        continue
                        // $.writeln("No expression update needed.");
                    }

                    try {
                        myLayer.property(j).expression = expression;
                    } catch (err) {
                        errors.push(err.toString().replace("\r\r", "\n"));
                    }
                    tcd_expFixCount++;
                }
            }
        }
        return errors;
    }

    function fixLyrExpr(expression, layerName, sourceComp, destComp) {
        // 根据源合成和目标合成更新图层表达式
        /*
        获取源合成中指定名称的图层序号
        获取新合成中指定序号的图层名称
        将表达式中的图层名称替换为新名称
          */

        // $.writeln("fixLyrExpr Source: " + expression);

        // 获取源合成中名为 layerName 的图层序号
        var lyrNum = null;
        for (var l = 1; l <= sourceComp.numLayers; l++) {
            if (sourceComp.layer(l).name === layerName) {
                lyrNum = sourceComp.layer(l).index;
            }
        }

        var newLyrName = null;
        if (lyrNum != null) {
            // 获取目标合成中相同序号图层的名称
            newLyrName = destComp.layer(lyrNum).name;
        }

        // 替换表达式中的图层名称
        if (newLyrName != null) {
            // $.writeln("fixLyrExpr Replace: " + "layer\(\""+layerName+"\"\)" + "->" + "layer\(\""+newLyrName+"\"\)");
            expression = expression.replace("layer\(\"" + layerName + "\"\)", "layer\(\"" + newLyrName + "\"\)");
        }

        // $.writeln("fixLyrExpr Result: " + expression);
        return expression;
    }

    function tcd_createGroupFolder(sampleItem) {
        // 根据 sampleItem 所在的层级创建归类文件夹

        var folderName = TRUECOMPDUP_PALETTE.grp.optionsGrp.grpFldGrp.grpFldTxt.text
        // 为多份复制递增文件夹名称中的末位数字
        if (tcd_copyNum > 0) {
            if (/\d+(?!.*\d)/.test(folderName) != true) { folderName = folderName + "0"; }
        }
        var num = /\d+(?!.*\d)/.exec(folderName);
        var numPadding = 1;
        if (num != null) {
            var numPadding = num.toString().length;
        }
        folderName = folderName.replace(/\d+(?!.*\d)/, function (n) { return (tcd_pad((++n + tcd_copyNum - 1), numPadding)) });
        tcd_parentFolder = app.project.items.addFolder(folderName);

        // 将其作为根记录到之前的文件夹列表中
        var fldr = {}
        fldr.source = { id: '0', name: 'root' };
        fldr.dest = tcd_parentFolder;
        previousFolders.push(fldr);

        // 如果该项目不在项目的根目录中，
        // 则将新文件夹放在与原项目父文件夹相同的层级上
        if (sampleItem.parentFolder.parentFolder) {
            tcd_parentFolder.parentFolder = sampleItem.parentFolder.parentFolder;
        } else {
            tcd_parentFolder.parentFolder = sampleItem.parentFolder;
        }

        var folder = {};
        folder.source = sampleItem.parentFolder;
        folder.dest = tcd_parentFolder;
        previousFolders.push(folder);
        // previousFolders[selItems[0].parentFolder.id] = tcd_parentFolder.id;
        tcd_origParentFolder = sampleItem.parentFolder;

        return tcd_parentFolder;
    }

    function tcd_duplicate(item) {
        // 主复制函数
        if (item instanceof CompItem) {
            // -- 复制合成项目
            tcd_duplicateCompStructure(item, 0); // 0 是起始深度
        } else {
            // -- 复制项目
            tcd_duplicateProjItem(item);
        }

        // 返回新的合成
        var result = {};
        result.comps = previousComps.slice(0); // 复制一份
        result.folders = previousFolders.slice(0);
        result.footage = previousFootage.slice(0);

        return result;
    }

    function tcd_collect(item) {
        // 主收集函数
        var result
        if (item instanceof CompItem) {
            result = tcd_collect_deps_for_comp(item); // 0 是起始深度
        } else {
            // -- 复制项目
            // tcd_duplicateProjItem(item);
        }

        return result;
    }

    function tcd_pad(num, size) {
        // $.writeln("pad_num");
        // $.writeln(num);
        // $.writeln("pad_size");
        // $.writeln(size);
        var s = num + "";
        while (s.length < size) s = "0" + s;
        return s;
    }

    // -- 主入口
    var TRUECOMPDUP_PALETTE = tcd_buildUI(thisObj);
    if (parseFloat(app.version) < 8) {
        alert("本脚本需要 Adobe After Effects CS3 或更高版本。", tcd_scriptName);
    } else {
        if (TRUECOMPDUP_PALETTE != null && TRUECOMPDUP_PALETTE instanceof Window) { TRUECOMPDUP_PALETTE.show(); }
    }
} 

bc_TrueCompDuplicator (this);
// 结束
