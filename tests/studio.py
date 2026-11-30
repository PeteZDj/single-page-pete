"""Regression check for the lesson-specific starters and their behavior checks.

Install Playwright for Python and its Chromium browser, then run python tests/studio.py.
Optionally set CHROME_PATH to use an existing Chrome executable.
"""
import asyncio
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


async def verify(browser, base, folder, gate):
    day = int(folder.name.split("-")[0])
    async with gate:
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        try:
            await page.goto(f"{base}/studio/?day={day}&mode=exercise")
            await page.locator(".CodeMirror").wait_for()
            for finished in (False, True):
                if finished:
                    await page.locator(".CodeMirror").evaluate(
                        "(element, code) => element.CodeMirror.setValue(code)",
                        (folder / "index.html").read_text(encoding="utf-8"),
                    )
                await page.get_by_role("button", name="Run checks").click()
                await page.wait_for_function(
                    'document.querySelector("#summary").textContent.includes("checks passed")',
                    timeout=12000,
                )
                reports = await page.locator("#reports li").all_text_contents()
                passed = await page.locator("#next").is_visible()
                assert reports and passed == finished, (folder.name, finished, reports)
        finally:
            await page.close()


async def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                base = f"http://127.0.0.1:{server.server_port}"
                gate = asyncio.Semaphore(4)
                folders = sorted((ROOT / "days").iterdir())
                await asyncio.gather(*(verify(browser, base, folder, gate) for folder in folders))
                print(f"{len(folders)} starters and working solutions verified.")
            finally:
                await browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    asyncio.run(main())
