"""Exercise the local progress, practice round, editor tools and mobile workspace in Chrome."""
import os
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from studio import ROOT, StaticFiles


def run(browser, base):
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base + "/studio/?day=2")
    element = page.locator
    expect(element("#title")).to_have_text("The chai card")
    element("#ask").click()
    expect(element("#coach-speech")).to_contain_text("shopping trip")
    element("#check").click()
    expect(element("#summary")).to_have_text("0 of 1 checks passed.")
    expect(element("#xp")).to_have_text("0 XP")
    element("#locate").click()
    element("#context").click()
    expect(element(".folded")).to_have_count(0)
    element("#search-toggle").click()
    element("#query").fill("Ginger chai for two")
    element("#query").press("Enter")
    expect(element("#find-count")).to_contain_text("Line ")
    element("#find-close").click()
    element("#font").click()
    expect(element("#font")).to_contain_text("16 px")
    element("#expand").click()
    expect(element(".output")).to_be_hidden()
    element("#expand").click()
    element("#device").click()
    expect(element("#device")).to_have_attribute("aria-pressed", "true")
    element("#device").click()
    element("#live").uncheck()
    element("#solution").click()
    expect(element("#reference")).to_be_visible()
    element("#close-solution").click()
    solution = (ROOT / "days/002-the-chai-card/index.html").read_text(encoding="utf-8")
    element(".CodeMirror").evaluate("(e, code) => e.CodeMirror.setValue(code)", solution)
    expect(element("#preview-state")).to_have_text("Edits to run")
    element("#live").check()
    expect(page.frame_locator("#screen iframe").locator(".lesson ol li")).to_have_count(3)
    for _ in range(2):
        element("#check").click()
        expect(element("#next")).to_be_visible()
        expect(element("#xp")).to_have_text("25 XP")
    expect(element("#streak")).to_have_text("1 day")
    for attempt in range(2):
        element("#practice").click()
        element("#drill-answers").get_by_role("button", name="<ul>", exact=True).click()
        expect(element("#drill-feedback")).to_contain_text("Try another")
        element("#drill-answers").get_by_role("button", name="<ol>", exact=True).click()
        element("#drill-next").click()
        element("#drill-answers").get_by_role("button", name='id="maker"', exact=True).click()
        expect(element("#drill-feedback")).to_contain_text("Round complete")
        element("#drill-next").click()
        expect(element("#xp")).to_have_text("35 XP")
    element("#path").click()
    expect(element("#map-stats")).to_contain_text("1 of 100 lessons")
    expect(element("#map-units a")).to_have_count(100)
    expect(element('#map-units a[aria-current]')).to_have_class("finished")
    element("#map").get_by_role("button", name="Close course map").click()
    page.reload()
    expect(element("#saved")).to_have_text("Draft restored")
    expect(element("#xp")).to_have_text("35 XP")
    expect(element("#font")).to_contain_text("16 px")
    page.goto(base)
    expect(element("#course-progress")).to_contain_text("1/100 lessons complete")
    expect(element('.card[data-day="2"] footer a').first).to_contain_text("Practice again")
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(base + "/studio/?day=2")
    expect(element(".brief")).to_be_visible()
    element("#locate").click()
    expect(element(".CodeMirror")).to_be_visible()
    element('#mobile-panes button[data-panel=output]').click()
    expect(element("#screen")).to_be_visible()
    element("#check").click()
    expect(element("#next")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                run(browser, f"http://127.0.0.1:{server.server_port}")
                print("Desktop, mobile, live preview, editor tools, XP, practice and map verified.")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
