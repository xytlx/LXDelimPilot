# LXDelimPilot

**0.1.1**  In the offline page, press **Alt + /** to find a button or field. Enter moves focus without activating it. Esc returns to your work. Keyboard focus is easier to see and the page respects reduced motion.


Check the columns in a batch of local CSV, TSV or TXT files before changing their separators. Compare comma, semicolon and tab for each file, spot risky values and save new copies.

[**Download LXDelimPilot.html**](https://github.com/xytlx/LXDelimPilot/releases/latest/download/LXDelimPilot.html) · [All downloads](https://github.com/xytlx/LXDelimPilot/releases/latest) · [Chinese guide](README.zh-CN.md)

![English workspace with the built-in example](docs/preview.png)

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

Files stay in page memory, including one undo snapshot. Closing or refreshing discards the work. Only an explicit English or Simplified Chinese preference is stored locally. A fresh or invalid preference starts in English. Browser storage may be unavailable or specific to the file location.

Up to 50 files, 4 MiB each and 16 MiB total. Each candidate supports up to 50,000 rows, 256 columns, 250,000 cells and 65,536 UTF-16 units per field. Combined previews are capped at 1.5 million cells. Split larger inputs into smaller batches. Output may be larger after quoting. Empty files, unsupported control characters and invalid UTF-8 are rejected. The app does not read spreadsheet workbooks or infer types.

[License](LICENSE) · [Rights and credits](RIGHTS.md)
