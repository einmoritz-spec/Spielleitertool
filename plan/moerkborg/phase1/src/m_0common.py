def label(r, on=False):
    x, y, w, h = r["kopf"]; rechts = x > 900
    lx = (x + w) if rechts else x
    return f'<span class="lb{" r" if rechts else ""}{" on" if on else ""}" style="left:{lx/1190.55*100:.2f}%;top:{y/724*100:.2f}%;min-width:{w/1190.55*100:.2f}%">{r["t"]}</span>'

import json, re
src = open(os.path.join(D, "vaults.js")).read()
def md2(s): return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", re.sub(r"\*\*\*(.+?)\*\*\*", r"<b><i>\1</i></b>", s))
# Räume aus vaults.js lesen (einfacher Parser)
import subprocess
data = json.loads(subprocess.check_output(["node", "-e", src + ";process.stdout.write(JSON.stringify(V))"]))
