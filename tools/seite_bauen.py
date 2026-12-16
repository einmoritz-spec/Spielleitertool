#!/usr/bin/env python3
"""Setzt die veröffentlichte Website eines Spielleitertool-Repos zusammen.

Das Tool ist auf vier Repos verteilt (siehe repos.json). Jede Website liegt unter
einmoritz-spec.github.io/<Repo>/. Alle teilen sich dieselbe Adresse, daher auch
denselben Browser-Speicher (Bögen, PDFs, Notizen).

Aufruf:
  Haupt-Repo:  python3 tools/seite_bauen.py --haupt . --out _site
  Teil-Repo:   python3 haupt/tools/seite_bauen.py --haupt haupt --teil . --out _site

Was passiert:
  * Haupt: alles außer Planung/Quellen/Werkzeugen wird übernommen.
  * Teil:  die gemeinsamen Dateien (repos.json → "gemeinsam") kommen aus dem
           Haupt-Repo, die System-Ordner aus dem Teil-Repo.
  * Für jeden System-Ordner, der in einem anderen Repo liegt, entsteht eine kleine
    Weiterleitung (<ordner>/index.html), dazu eine 404.html für tiefere Adressen.
    So funktionieren alle bisherigen relativen Links (Dropdown, Übersicht,
    Querverweise) ohne Änderung.
  * sw.js bekommt nur die Dateien, die in dieser Website wirklich liegen.
"""
import argparse, json, os, re, shutil, subprocess, sys

NIE = {".git", ".github", "plan", "quellen", "tools", "desktop", "build", "CLAUDE.md", "README.md", "repos.json", "_site"}


def sha(pfad):
    try:
        return subprocess.run(["git", "-C", pfad, "rev-parse", "--short=10", "HEAD"], capture_output=True, text=True).stdout.strip() or "lokal"
    except Exception:
        return "lokal"


def kopieren(quelle, ziel):
    if os.path.isdir(quelle):
        shutil.copytree(quelle, ziel, dirs_exist_ok=True, ignore=shutil.ignore_patterns(".git"))
    elif os.path.exists(quelle):
        os.makedirs(os.path.dirname(ziel) or ".", exist_ok=True)
        shutil.copy2(quelle, ziel)


WEITER = """<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Spielleitertool</title><style>html{background:#0d1014}</style>
<script>location.replace({ziel} + location.search + location.hash);</script></head><body></body></html>
"""

