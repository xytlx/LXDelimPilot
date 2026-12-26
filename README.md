# LXDelimPilot 0.1.0

Check the columns in a batch of local CSV, TSV or TXT files before changing their separators. Compare comma, semicolon and tab for each file, spot risky values and save new copies.

**Download LXDelimPilot.html and double-click it** to open it in a desktop browser. No installer, account, server or internet connection is needed. The source ZIP is for developers. SHA256SUMS.txt covers the HTML and source ZIP.

## First conversion

1. Try the three sample files. Click a flag to find the next matching cell. Select a cell to inspect its complete text. An arrow in the preview can stand for a line break or tab.
2. Drop your UTF-8 files onto the page or use **Add files**. The first import replaces the samples. Check each input separator. Only one consistent multi-column split across at least two records is automatically selected. Ties, single records and single columns need your decision. Check decimal commas carefully.
3. Choose **Batch output**. **Output for this file** can override it. Choose **Review & export** to check every name and format. A single file downloads directly. Multiple files share one ZIP. The browser controls the save location.

Rows include the first record. A quoted line break belongs to its field. Extra quotes, missing quotes and uneven column counts block that split. Try the correct separator or remove the file, fix a copy and add it again. Unresolved files block the entire batch. The app never writes to an input file. **Undo** or Ctrl+Z restores one batch change. It cannot recall a download.

## Values and risk

- Exact export preserves decoded field values, including spaces, leading zeros, long numbers and embedded line endings. It rewrites file syntax as UTF-8 with BOM, quoted fields, doubled internal quotes and CRLF between records. Comma and semicolon use .csv, tab uses .tsv. The latter uses the same quoting rules and needs a compatible reader.
- External spreadsheets can strip zeros, round numbers or interpret formulas. Use a text import wizard and explicitly set columns to text. The page never evaluates formulas. Suspicious cells require a choice before download. Keeping the originals retains the risk. Adding a leading apostrophe changes flagged values, including signed numbers. This precaution cannot make untrusted data universally safe.
- Output names use a shortened, sanitized stem and a conversion suffix. Collisions receive numbers within the batch. Check the list before saving, especially when source names repeat.

## Privacy and limits

Files stay in page memory, including one undo snapshot. Closing or refreshing discards the work. Only an explicit English or 简体中文 preference is stored locally. A fresh or invalid preference starts in English. Browser storage may be unavailable or specific to the file location.

Up to 50 files, 4 MiB each and 16 MiB total. Each candidate supports up to 50,000 rows, 256 columns, 250,000 cells and 65,536 UTF-16 units per field. Combined previews are capped at 1.5 million cells. Split larger inputs into smaller batches. Output may be larger after quoting. Empty files, unsupported control characters and invalid UTF-8 are rejected. The app does not read spreadsheet workbooks or infer types.

## 简体中文

**下载 LXDelimPilot.html，双击在桌面浏览器中打开**。无需安装或联网，右上角可切换简体中文。首次打开或偏好无效时默认英文。只在本机保存手动选择的语言，存储不可用时当次切换仍有效。

1. 先查看三份示例。点击风险标记可跳转，点击单元格可查看完整内容。预览中的箭头可表示换行或制表符。
2. 拖入 UTF-8 编码的 CSV、TSV 或 TXT，或点「添加文件」。首次导入会替换示例。对照逗号、分号和制表符，特别留意小数逗号。仅在至少两行数据有唯一稳定的多列读法时自动选中。单行、单列和歧义需要手动确认。
3. 设定「批量导出格式」，需要时为个别文件指定例外。点击「确认并导出」核对清单。单份直接下载，多份打成一个 ZIP。重名会自动编号，保存位置由浏览器决定。

首行计入数据，引号内换行保留。列数不一或引号错误时，改选分隔符，或移除问题文件并在外部修复副本后重新添加。未解决的问题会阻止整批导出。原件保持不变。撤销可恢复上一步批次变更，无法取消已下载的文件。关闭或刷新会清空工作区。

原值模式保留字段文本，文件统一为带 BOM 的 UTF-8，字段加双引号，内部双引号成对转义，记录之间使用 CRLF。制表符文件也需要支持这种引号规则的读取器。其他表格软件可能改变长编号、前导零或执行公式，请按文本导入。遇到疑似公式时可以确认保留原值，也可以加英文单引号。后者会改变命中的字段，包括带正负号的数值，不能保证任意外部文件都安全。

每批最多 50 份，单份 4 MiB，合计 16 MiB。每种分列最多 5 万行、256 列、25 万格，每字段 65,536 个 UTF-16 单元，全部预览合计不超过 150 万格。超限请拆分。空文件、非法 UTF-8、部分控制字符及工作簿不受支持。

[Testing and compatibility](docs/testing.md) · [Rights](RIGHTS.md) · [MIT](LICENSE)
