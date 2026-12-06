import asyncio, sys, re
from playwright.async_api import async_playwright
async def main(items):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for svg,out,scale in items:
            s=open(svg).read(); m=re.search(r'width="([\d.]+)(pt)?" height="([\d.]+)',s); w,h=float(m.group(1)),float(m.group(3))
            pg=await b.new_page(viewport={'width':int(w),'height':int(h)},device_scale_factor=scale)
            await pg.set_content(f'<html><body style="margin:0;background:transparent">{s}</body></html>')
            await pg.screenshot(path=out,omit_background=True,full_page=False); await pg.close()
        await b.close()
args=sys.argv[1:]; items=[(args[i],args[i+1],float(args[i+2])) for i in range(0,len(args),3)]
asyncio.run(main(items))
