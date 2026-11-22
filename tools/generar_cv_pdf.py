"""Genera assets/cv-marcos-heredia.pdf a partir de cv.html (que lee data.js).

Uso (con la web servida en local, p. ej. `python -m http.server 8765`):
    pip install playwright && playwright install chromium
    python tools/generar_cv_pdf.py [http://localhost:8765]
"""
import sys, asyncio, pathlib
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "cv-marcos-heredia.pdf"

async def main():
    async with async_playwright() as p:
        try:
            browser = await p.chromium.launch(channel="msedge")
        except Exception:
            browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(f"{BASE}/cv.html", wait_until="networkidle")
        await page.evaluate("document.fonts.ready")
        await page.wait_for_timeout(500)
        await page.emulate_media(media="print")
        await page.pdf(path=str(OUT), format="A4", print_background=True, margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        await browser.close()
    print("PDF generado:", OUT)

asyncio.run(main())
