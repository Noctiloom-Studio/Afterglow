#!/usr/bin/env python3
"""Install the approved Copper Midnight UI overlay into an existing Afterglow checkout.
No network calls, commits or pushes; fails before writing on conflicting paths.
"""
from pathlib import Path
import argparse, re, json, shutil

BASE=Path(__file__).resolve().parent
CSS='assets/ui/copper-midnight-assets.css'
OLD_LINK='<link rel="stylesheet" href="assets/ui/copper-midnight.css">'
NEW_LINK=f'<link rel="stylesheet" href="{CSS}">'
OLD_ICO='const ico=n=>`<svg viewBox="0 0 24 24"'
NEW_ICO='const ico=n=>`<svg data-cm-icon="${n}" ${[\'heart\',\'users\',\'phone\',\'image\',\'user\',\'message\',\'calendar\',\'gift\',\'spark\',\'arrow\',\'back\',\'home\',\'shirt\',\'camera\',\'settings\',\'lock\',\'call\',\'video\',\'moon\',\'check\',\'book\',\'coin\',\'film\',\'fullscreen\',\'bookmark\',\'bell\',\'places\'].includes(n)?\'data-cm-sprite\':\'\'} viewBox="0 0 24 24"'

def plan(root):
    root=root.resolve(); index=root/'index.html'; sw=root/'sw.js'
    for path in [index,sw,root/'assets/ui/copper-midnight.css',root/'manifest.webmanifest']:
        if not path.is_file(): raise SystemExit(f'Afterglow checkout required: missing {path}')
    html=index.read_text(encoding='utf-8'); worker=sw.read_text(encoding='utf-8')
    if NEW_LINK not in html:
        if html.count(OLD_LINK)!=1: raise SystemExit('Unexpected stylesheet anchor; no changes made.')
        html=html.replace(OLD_LINK,OLD_LINK+NEW_LINK,1)
    if NEW_ICO not in html:
        if html.count(OLD_ICO)!=1: raise SystemExit('Unexpected icon helper; no changes made.')
        html=html.replace(OLD_ICO,NEW_ICO,1)
    css=(BASE/CSS).read_text(encoding='utf-8')
    refs=sorted(set(re.findall(r'url\([\"\']?([^\"\')]+)[\"\']?\)',css)))
    live=[CSS]+['assets/ui/'+r for r in refs]
    for p in live:
        if not (BASE/p).is_file(): raise SystemExit(f'Missing runtime asset: {p}')
    # Add only actual runtime resources to offline cache, preserve all original entries.
    match=re.search(r"const shell=(\[[^\n]*\]);",worker)
    if not match: raise SystemExit('Unexpected service worker shell declaration; no changes made.')
    entries=re.findall(r"['\"]([^'\"]+)['\"]",match.group(1))
    if not entries or './index.html' not in entries: raise SystemExit('Unexpected cache shell; no changes made.')
    new_entries=entries+[f'./{p}' for p in live if f'./{p}' not in entries]
    if new_entries!=entries:
        worker=worker[:match.start()]+"const shell="+json.dumps(new_entries,separators=(',',':'))+';'+worker[match.end():]
        worker,count=re.subn(r"const CACHE=['\"]afterglow-shell-v(\d+)['\"];",lambda m:f"const CACHE='afterglow-shell-v{int(m.group(1))+1}';",worker,count=1)
        if count!=1: raise SystemExit('Unexpected cache version; no changes made.')
    files={p.relative_to(BASE):p.read_bytes() for p in (BASE/'assets/ui/copper-midnight').rglob('*') if p.is_file()}
    files[Path(CSS)]=(BASE/CSS).read_bytes()
    for rel,content in files.items():
        target=root/rel
        if target.exists() and (not target.is_file() or target.read_bytes()!=content):
            raise SystemExit(f'Existing asset differs: {rel}; no changes made.')
    files[Path('index.html')]=html.encode('utf-8');files[Path('sw.js')]=worker.encode('utf-8')
    changes={p:b for p,b in files.items() if not (root/p).is_file() or (root/p).read_bytes()!=b}
    return changes,live

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('checkout',type=Path);parser.add_argument('--check',action='store_true');args=parser.parse_args()
    changes,live=plan(args.checkout)
    print(f'{len(changes)} files to change; {len(live)} runtime cache resources.')
    for p in sorted(changes):print(p)
    if args.check: return
    for p,data in changes.items():
        dest=args.checkout/p;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data)
    print('Installed locally; run existing browser/PWA checks before committing.')
if __name__=='__main__':main()
