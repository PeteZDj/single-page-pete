"""Exercise every guided step through the same editor and checker a learner uses."""
import asyncio
import os
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.async_api import async_playwright, expect

from studio import ROOT, StaticFiles


async def lesson(browser, base, day, sem):
    async with sem:
        page = await browser.new_page(viewport={"width": 1390, "height": 960})
        try:
            await page.goto(f"{base}/studio/?day={day}")
            await page.wait_for_url(f"**/build/?day={day}")
            await page.locator(".CodeMirror").wait_for()
            assert await page.locator("#source").input_value() == ""
            count = int((await page.locator("#step-number").inner_text()).split("/")[-1])
            for i in range(count):
                title = await page.locator("#step-title").inner_text()
                await page.locator("#check").click()
                await expect(page.locator("#feedback")).to_contain_text("Write the code")
                # Both projections identify the current edit, including its insertion point on a blank step.
                await page.locator('[data-view="file"]').click()
                await expect(page.locator("#file .insert-here")).to_have_count(1)
                await page.locator("#file-source").select_option("worked")
                await expect(page.locator("#file [data-current]").first).to_be_in_viewport()
                marked = "\n".join(await page.locator("#file [data-current]").all_text_contents())
                await page.locator("#file-source").select_option("draft")
                await page.locator('[data-view="preview"]').click()
                await page.locator("#example").click()
                example = await page.locator("#sample-code").text_content()
                await page.locator("#sample").get_by_role("button", name="Close example").click()
                assert "".join(marked.split()) == "".join(example.split()), (day, title, marked)
                set_code = page.locator(".CodeMirror")
                await set_code.evaluate("(e, s) => e.CodeMirror.setValue(s)", "/* unfinished */")
                await page.locator("#check").click()
                await expect(page.locator("#feedback")).to_have_class("incorrect", timeout=10000)
                await set_code.evaluate("(e, s) => e.CodeMirror.setValue(s)", example)
                if i:
                    await page.locator("#check").click()
                await page.wait_for_function("document.querySelector('#feedback').matches('.correct,.incorrect')")
                feedback = await page.locator("#feedback").inner_text()
                assert await page.locator("#next").is_visible(), (day, i+1, title, feedback)
                if i == 1:
                    await page.reload()
                    await expect(page.locator("#step-number")).to_contain_text("03")
                else:
                    await page.locator("#next").click()
            await expect(page.locator("#finish")).to_be_visible()
            await expect(page.locator("#xp")).to_have_text(f"{count*5+25} XP")
            await page.locator("#review").click()
            await page.locator('[data-view="file"]').click()
            html = await page.locator("#file").text_content()
            assert html.startswith("<!doctype html>") and "<h1>" in html
            assert await page.locator("#next").is_visible()
            return count
        finally:
            await page.close()


async def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                gate = asyncio.Semaphore(3)
                results = await asyncio.gather(*(lesson(browser, f"http://127.0.0.1:{server.server_port}", day, gate)
                                             for day in [1, *range(10, 101, 10)]), return_exceptions=True)
                errors = [str(r) for r in results if isinstance(r, BaseException)]
                if errors:
                    raise AssertionError(errors)
                print(f"{len(results)} complete builds, {sum(results)} step checks verified.")
            finally:
                await browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    asyncio.run(main())
