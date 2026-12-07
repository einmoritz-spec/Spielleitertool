#!/usr/bin/env python3
"""Daggerheart – Entwürfe fotografieren (sauber + erklärt), 1440 breit, ganze Seite.
python3 shoot.py [m1-… …]"""
import sys, glob, os, asyncio
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = f'{HERE}/src'; OUT = HERE
names = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(f'{SRC}/m*.html'))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        for n in names:
            pg = await b.new_page(viewport={'width': 1440, 'height': 900})
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(f'file://{SRC}/{n}.html'); await pg.wait_for_timeout(900)
            await pg.evaluate("document.body.classList.add('sauber')")
            await pg.screenshot(path=f'{OUT}/{n}.jpg', type='jpeg', quality=86, full_page=True)
            await pg.evaluate("document.body.classList.remove('sauber')")
            await pg.screenshot(path=f'{OUT}/{n}-erklaert.jpg', type='jpeg', quality=86, full_page=True)
            await pg.close(); print(n, errs or "")
        await b.close()
asyncio.run(main())
