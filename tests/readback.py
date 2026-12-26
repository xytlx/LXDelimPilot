"""Independent readback of the browser's real archive and individual downloads."""
import csv, io, json, sys, zipfile
from pathlib import Path

def read(data, sep):
    return list(csv.reader(io.StringIO(data.decode('utf-8-sig'), newline=''), delimiter=sep, strict=True))

mode, file = sys.argv[1:3]
rows = json.loads(sys.stdin.buffer.read())
if mode == 'batch':
    with zipfile.ZipFile(file) as z:
        assert z.testzip() is None
        assert len(z.namelist()) == 30 == len(set(n.casefold() for n in z.namelist()))
        for i, (name, expected) in enumerate(zip(z.namelist(), rows)):
            assert '/' not in name and '\\' not in name and '货品' in name
            assert name.endswith('.tsv' if i == 0 else '.csv'), name
            assert read(z.read(name), '\t' if i == 0 else ';') == expected, i
else:
    assert read(Path(file).read_bytes(), ',') == rows, mode
print('Independent CSV readback OK', mode)
