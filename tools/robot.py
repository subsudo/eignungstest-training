"""Automatischer Klicktest: spielt alle Aufgabentypen (Stufe 1 und 3) und eine Testsimulation durch.
Prüft Computer (1280 px) und Handy (375 px) inkl. horizontalem Überlauf und Home-Bildschirm-Hinweis.
Aufruf: python3 tools/robot.py   (braucht: pip install playwright && playwright install chromium)
Screenshots landen in tools/out/. Am Ende muss ERRORS [] stehen."""
import asyncio
import pathlib
import random
import re
import subprocess
import sys
import time
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'tools' / 'out'
OUT.mkdir(exist_ok=True)

TYPES = [
    'Terminplanung',
    'Unternehmensgeschichte',
    'Zahlenreihen vergleichen',
    'Koordinaten eingeben',
    'Farbkombination',
    'Zeichenkombination',
    'Schätzaufgaben',
    'Rechnen',
    'Verbale Analogien',
    'Figurale Analogien',
    'Numerische Verarbeitung',
    'Räumliches Sehen',
]


async def check_overflow(p, label, errs):
    ov = await p.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1')
    if ov:
        w = await p.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
        errs.append(f'OVERFLOW {label}: {w[0]} > {w[1]}')


async def step(p):
    if await p.locator('.feedback button').count():
        await p.locator('.feedback button').click()
        return
    if await p.locator('.tp-cal').count():
        total = await p.locator('.tp-item').count()
        for _attempt in range(8):
            for _ in range(total + 2):
                done_btn = p.locator('.ui .btn.primary')
                if not await done_btn.is_disabled():
                    await done_btn.click()
                    return
                before = await p.locator('.tp-item.set').count()
                slots = await p.locator('button.tp-slot').all()
                random.shuffle(slots)
                for sl in slots:
                    try:
                        await sl.click(timeout=200)
                    except Exception:
                        continue
                    if await p.locator('.tp-item.set').count() > before:
                        break
            if not await p.locator('.ui .btn.primary').is_disabled():
                await p.locator('.ui .btn.primary').click()
                return
            for clr in await p.locator('.tp-clear').all():
                try:
                    await clr.click(timeout=200)
                except Exception:
                    pass
        return
    if await p.locator('.vd-ui').count():
        sels = await p.locator('.vd-select').all()
        for idx, sel in enumerate(sels):
            await sel.select_option(index=idx + 1)
        for grp in await p.locator('.vd-choices').all():
            await grp.locator('.choice').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    if await p.locator('.answer-line input').count():
        await p.fill('.answer-line input', '5')
        await p.press('.answer-line input', 'Enter')
        return
    if await p.locator('.zr-row').count():
        for b in await p.locator('.zr-row .choice:first-child').all():
            await b.click()
        await p.locator('.ui .btn.primary').click()
        return
    if await p.locator('.order-pool .choice').count():
        while await p.locator('.order-pool .choice').count():
            await p.locator('.order-pool .choice').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    if await p.locator('.dots button.dot').count():
        for b in await p.locator('.dots button.dot').all():
            await b.click()
        await p.locator('.ui .btn.primary').click()
        return
    if await p.locator('.numpad button').count():
        await p.locator('.numpad button').first.click()
        return
    if await p.locator('.dir-btn').count():
        await p.locator('.dir-btn').first.click()
        return
    if await p.locator('.choices .choice').count():
        await p.locator('.choices .choice').first.click()
        return
    await p.wait_for_timeout(250)


async def launch_browser(pw):
    try:
        return await pw.chromium.launch()
    except Exception:
        for ch in ('msedge', 'chrome'):
            try:
                return await pw.chromium.launch(channel=ch)
            except Exception:
                pass
        raise


