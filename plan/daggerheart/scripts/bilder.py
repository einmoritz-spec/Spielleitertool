#!/usr/bin/env python3
"""Daggerheart – Bildinventar (Etappe 2). Zwischenstände liegen in /tmp/dh (rawall.py -> raw.json + raw/, cards.py/cards2.py -> cards*/, dom.py).
Dieses Skript wählt aus, benennt deutsch, schreibt daggerheart/img/{full,thumb,karten}/, die CSV und die Galerie-Daten.
Aufruf: python3 -I bilder.py   (Arbeitsverzeichnis egal)"""
import json, os, re, sys, collections
from PIL import Image
import numpy as np
REPO='/home/claude/spielleitertool'; T='/tmp/dh'
IMG=f'{REPO}/daggerheart/img'
for s in ('buch/full','buch/thumb','karten/full','karten/thumb'): os.makedirs(f'{IMG}/{s}',exist_ok=True)
PAPER=(251,249,245)
def slug(s):
    s=s.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss').replace('’',"'")
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
raw=[r for r in json.load(open(f'{T}/raw.json')) if not r[6].startswith('ERR')]
# --- Aussortiert (Index in raw.json): Papier, Fragmente, Kartenausschnitte, Dubletten, Ausschnitte
DROP=set([1,4,5,6,9,10,12,14,15,16,17,19,20,21,22,23,24,25,26,27,30,36,37,40,41,43,51,52,53,57,59,63,65,67,69,71,72,74,76,77,
 163,192,199,206,208,209,210,216,220,224,226,236,244,245,249,251,252,253,259,265,267,271,276,279,285,291,295,297,
 301,303,318,320,340,343,353,355])
# --- Namen
KL={29:'barde',30:'barde',31:'druide',32:'druide',33:'druide',34:'druide',35:'druide',36:'druide',37:'waechter',38:'waechter',39:'waldlaeufer',40:'waldlaeufer',41:'waldlaeufer',42:'waldlaeufer',43:'schurke',44:'schurke',45:'seraph',46:'seraph',47:'zauberer',48:'zauberer',49:'krieger',50:'krieger',51:'magier',52:'magier'}
ABST=dict(zip(range(54,72),['klank','drakona','zwerg','elf','fee','faun','firbolg','fungril','galapa','riese','goblin','halbling','mensch','infernis','katari','ork','ribbet','simiah']))
GEM=dict(zip(range(74,83),['hochgeborene','wissensgeborene','ordnungsgeborene','kammgeborene','seegeborene','listgeborene','untergeborene','wandergeborene','wildgeborene']))
RAHMEN=[(255,262,'welkwald'),(263,270,'fuenf-banner'),(271,280,'bestienfest'),(281,290,'umbra'),(291,308,'motherboard'),(309,328,'koloss')]
OPEN={255,263,271,281,291,309}
GEGNER={'ACID BURROWER':'saeuregraeber','GLASS SNAKE':'glasschlange','MINOR CHAOS ELEMENTAL':'geringer-chaoselementar','MINOR FIRE ELEMENTAL':'geringer-feuerelementar','PATCHWORK ZOMBIE HULK':'flickwerk-zombiekoloss','ASSASSIN POISONER':'meuchelmoerder-giftmischer','MASTER ASSASSIN':'meister-meuchelmoerder','BATTLE BOX':'kampfkiste','GIANT BRAWLER':'riesenraufbold','GORGON':'gorgone','KNIGHT OF THE REALM':'ritter-des-reiches','JUVENILE FLICKERFLY':'junger-flackerfalter','MINOTAUR':'minotaurus-zertruemmerer','WAR WIZARD':'kriegsmagier','STONEWRAITH':'steingeist','DEMON OF AVARICE':'daemon-der-gier','DEMON OF DESPAIR':'daemon-der-verzweiflung','ADULT FLICKERFLY':'ausgewachsener-flackerfalter','DEMON OF WRATH':'daemon-des-zorns','DEMON OF HUBRIS':'daemon-der-hybris','DEMON OF JEALOUSY':'daemon-der-eifersucht','GREATER EARTH ELEMENTAL':'grosser-erdelementar','HYDRA':'hydra','DIRE BAT':'schreckensfledermaus','YOUNG ICE DRAGON':'junger-eisdrache','ARCH-NECROMANCER':'erznekromant','FALLEN WARLORD realm-breaker':'gefallener-kriegsherr-reichsbrecher','FALLEN WARLORD undefeated champion':'gefallener-kriegsherr-ungeschlagener-champion','KRAKEN':'kraken','ORACLE OF DOOM':'orakel-des-verderbens','VOLCANIC DRAGON molten scourge':'vulkandrache-schmelzgeissel','VOLCANIC DRAGON ashen tyrant':'vulkandrache-aschentyrann'}
UMG={'CLIFFSIDE ASCENT':'klippenaufstieg','OUTPOST TOWN':'vorposten-stadt','CULT RITUAL':'kultritual','HAUNTED CITY':'heimgesuchte-stadt','BURNING HEART OF THE WOODS':'brennendes-herz-der-waelder','CASTLE SIEGE':'burgbelagerung','CHAOS REALM':'chaosreich',"NECROMANCER'S OSSUARY":'ossuarium-des-nekromanten'}
cap=json.load(open(f'{T}/dump.json'))['gegner']
def bereich(p):
    if p==1: return 'buch','umschlag','Umschlag'
    if p<=10: return 'einfuehrung',None,'Einführung'
    if p==11: return 'kapitel','vorbereiten','Kapitel-Eröffnung Charaktere'
    if p<=22: return 'erschaffung',None,'Charaktererschaffung'
    if p in (25,26,27): return 'domaenen','kreis' if p==26 else None,'Domänen'
    if p==28: return 'klasse','einfuehrung','Klassen'
    if p in KL: return 'klasse',KL[p],'Klasse '+KL[p].capitalize()
    if p==53: return 'abstammung','einfuehrung','Abstammungen'
    if p in ABST: return 'abstammung',ABST[p],'Abstammung '+ABST[p].capitalize()
    if p==72: return 'abstammung','mischung','Mischabstammung'
    if p==73: return 'gemeinschaft','einfuehrung','Gemeinschaften'
    if p in GEM: return 'gemeinschaft',GEM[p],'Gemeinschaft '+GEM[p].capitalize()
    if p<=86: return 'spielerhinweise',None,'Spielerhinweise'
    if p==87: return 'kapitel','abenteuer-spielen','Kapitel-Eröffnung Regeln'
    if p<=108: return 'regeln',None,'Regeln'
    if p<=112: return 'aufstieg',None,'Aufstieg'
    if p<=128: return 'ausruestung',None,'Ausrüstung'
    if p<=134: return 'beute',None,'Beute'
    if p<=139: return 'spielbeispiel',None,'Spielbeispiel'
    if p==140: return 'kapitel','abenteuer-leiten','Kapitel-Eröffnung Spielleitung'
    if p<=192: return 'spielleitung',None,'Spielleitung'
    if p==193: return 'kapitel','gegner','Kapitel-Eröffnung Gegner'
    if p<=209: return 'kampfleitfaden',None,'Gegner – Kampfleitfaden'
    if p<=240: return 'gegner',None,'Gegner'
    if p<=252: return 'umgebung',None,'Umgebungen'
    if p==253: return 'kapitel','rahmen','Kapitel-Eröffnung Kampagnenrahmen'
    for a,b,k in RAHMEN:
        if a<=p<=b: return 'rahmen',k,'Kampagnenrahmen '+k
    if p<=354: return 'anhang',None,'Anhang'
    return 'rahmen','karte','Kampagnenkarte'
