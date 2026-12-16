#!/usr/bin/env python3
"""Erzeugt die Phase-1-Entwürfe (Mörk Borg Abenteuer) als HTML. Screenshots: shot_all.py"""
import os
D = os.path.dirname(os.path.abspath(__file__))

ICON = '''<div class="topbar"><button class="brand"><span class="logo"></span></button><nav class="ktabs"></nav><div class="sp"></div>
<button class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="12.5" cy="11" r="2.3"/><path d="M8.8 18c.6-2.2 2-3.3 3.7-3.3s3.1 1.1 3.7 3.3"/></svg></button>
<button class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></button>
<button class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/></svg></button>
<button class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg></button>
<button class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>'''

def reiter(on="Abenteuer"):
    t = "".join('<button class="%s">%s</button>' % ("on" if x == on else "", x) for x in ["Spieltisch", "Abenteuer", "Kreaturen", "Tabellen"])
    return '<nav class="reiter">' + t + '<span class="sp"></span><button class="stift"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></nav>'

ADV = ["Rotblack Sludge", "Murder Dungeon", "Black Bvrn Bridge", "Flails Akimbo", "Forbidden Gate", "Buskstätt", "Vaults of Unfaith", "Tragic Castle"]
def sub(on):
    return '<nav class="sub">' + "".join('<button class="%s">%s</button>' % ("on" if a == on else "", a) for a in ADV) + '</nav>'

def seite(name, titel, body, css="", js="", on="Vaults of Unfaith", kopf=True):
    h = f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><title>{titel}</title>
<link rel="stylesheet" href="../../../../moerkborg/style.css"><link rel="stylesheet" href="mock.css"><style>{css}</style></head>
<body>{ICON}{(reiter() + sub(on)) if kopf else ""}{body}<script src="vaults.js"></script><script>{js}</script></body></html>'''
    open(os.path.join(D, name), "w").write(h)

for f in sorted(os.listdir(D)):
    if f.startswith("m_") and f.endswith(".py"):
        exec(open(os.path.join(D, f)).read())