async def main():
    srv = subprocess.Popen(
        [sys.executable, '-m', 'http.server', '8765'],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(1)
    try:
        async with async_playwright() as pw:
            b = await launch_browser(pw)
            errs = []

            # Desktop (1280 px)
            p = await b.new_page(viewport={'width': 1280, 'height': 900})
            p.set_default_timeout(3000)
            p.on('pageerror', lambda e: errs.append(str(e)))
            p.on('console', lambda m: m.type == 'error' and errs.append(m.text))

            await p.goto('http://localhost:8765/index.html')
            await p.wait_for_load_state('networkidle')
            if await p.locator('.tip').count():
                errs.append('UNEXPECTED desktop install hint on index.html')
            await check_overflow(p, 'desktop-start', errs)
            await p.screenshot(path=str(OUT / '00_start_1280.png'), full_page=True)

            await p.click('text=Fachfrau / Fachmann Gesundheit EFZ')
            await p.wait_for_load_state('networkidle')
            accent = await p.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()')
            if accent != '#00a86b':
                errs.append(f'ACCENT mismatch: {accent}')
            await check_overflow(p, 'desktop-home', errs)
            await p.screenshot(path=str(OUT / '01_home_1280.png'), full_page=True)

            for lvl in ['Stufe 1', 'Stufe 3']:
                for i, t in enumerate(TYPES):
                    await p.click('#nav-home')
                    await p.click('text=Gezielt üben')
                    if i == 0 and lvl == 'Stufe 1':
                        await check_overflow(p, 'desktop-menu', errs)
                        await p.screenshot(path=str(OUT / '02_menu_1280.png'), full_page=True)
                    await p.locator('.catalog .row .t', has_text=re.compile(f'^{re.escape(t)}$')).first.click()
                    if i == 0 and lvl == 'Stufe 1':
                        await p.screenshot(path=str(OUT / '03_setup_1280.png'), full_page=True)
                    await p.locator('.seg button', has_text=lvl).click()
                    await p.click("text=Los geht's")
                    shot = False
                    for _ in range(400):
                        if await p.locator('.kicker', has_text='Geschafft').count():
                            break
                        if not shot and lvl == 'Stufe 3' and (await p.locator('.feedback').count()):
                            await p.screenshot(path=str(OUT / f'fb_{i}.png'), full_page=True)
                            shot = True
                        try:
                            await step(p)
                        except Exception:
                            pass
                    else:
                        errs.append('TIMEOUT ' + t + ' ' + lvl)
                    score = (await p.locator('.score .n').inner_text()) + ' %' if await p.locator('.score .n').count() else ''
                    print(lvl, t, 'ok', score, flush=True)

            # Testsimulation
            await p.click('#nav-home')
            await p.click('text=Test simulieren')
            await p.screenshot(path=str(OUT / '04_test_intro_1280.png'), full_page=True)
            await p.click('text=Test starten')
            for _ in range(3000):
                if await p.locator('.kicker', has_text='Auswertung deiner Testsimulation').count():
                    break
                if await p.locator('button:text-is("Start")').count():
                    await p.click('button:text-is("Start")')
                    continue
                try:
                    await step(p)
                except Exception:
                    pass
            await check_overflow(p, 'desktop-result', errs)
            await p.screenshot(path=str(OUT / '99_result_1280.png'), full_page=True)
            print('result', (await p.locator('.score .n').inner_text()) + ' %')

            # Startseite mit gespeicherter Simulation
            await p.click('#nav-home')
            await check_overflow(p, 'desktop-home-data', errs)
            await p.screenshot(path=str(OUT / '01b_home_data_1280.png'), full_page=True)
            hist_json = await p.evaluate('localStorage.getItem("et-fage-verlauf")')

            # Handy (375 px) mit iPhone User-Agent
            ctx_m = await b.new_context(
                viewport={'width': 375, 'height': 812},
                user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
                has_touch=True,
                is_mobile=True,
            )
            pm = await ctx_m.new_page()
            pm.set_default_timeout(3000)
            pm.on('pageerror', lambda e: errs.append('MOBILE ' + str(e)))
            pm.on('console', lambda m: m.type == 'error' and errs.append('MOBILE ' + m.text))

            await pm.goto('http://localhost:8765/index.html')
            await pm.wait_for_load_state('networkidle')
            if not await pm.locator('.tip').count():
                errs.append('MISSING iOS install hint on index.html')
            await check_overflow(pm, 'mobile-start', errs)
            await pm.screenshot(path=str(OUT / '00_start_375.png'), full_page=True)

            await pm.click('text=Fachfrau / Fachmann Gesundheit EFZ')
            await pm.wait_for_load_state('networkidle')
            if not await pm.locator('.tip').count():
                errs.append('MISSING iOS install hint on fage/index.html')
            await check_overflow(pm, 'mobile-home', errs)
            await pm.screenshot(path=str(OUT / '01_home_375.png'), full_page=True)

            await pm.click('text=Gezielt üben')
            await check_overflow(pm, 'mobile-menu', errs)
            await pm.screenshot(path=str(OUT / '02_menu_375.png'), full_page=True)

            await pm.locator('.catalog .row', has_text='Zahlenreihen vergleichen').first.click()
            await check_overflow(pm, 'mobile-setup', errs)
            await pm.screenshot(path=str(OUT / '03_setup_375.png'), full_page=True)

            await pm.locator('.seg button', has_text='Stufe 3').click()
            await pm.click("text=Los geht's")
            await check_overflow(pm, 'mobile-task-zr', errs)
            await pm.screenshot(path=str(OUT / '05_task_zr_375.png'), full_page=True)

            # Neue Phase-3- und Phase-4-Typen auf 375 px prüfen
            for slug, label in [
                ('terminplanung', 'Terminplanung'),
                ('unternehmen', 'Unternehmensgeschichte'),
                ('verbale', 'Verbale Analogien'),
                ('figurale', 'Figurale Analogien'),
                ('raeumlich', 'Räumliches Sehen'),
            ]:
                await pm.click('#nav-practice')
                await pm.locator('.catalog .row .t', has_text=re.compile(f'^{re.escape(label)}$')).first.click()
                await pm.locator('.seg button', has_text='Stufe 2').click()
                await pm.click("text=Los geht's")
                await check_overflow(pm, f'mobile-task-{slug}', errs)
                await pm.screenshot(path=str(OUT / f'06_task_{slug}_375.png'), full_page=True)

            # Home mit gespeicherter Simulation auf 375 px
            if hist_json:
                await pm.evaluate('(v) => localStorage.setItem("et-fage-verlauf", v)', hist_json)
            await pm.goto('http://localhost:8765/fage/index.html')
            await pm.wait_for_load_state('networkidle')
            await check_overflow(pm, 'mobile-home-data', errs)
            await pm.screenshot(path=str(OUT / '01b_home_data_375.png'), full_page=True)

            await pm.click('text=Letzte Auswertung ansehen')
            await check_overflow(pm, 'mobile-result', errs)
            await pm.screenshot(path=str(OUT / '99_result_375.png'), full_page=True)

            print('ERRORS', errs)
            await b.close()
    finally:
        srv.kill()


if __name__ == '__main__':
    asyncio.run(main())