used=collections.Counter(); rows=[]; gal=[]
def flatten_if_sketch(im):
    if im.mode!='RGBA': return im,False
    a=np.asarray(im); al=a[...,3]
    op=al>30
    if op.mean()<0.0015: return None,False
    rgb=a[...,:3][op].astype(float); mx=rgb.max(1); mn=rgb.min(1); sat=((mx-mn)/np.maximum(mx,1)).mean()
    transp=(al<30).mean()
    if sat<0.14 and transp>0.6:
        bg=Image.new('RGB',im.size,PAPER); bg.paste(im,mask=im.split()[3]); return bg,True
    return im,False
for i,r in enumerate(raw):
    if i in DROP: continue
    p,x,w,h,bb,alpha,fn,mode=r
    if min(w,h)<400 or fn.startswith('ERR'): continue
    im=Image.open(f'{T}/raw/{fn}'); im.load()
    im2,sk=flatten_if_sketch(im)
    if im2 is None: continue
    im=im2
    ber,mot,verw=bereich(p); bp=p-1
    if ber=='gegner':
        c=cap.get(fn,[0,None])[1]; mot=GEGNER.get(c) if c else None
        if c and not mot: print('KEIN NAME',fn,c)
        if mot is None: mot=f's{bp}'
        en=c or ''
        if mot.startswith('vulkandrache-schmelzgeissel') and used['gegner-vulkandrache-schmelzgeissel']>=1 and False: pass
    elif ber=='umgebung':
        c=cap.get(fn,[0,None])[1]; mot=UMG.get(c) if c else f's{bp}'; en=c or ''
    else:
        en=''; 
        if mot is None: mot=f's{bp}'
        if ber=='rahmen' and mot not in ('karte',) and p in OPEN: mot=mot+'-titel'
        elif ber=='rahmen' and mot not in ('karte',): mot=f'{mot}-s{bp}'
        elif ber in ('klasse','abstammung','gemeinschaft') and mot not in ('einfuehrung','mischung'): mot=f'{mot}-s{bp}'
        if ber=='rahmen' and mot=='karte': mot=f'karte-s{bp}' if p<358 else {358:'welkwald',359:'fuenf-banner',360:'bestienfest',361:'umbra',362:'motherboard',363:'koloss'}[p]+'-karte'
        if ber=='rahmen' and mot.endswith('-karte'): ber,mot=('rahmen',mot)
    if sk: mot=mot+'-skizze'
    base=f'{ber}-{mot}'
    used[base]+=1
    name=base if used[base]==1 else f'{base}-{used[base]}'
    W,H=im.size; s=min(1,1600/max(W,H))
    full=im if s==1 else im.resize((round(W*s),round(H*s)),Image.LANCZOS)
    full.save(f'{IMG}/buch/full/{name}.webp','WEBP',quality=78,method=5)
    ts=min(1,360/max(full.size)); th=full.resize((max(1,round(full.width*ts)),max(1,round(full.height*ts))),Image.LANCZOS); th.save(f'{IMG}/buch/thumb/{name}.webp','WEBP',quality=72,method=5)
    rows.append([name+'.webp',p,en or ('Skizze' if sk else 'illustration'),verw+(' (Skizze)' if sk else '')])
    gal.append((p,i,name,full.width,full.height,bp))
