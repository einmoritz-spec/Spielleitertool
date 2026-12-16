#!/usr/bin/env python3
"""Screenshots der Entwürfe: shot.py datei.html ausgabe.jpg [breite höhe] [full] [js]"""
import sys, asyncio, os
from playwright.async_api import async_playwright
async def main():
    f, out = sys.argv[1], sys.argv[2]
    w = int(sys.argv[3]) if len(sys.argv) > 3 else 1440; h = int(sys.argv[4]) if len(sys.argv) > 4 else 900
    full = len(sys.argv) > 5 and sys.argv[5] == "full"; js = sys.argv[6] if len(sys.argv) > 6 else ""
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": w, "height": h})
        err = []; pg.on("pageerror", lambda e: err.append(str(e)))
        await pg.goto("file://" + os.path.abspath(f)); await pg.wait_for_timeout(900)
        if js: await pg.evaluate(js); await pg.wait_for_timeout(500)
        await pg.screenshot(path=out, full_page=full, type="jpeg", quality=88)
        if err: print("FEHLER", err)
        await b.close()
asyncio.run(main())
