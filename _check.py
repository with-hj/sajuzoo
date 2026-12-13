import asyncio, sys, re, json, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path('/workspace/work/sajuzoo')
OUT = pathlib.Path('/workspace/downloads')
OUT.mkdir(exist_ok=True)

JARGON = ['원국', '년지', '월지', '일지', '시지', '삼형', '천간', '육합', '자형', '천을귀인', '—']

async def main():
    logs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width':390,'height':844}, device_scale_factor=2)
        pg.on('console', lambda m: logs.append((m.type, m.text)))
        pg.on('pageerror', lambda e: logs.append(('pageerror', str(e))))
        await pg.goto('file://' + str(ROOT/'index.html') + '?preview=1')
        await pg.wait_for_timeout(1200)
        await pg.screenshot(path=str(OUT/'sz-gate.png'), full_page=False)

        # gate text checks
        txt = await pg.inner_text('body')
        print('GATE has picked box:', await pg.locator('#picked').count())
        print('GATE ticket0 sub:', await pg.locator('.theme').first.locator('.tk-s').inner_text())
        print('GATE spouse price:', await pg.locator('[data-menu=spouse] .tk-price').inner_text())

        # fill form
        await pg.fill('#f-name', '효진')
        await pg.select_option('#f-year', '1990')
        await pg.select_option('#f-month', '1')
        await pg.select_option('#f-day', '10')
        await pg.select_option('#f-hour', '4')
        await pg.click('#btnGo')
        await pg.wait_for_selector('#result:not([hidden])', timeout=8000)
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path=str(OUT/'sz-result.png'), full_page=True)
        rt = await pg.inner_text('#result')
        print('RESULT length', len(rt))
        for w in JARGON:
            if w in rt:
                idx = rt.find(w)
                print('  !! result contains', w, '->', rt[max(0,idx-30):idx+30].replace('\n',' '))
        print('--- hook lines ---')
        print(await pg.inner_text('.hook'))

        # menus
        ids = await pg.eval_on_selector_all('.menu-card', 'els=>els.map(e=>e.dataset.id)')
        print('menus:', ids)
        for mid in ids:
            await pg.click('#menu-' + mid)
            await pg.wait_for_timeout(500)
            if mid == 'habsa':
                await pg.screenshot(path=str(OUT/'sz-form-habsa.png'), full_page=False)
                await pg.fill('#p-name', '기성')
                await pg.fill('#p-year', '1988')
                await pg.fill('#p-month', '5')
                await pg.fill('#p-day', '3')
                print('  habsa p-hour exists:', await pg.locator('#p-hour').count())
                await pg.select_option('#p-hour', '6')
                await pg.click('#p-go')
                await pg.wait_for_timeout(600)
            st = await pg.inner_text('#sheet')
            bad = [w for w in JARGON if w in st]
            print(f'[{mid}] len={len(st)} bad={bad}')
            if bad:
                for w in bad:
                    i = st.find(w)
                    print('    ', w, '->', st[max(0,i-40):i+40].replace('\n',' '))
            await pg.screenshot(path=str(OUT/f'sz-menu-{mid}.png'), full_page=False)
            # price badge on sheet
            print('   price:', await pg.locator('.sheet-price').inner_text())
            await pg.click('#sheetClose')
            await pg.wait_for_timeout(300)
        # console errors
        errs = [l for l in logs if l[0] in ('error','pageerror')]
        print('console errors:', len(errs))
        for e in errs[:10]:
            print('   ', e)
        await b.close()

asyncio.run(main())