# --- Karten
DOMS=['arkana','klinge','knochen','kodex','anmut','mitternacht','weisheit','glanz','mut']
DE=json.load(open(f'{T}/karten_de.json'))
cards=json.load(open(f'{T}/cards.json'))+json.load(open(f'{T}/cards2.json'))
crow=json.load(open(f'{T}/cardrows.json')); nm={(c[0],c[1],c[2]):c for c in crow}
cardlist=[]
def savecard(src,name):
    im=Image.open(src); im.load(); im.save(f'{IMG}/karten/full/{name}.webp','WEBP',quality=80,method=5)
    ts=min(1,260/max(im.size)); im.resize((max(1,round(im.width*ts)),max(1,round(im.height*ts))),Image.LANCZOS).save(f'{IMG}/karten/thumb/{name}.webp','WEBP',quality=74,method=5)
    return im.size
for r in sorted([c for c in cards if c['p']<389],key=lambda c:(c['p'],c['row'],c['col'])):
    p=r['p']; k=(p,r['row'],r['col']); row=nm[k]; en=row[3].strip()
    cardlist.append((p,r,en,row[4],row[5].lower()))
# Domäne bestimmen: Stufe 1 = Zeile; ab Stufe 2 nach Reihenfolge in Paaren von Seiten
seq=collections.defaultdict(list)
for p,r,en,lv,ty in cardlist: seq[p].append((r['row'],r['col'],en,lv,ty,r))
cardmeta=[]
for p in range(368,389):
    L=sorted(seq[p],key=lambda t:(t[0],t[1]))
    for n,(ro,co,en,lv,ty,r) in enumerate(L):
        if p<=370: dom=DOMS[(p-368)*3+ro]
        else:
            pair=(p-371)//2; second=(p-371)%2; i=second*9+n; dom=DOMS[i//2]
        key=re.sub(r'\s+',' ',en.lower().replace('’',"'")).strip()
        de=DE[key]; nm_=f'karte-{slug(de)}'
        src=f"{T}/cards/p{p}_r{ro}c{co}_{r['xref']}.webp"
        w,h=savecard(src,nm_)
        cardmeta.append([nm_,p,en,de,dom,lv])
        rows.append([f'karten/{nm_}.webp',p,en,f'Domänenkarte {dom.capitalize()} Stufe {lv}'])
# Unterklassen
SUB={'troubadour':'Troubadour','wordsmith':'Wortschmied','warden of the elements':'Hüter der Elemente','warden of renewal':'Hüter der Erneuerung','stalwart':'Standhafter','vengeance':'Rache','beastbound':'Tiergebundener','wayfinder':'Pfadfinder','nightwalker':'Nachtwandler','syndicate':'Syndikat','divine wielder':'Göttlicher Streiter','winged sentinel':'Geflügelte Wache','elemental origin':'Elementarer Ursprung','primal origin':'Urtümlicher Ursprung','call of the brave':'Ruf der Tapferen','call of the slayer':'Ruf des Bezwingers','school of knowledge':'Schule des Wissens','school of war':'Schule des Krieges'}
subnames={}
for c in crow:
    if 389<=c[0]<=394:
        parts=c[3].split(' | ')
        t=[x.split(':',1)[1].strip() for x in parts if x.startswith('8:')]
        subnames[(c[0],c[1],c[2])]=re.sub(r'\s+',' ',t[0].lower()) if t else None
