from pathlib import Path
import subprocess, json, xml.etree.ElementTree as ET
d=Path(__file__).resolve().parent
frames=json.loads(subprocess.check_output(['node','frames.cjs'],cwd=d))
assert len(frames)==240
for item in frames:
    root=ET.fromstring(item)
    assert root.attrib['viewBox']=='0 0 900 480'
    ids=[a.attrib['id'] for a in root.iter() if 'id' in a.attrib]
    assert len(ids)==len(set(ids)) and 'pinion' in ids
    assert all(n.attrib['href'][1:] in ids for n in root.iter() if 'href' in n.attrib)
for name in ['board.svg','fisher.svg']:
    ET.parse(d/name)
print('PASS 240 SVG documents, unique IDs, local hrefs, 2 input drawings')
