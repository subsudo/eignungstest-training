"""Automatischer Klicktest (Atelier-Design):
- Prüft Einstiegsseite, alle 21 KV-Aufgabentypen (Stufe 1 & 3) und die komplette 23-teilige KV-Testsimulation
- Prüft Merkfähigkeit mit Pause (Countdown, überspringen, Abfrage einzeln)
- Prüft FaGe-Startseite (24 Typen) und die 7 FaGe-spezifischen Typen
- Prüft Computer (1280 px) und Handy (375 px, iPhone-UA inkl. Home-Bildschirm-Hinweis & Überlauf)
Aufruf: python3 tools/robot.py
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

KV_TYPES = [
    'Piktogramme merken',
    'Text merken',
    'Rechtschreibung',
    'Grammatik',
    'Textverständnis',
    'Wortschatz',
    'Grammatik (Englisch)',
    'Kommunizieren (Englisch)',
    'Wortschatz (Englisch)',
    'Terminplanung',
    'Grammatik (Französisch)',
    'Kommunizieren (Französisch)',
    'Wortschatz (Französisch)',
    'Unternehmensgeschichte',
    'Schätzaufgaben',
    'Rechnen',
    'Verbale Analogien',
    'Figurale Analogien',
    'Diagramme und IT-Grundlagen',
    'Zahlenreihen vergleichen',
    'Koordinaten eingeben',
]

FAGE_EXTRA = [
    'Formulieren',
    'Farbkombination',
    'Zeichenkombination',
    'Grundwissen Naturwissenschaften',
    'Numerische Verarbeitung',
    'Fotos zusammensetzen',
    'Räumliches Sehen',
]


async def check_overflow(p, label, errs):
    ov = await p.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1')
    if ov:
        w = await p.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
        errs.append(f'OVERFLOW {label}: {w[0]} > {w[1]}')


async def step(p):
    # Rückmeldung weiterklicken
    if await p.locator('.feedback button').count():
        await p.locator('.feedback button').click()
        return
    # Merkfähigkeit Abfrage: ein Piktogramm nach dem anderen
    if await p.locator('.pic-single').count():
        await p.locator('.pic-single .pic-yn button').first.click()
        return
    # Rechtschreibung: Zeile für Zeile
    if await p.locator('.rs-current').count():
        await p.locator('.ok-toggle').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Merkfähigkeit: Einpräge-Phase («Fertig eingeprägt» oder «Weiter»)
    if await p.locator('.pic-grid').count() and not await p.locator('.pic-yn').count():
        await p.locator('.ui .btn.primary').click()
        return
    if await p.locator('.pic-yn').count():
        for grp in await p.locator('.pic-yn').all():
            await grp.locator('button').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Formulieren Kurztext (.form-select)
    if await p.locator('.form-select').count():
        for sel in await p.locator('.form-select').all():
            await sel.select_option(index=1)
        await p.locator('.ui .btn.primary').click()
        return
    # Fotos zusammensetzen (.foto-ui)
    if await p.locator('.foto-ui').count():
        while await p.locator('.foto-cell.empty').count():
            await p.locator('.foto-cell.empty').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Merkfähigkeit Text Einprägen (reading-box ohne choices)
    if await p.locator('.reading-box').count() and not await p.locator('.choice').count():
        await p.locator('.ui .btn.primary').click()
        return
    # Rechtschreibung / Grammatik (.lang-list)
    if await p.locator('.lang-list').count():
        for b in await p.locator('.ok-toggle').all():
            await b.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Terminplanung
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
                        await sl.click(timeout=180)
                    except Exception:
                        continue
                    if await p.locator('.tp-item.set').count() > before:
                        break
            if not await p.locator('.ui .btn.primary').is_disabled():
                await p.locator('.ui .btn.primary').click()
                return
            for clr in await p.locator('.tp-clear').all():
                try:
                    await clr.click(timeout=180)
                except Exception:
                    pass
        return
    # Unternehmensgeschichte oder Merkfähigkeit Text Abfrage (.vd-q Blöcke)
    if await p.locator('.vd-q').count():
        sels = await p.locator('.vd-select').all()
        for idx, sel in enumerate(sels):
            await sel.select_option(index=idx + 1)
        for grp in await p.locator('.vd-choices').all():
            await grp.locator('.choice').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Mehrfachauswahl (Textverständnis / Digitale Kompetenzen)
    if await p.locator('.multi-opt').count():
        await p.locator('.choices .choice').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Eingabefeld (Rechnen)
    if await p.locator('.answer-line input').count():
        await p.fill('.answer-line input', '5')
        await p.press('.answer-line input', 'Enter')
        return
    # Zahlenreihen
    if await p.locator('.zr-row').count():
        for b in await p.locator('.zr-row .choice:first-child').all():
            await b.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Ordnen (Rechnen)
    if await p.locator('.order-pool .choice').count():
        while await p.locator('.order-pool .choice').count():
            await p.locator('.order-pool .choice').first.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Farbkreise
    if await p.locator('.dots button.dot').count():
        for b in await p.locator('.dots button.dot').all():
            await b.click()
        await p.locator('.ui .btn.primary').click()
        return
    # Numpad (Koordinaten / Numerisch)
    if await p.locator('.numpad button').count():
        await p.locator('.numpad button').first.click()
        return
    # Räumliches Sehen
    if await p.locator('.dir-btn').count():
        await p.locator('.dir-btn').first.click()
        return
    # Einfachauswahl
    if await p.locator('.choices .choice').count():
        await p.locator('.choices .choice').first.click()
        return
    await p.wait_for_timeout(200)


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


async def play_type(p, label, lvl, errs, shot_name=None):
    await p.click('#nav-home')
    await p.locator('.task-card .task-title', has_text=re.compile(f'^{re.escape(label)}$')).first.click()
    await p.locator('.seg button', has_text=lvl).click()
    await p.click("text=Los geht's")
    shot = False
    for _ in range(400):
        if await p.locator('.kicker', has_text='Geschafft').count():
            break
        if shot_name and not shot and await p.locator('.feedback').count():
            await p.screenshot(path=str(OUT / shot_name), full_page=True)
            shot = True
        try:
            await step(p)
        except Exception:
            pass
    else:
        errs.append(f'TIMEOUT {label} {lvl}')
    sc = await p.locator('.score-hero .n').inner_text() if await p.locator('.score-hero .n').count() else ''
    print(f'{lvl} {label} ok {sc}', flush=True)


async def main():
    srv = subprocess.Popen(
        [sys.executable, '-m', 'http.server', '8768'],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(0.8)
    try:
        async with async_playwright() as pw:
            b = await launch_browser(pw)
            errs = []

            # 1. Desktop (1280 px): Startseite + alle 21 KV-Typen + KV-Simulation
            p = await b.new_page(viewport={'width': 1280, 'height': 900})
            p.set_default_timeout(3000)
            p.on('pageerror', lambda e: errs.append('PAGE ' + str(e)))
            p.on('console', lambda m: m.type == 'error' and errs.append('CONSOLE ' + m.text))

            await p.goto('http://localhost:8768/index.html')
            await p.wait_for_load_state('networkidle')
            if await p.locator('.tip').count():
                errs.append('UNEXPECTED desktop install hint')
            await check_overflow(p, 'desktop-start', errs)
            await p.screenshot(path=str(OUT / 'at_00_start_1280.png'), full_page=True)

            await p.click('text=Kauffrau / Kaufmann EFZ')
            await p.wait_for_load_state('networkidle')
            acc = await p.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()')
            if acc != '#2553d6':
                errs.append(f'KV accent mismatch: {acc}')
            kv_cards = await p.locator('.task-card').count()
            if kv_cards != 21:
                errs.append(f'Expected 21 KV cards, got {kv_cards}')
            await check_overflow(p, 'desktop-kv-home', errs)
            await p.screenshot(path=str(OUT / 'at_01_kv_home_1280.png'), full_page=True)

            # Alle 21 KV-Typen auf Stufe 1 und Stufe 3 testen
            shots = {
                'Rechtschreibung': 'at_fb_rs.png',
                'Grammatik': 'at_fb_gram.png',
                'Textverständnis': 'at_fb_text.png',
                'Kommunizieren (Englisch)': 'at_fb_en_chat.png',
                'Wortschatz (Französisch)': 'at_fb_fr_wort.png',
                'Diagramme und IT-Grundlagen': 'at_fb_digital.png',
                'Piktogramme merken': 'at_fb_merk_pic.png',
                'Text merken': 'at_fb_merk_txt.png',
            }
            for lvl in ['Stufe 1', 'Stufe 3']:
                for t in KV_TYPES:
                    sn = shots.get(t) if lvl == 'Stufe 3' else None
                    await play_type(p, t, lvl, errs, shot_name=sn)

            # Merkfähigkeit mit eingestellter Pause (10 Min.): Countdown erscheint, überspringen, Abfrage folgt
            await p.click('#nav-home')
            await p.locator('.task-card .task-title', has_text=re.compile('^Piktogramme merken$')).first.click()
            await p.locator('.seg button', has_text='10 Min.').click()
            await p.screenshot(path=str(OUT / 'at_merk_setup_1280.png'), full_page=True)
            await p.click("text=Los geht's")
            await p.locator('.ui .btn.primary', has_text='Fertig eingeprägt').click()
            await p.wait_for_selector('.pause-clock')
            clock = await p.locator('.pause-clock').inner_text()
            if not clock.startswith(('10:00', '9:5')):
                errs.append(f'Pause clock unexpected: {clock}')
            await p.screenshot(path=str(OUT / 'at_merk_pause_1280.png'), full_page=True)
            await p.click('text=Pause überspringen')
            await p.wait_for_selector('.pic-single')
            await p.screenshot(path=str(OUT / 'at_merk_single_1280.png'), full_page=True)

            # Komplette 23-teilige KV-Testsimulation (inkl. Merkfähigkeit Lernteil -> Abfrage)
            await p.click('#nav-sim')
            await p.screenshot(path=str(OUT / 'at_02_kv_sim_intro_1280.png'), full_page=True)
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
            else:
                errs.append('TIMEOUT KV simulation')
            await check_overflow(p, 'desktop-kv-result', errs)
            await p.screenshot(path=str(OUT / 'at_99_kv_result_1280.png'), full_page=True)
            print('KV SIM RESULT', await p.locator('.score-hero .n').inner_text(), flush=True)

            await p.click('#nav-home')
            await p.screenshot(path=str(OUT / 'at_01b_kv_home_data_1280.png'), full_page=True)
            hist_json = await p.evaluate('localStorage.getItem("et-kv-verlauf")')

            # 2. FaGe-Prüfung (alle 24 aktiven Typen + alle 7 FaGe-exklusiven Typen)
            await p.goto('http://localhost:8768/fage/index.html')
            await p.wait_for_load_state('networkidle')
            fage_acc = await p.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()')
            if fage_acc != '#0b875b':
                errs.append(f'FaGe accent mismatch: {fage_acc}')
            fage_cards = await p.locator('.task-card').count()
            if fage_cards != 24:
                errs.append(f'Expected 24 FaGe cards, got {fage_cards}')
            await p.screenshot(path=str(OUT / 'at_03_fage_home_1280.png'), full_page=True)
            fage_shots = {
                'Formulieren': 'at_fb_form.png',
                'Grundwissen Naturwissenschaften': 'at_fb_nw.png',
                'Fotos zusammensetzen': 'at_fb_fotos.png',
            }
            for t in FAGE_EXTRA:
                await play_type(p, t, 'Stufe 2', errs, shot_name=fage_shots.get(t))

            # 3. Handy (375 px, iOS User-Agent)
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

            await pm.goto('http://localhost:8768/index.html')
            await pm.wait_for_load_state('networkidle')
            if not await pm.locator('.tip').count():
                errs.append('MISSING iOS install hint on index.html')
            await check_overflow(pm, 'mobile-start', errs)
            await pm.screenshot(path=str(OUT / 'at_00_start_375.png'), full_page=True)

            await pm.goto('http://localhost:8768/kv/index.html')
            await pm.wait_for_load_state('networkidle')
            if hist_json:
                await pm.evaluate('(v) => localStorage.setItem("et-kv-verlauf", v)', hist_json)
                await pm.reload()
                await pm.wait_for_load_state('networkidle')
            await check_overflow(pm, 'mobile-kv-home', errs)
            await pm.screenshot(path=str(OUT / 'at_01_kv_home_375.png'), full_page=True)

            for slug, label in [
                ('rs', 'Rechtschreibung'),
                ('digital', 'Diagramme und IT-Grundlagen'),
                ('fr_wort', 'Wortschatz (Französisch)'),
                ('merk_pic', 'Piktogramme merken'),
                ('fr_gram', 'Grammatik (Französisch)'),
                ('en_gram', 'Grammatik (Englisch)'),
            ]:
                await pm.click('#nav-home')
                await pm.locator('.task-card .task-title', has_text=re.compile(f'^{re.escape(label)}$')).first.click()
                await pm.click("text=Los geht's")
                await check_overflow(pm, f'mobile-{slug}', errs)
                await pm.screenshot(path=str(OUT / f'at_m_{slug}_375.png'), full_page=True)

            print('ERRORS', errs, flush=True)
            await b.close()
    finally:
        srv.kill()


if __name__ == '__main__':
    asyncio.run(main())