tier={389:'grundlage',390:'grundlage',391:'spezialisierung',392:'spezialisierung',393:'meisterschaft',394:'meisterschaft'}
subx={}
for r in sorted([c for c in cards if 389<=c['p']<=394],key=lambda c:(c['p'],c['row'],c['col'])):
    en=subnames[(r['p'],r['row'],r['col'])]; de=SUB[en]; src=f"{T}/cards2/p{r['p']}_r{r['row']}c{r['col']}_{r['xref']}.webp"
    nm_=f'unterklasse-{slug(de)}-{tier[r["p"]]}'
    savecard(src,nm_); rows.append([f'karten/{nm_}.webp',r['p'],en,f'Unterklassenkarte {de} ({tier[r["p"]]})']); cardmeta.append([nm_,r['p'],en,de,'unterklasse',0])
ANAM=['Hochgeborene','Wissensgeborene','Ordnungsgeborene','Kammgeborene','Seegeborene','Listgeborene','Untergeborene','Wandergeborene','Wildgeborene','Klank','Drakona','Zwerg','Elf','Fee','Faun','Firbolg','Fungril','Galapa','Riese','Goblin','Halbling','Mensch','Infernis','Katari','Ork','Ribbet','Simiah']
AEN=['Highborne','Loreborne','Orderborne','Ridgeborne','Seaborne','Slyborne','Underborne','Wanderborne','Wildborne','Clank','Drakona','Dwarf','Elf','Faerie','Faun','Firbolg','Fungril','Galapa','Giant','Goblin','Halfling','Human','Infernis','Katari','Orc','Ribbet','Simiah']
a=0
for r in sorted([c for c in cards if c['p']>=395],key=lambda c:(c['p'],c['row'],c['col'])):
    de=ANAM[a]; en=AEN[a]; typ='gemeinschaft' if r['p']==395 else 'abstammung'
    nm_=f'{typ}-{slug(de)}-karte'; src=f"{T}/cards{'2' if False else ''}/p{r['p']}_r{r['row']}c{r['col']}_{r['xref']}.webp"
    if not os.path.exists(src): src=f"{T}/cards2/p{r['p']}_r{r['row']}c{r['col']}_{r['xref']}.webp"
    savecard(src,nm_); rows.append([f'karten/{nm_}.webp',r['p'],en,('Gemeinschaftskarte ' if typ=='gemeinschaft' else 'Abstammungskarte ')+de]); cardmeta.append([nm_,r['p'],en,de,typ,0]); a+=1
# --- CSV
os.makedirs(f'{REPO}/plan/daggerheart',exist_ok=True)
import csv
with open(f'{REPO}/plan/daggerheart/BILDINVENTAR.csv','w',newline='') as fh:
    w=csv.writer(fh); w.writerow(['datei','pdf_seite','motiv_en','verwendung']); w.writerows(rows)
# --- Galerie-Daten
gal.sort(key=lambda t:(t[0],t[1]))
def items(L): return ',\n'.join(' ["%s", %d, %d, "S. %d"]'%(n,w,h,s) for n,w,h,s in L)
open(f'{REPO}/daggerheart/js/data/galerie-buch.js','w').write('/* Galerie: Daggerheart – Bilder aus dem Buch (full/ = Großansicht, thumb/ = Kachel), Reihenfolge nach Buchseite. [Datei, Breite, Höhe, Seite] */\nGalerie.reg("daggerheart", {key:"buch", name:"Buch", dir:"img/buch/", items:[\n'+items([(n,w,h,s) for p,i,n,w,h,s in gal])+'\n]});\n')
cm=sorted(cardmeta,key=lambda c:c[1])
ci=[]
for n,p,en,de,dom,lv in cm:
    im=Image.open(f'{IMG}/karten/full/{n}.webp'); ci.append((n,im.width,im.height,p-1))
open(f'{REPO}/daggerheart/js/data/galerie-karten.js','w').write('/* Galerie: Daggerheart – Kartenbilder (Domänen-, Unterklassen-, Abstammungs- und Gemeinschaftskarten). [Datei, Breite, Höhe, Seite] */\nGalerie.reg("daggerheart", {key:"karten", name:"Karten", dir:"img/karten/", items:[\n'+items(ci)+'\n]});\n')
json.dump(cardmeta,open(f'{T}/cardmeta.json','w'),ensure_ascii=False)
print(len(gal),'Buchbilder',len(cardmeta),'Karten')