FEHLT = """<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Spielleitertool</title><style>html{background:#0d1014;color:#cfd6de;font:16px system-ui,sans-serif}body{display:grid;place-items:center;min-height:100vh;margin:0}a{color:#8fb4ff}</style>
<script>
(function(){
  var ORT = __ORT__, HIER = __HIER__;
  var p = location.pathname, m = p.match(/^\\/([^\\/]+)\\/([^\\/]+)(\\/.*)?$/);
  if(m && m[1] === HIER){ var r = ORT[m[2]]; if(r && r !== HIER){ location.replace("/" + r + "/" + m[2] + (m[3] || "") + location.search + location.hash); } }
})();
</script></head><body><p>Seite nicht gefunden. <a href="/__HAUPT__/">Zum Spielleitertool</a></p></body></html>
"""


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--haupt", required=True, help="Ordner des Haupt-Repos")
    a.add_argument("--teil", help="Ordner eines Teil-Repos (fehlt = Haupt-Website bauen)")
    a.add_argument("--repo", help="Repo-Name (sonst aus repos.json/Ordner ermittelt)")
    a.add_argument("--out", required=True)
    o = a.parse_args()

    cfg = json.load(open(os.path.join(o.haupt, "repos.json"), encoding="utf-8"))
    haupt_name = cfg["haupt"]
    ort = {}
    for repo, ordner in cfg["systeme"].items():
        for d in ordner:
            ort[d] = repo

    if o.teil:
        vorhanden = {d for d in os.listdir(o.teil) if os.path.isdir(os.path.join(o.teil, d)) and d not in NIE and not d.startswith(".")}
        name = o.repo
        if not name:
            kandidaten = [r for r, ds in cfg["systeme"].items() if r != haupt_name and set(ds) & vorhanden]
            if len(kandidaten) != 1:
                sys.exit("Repo-Name nicht eindeutig, bitte --repo angeben: %s" % kandidaten)
            name = kandidaten[0]
    else:
        name = haupt_name

    if os.path.exists(o.out):
        shutil.rmtree(o.out)
    os.makedirs(o.out)

    if not o.teil:
        for e in os.listdir(o.haupt):
            if e in NIE:
                continue
            kopieren(os.path.join(o.haupt, e), os.path.join(o.out, e))
        stand = sha(o.haupt)
    else:
        for e in cfg["gemeinsam"]:
            kopieren(os.path.join(o.haupt, e), os.path.join(o.out, e))
        fremd = []
        for d in sorted(vorhanden):
            if ort.get(d) != name:
                fremd.append(d)
            kopieren(os.path.join(o.teil, d), os.path.join(o.out, d))
        if fremd:
            print("WARNUNG: Ordner gehören laut repos.json nicht nach %s: %s" % (name, ", ".join(fremd)))
        stand = sha(o.haupt) + "-" + sha(o.teil)
        # Startadresse des Teil-Repos führt zur Spielleitertool
        with open(os.path.join(o.out, "index.html"), "w", encoding="utf-8") as f:
            f.write(WEITER.replace("{ziel}", json.dumps("/" + haupt_name + "/")))

    # Weiterleitungen für Systeme aus anderen Repos
    weiter = []
    for d, repo in sorted(ort.items()):
        if repo == name:
            if not os.path.isdir(os.path.join(o.out, d)):
                print("WARNUNG: %s gehört nach %s, fehlt aber" % (d, name))
            continue
        weiterleitung_da = os.path.isfile(os.path.join(o.out, d, "index.html")) and len(os.listdir(os.path.join(o.out, d))) == 1 and "location.replace" in open(os.path.join(o.out, d, "index.html"), encoding="utf-8").read()
        if os.path.exists(os.path.join(o.out, d)) and not weiterleitung_da:
            print("WARNUNG: %s liegt hier, gehört aber nach %s – wird ersetzt" % (d, repo))
        if os.path.exists(os.path.join(o.out, d)):
            shutil.rmtree(os.path.join(o.out, d))
        os.makedirs(os.path.join(o.out, d))
        with open(os.path.join(o.out, d, "index.html"), "w", encoding="utf-8") as f:
            f.write(WEITER.replace("{ziel}", json.dumps("/%s/%s/" % (repo, d))))
        weiter.append(d)
    with open(os.path.join(o.out, "404.html"), "w", encoding="utf-8") as f:
        f.write(FEHLT.replace("__ORT__", json.dumps(ort)).replace("__HIER__", json.dumps(name)).replace("__HAUPT__", haupt_name))

    # Offline-Liste: nur Dateien, die hier wirklich liegen (keine Weiterleitungen)
    sw = os.path.join(o.out, "sw.js")
    if os.path.exists(sw):
        s = open(sw, encoding="utf-8").read()
        a_, b_ = s.index("const FILES = ["), None
        b_ = s.index("];", a_)
        eintraege = re.findall(r'"([^"]+)"', s[a_:b_])
        def da(p):
            if p in ("./", ""):
                return True
            k = p.split("/")[0]
            if k in weiter:
                return False
            q = p.split("#")[0].split("?")[0]
            q = q + "index.html" if q.endswith("/") else q
            return os.path.exists(os.path.join(o.out, q))
        behalten = [p for p in eintraege if da(p)]
        s = s[:a_] + "const FILES = [\n" + ",\n".join('  "%s"' % p for p in behalten) + "\n" + s[b_:]
        if o.teil:
            s = re.sub(r'const VERSION = "([^"]*)";', lambda m: 'const VERSION = "%s-%s";' % (m.group(1), stand), s, count=1)
        open(sw, "w", encoding="utf-8").write(s)
        print("sw.js: %d von %d Dateien" % (len(behalten), len(eintraege)))

    # Manifest: in Teil-Repos dieselbe App wie im Haupt-Repo
    if o.teil:
        mf = os.path.join(o.out, "manifest.webmanifest")
        if os.path.exists(mf):
            m = json.load(open(mf, encoding="utf-8"))
            m["id"] = m["start_url"] = "/%s/" % haupt_name
            m["scope"] = "/%s/" % haupt_name
            m["icons"] = [dict(i, src="/%s/%s" % (haupt_name, i["src"])) for i in m.get("icons", [])]
            json.dump(m, open(mf, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    open(os.path.join(o.out, ".nojekyll"), "w").close()
    with open(os.path.join(o.out, "stand.txt"), "w") as f:
        f.write(stand + "\n")

    groesse = 0
    for r, _, fs in os.walk(o.out):
        for fn in fs:
            groesse += os.path.getsize(os.path.join(r, fn))
    print("%s: %.0f MB, %d Weiterleitungen, Stand %s" % (name, groesse / 1e6, len(weiter), stand))
    if groesse > 950e6:
        sys.exit("FEHLER: Website größer als 950 MB – GitHub Pages erlaubt höchstens 1 GB.")


if __name__ == "__main__":
    main()
