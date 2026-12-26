# Verification for 0.1.0

## Reproducing the checks

Open LXDelimPilot.html directly for ordinary use. The commands below are for developers. From the source root, use Node.js 24, Python 3.12 with assertions enabled and a locally resolvable Playwright package with the named browser installed. Set PYTHON to the Python executable if it is unavailable as python. No build step is required.

```text
node tests/core.cjs
node tests/browser.cjs msedge
node tests/browser.cjs chrome
```

To test a specific distribution, append the path of its HTML file to each command. On browser commands an optional final argument names an existing, writable evidence directory. This enables screenshots and a temporary synthetic input saved there for an original-byte comparison. Use a separate directory per run. Generated downloads are checked before closing the browser.

## Recorded desktop runs

| Operating system | Browser | Result |
| --- | --- | --- |
| Windows 11 x64, build 22631 | Microsoft Edge 159.0.4402.78 | Passed offline local HTML run |
| Windows 11 x64, build 22631 | Google Chrome 158.0.8127.108 | Passed offline local HTML run |
| macOS | Desktop browsers | Untested |

The checks used Node 24.22.3, Python 3.12.14 and Playwright 1.62.1. Browser runs used the installed channels in headless mode with network access disabled and a Chinese browser locale. They opened the release HTML from disk. No browser emulation is counted as a separate operating system.

- The seven core checks cover strict decoding, quoting, delimiter ambiguity, limits, exact field preservation in all output dialects, formula detection and unique names.
- Browser checks cover English first use, Chinese switching and reload, invalid preferences, blocked storage, state during reading and pagination, keyboard navigation, file removal, undo, cancel, correction and retry. Desktop viewport sizes range from 1440 × 900 down to 720 × 450 effective pixels. An additional 150% CSS zoom check exercises reflow. No operating-system magnifier or screen reader was tested.
- Python's independent CSV and ZIP readers check actual browser downloads. Each run includes 30 synthetic files in three dialects with decimal commas and points, long identifiers, leading zeros, blank fields, embedded quotes, tabs, line endings, duplicate names and multilingual text. One output override uses tab and 29 use semicolon. All 450 fields must match. Archive names and CRCs are checked.
- Individual downloads cover a corrected input, formula preservation, apostrophe prefixing, embedded CRLF and escaped quotes. With evidence capture enabled the on-disk source must remain byte-identical. The checks do not predict how spreadsheet applications will infer data types.

## Manual smoke check

Open the HTML offline. In the examples, inspect the highlighted identifiers, the second file's multiline field and the third file's formula risks. Select another input separator and undo. Review the batch and cancel. Repeat with a trusted copy of your own CSV. Confirm that only your file remains, then save a new copy. Reimport it with the matching separator and compare values. Keep the original file for rollback. This is the first release.
