"""Check new-path interactions that are independent of the individual lesson content."""
import os
from datetime import datetime, timezone
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from studio import ROOT, StaticFiles


def verify(browser, base):
    context = browser.new_context(timezone_id="Africa/Nairobi", viewport={"width": 1420, "height": 920})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.clock.install(time=datetime(2026, 11, 30, 9, tzinfo=timezone.utc))
    page.goto(base + "/#projects")
    get = page.locator
    expect(get("#path-list li")).to_have_count(11)
    get("#thumb-style").select_option("art")
    expect(get("#path-list img").first).to_have_attribute("src", "days/001-petes-first-page/cover.png")
    get("#choose").click()
    page.get_by_role("button", name="Amara", exact=True).click()
    expect(get("#rail-name")).to_contain_text("Amara")
    page.get_by_role("button", name="Close coach").click()
    for attempt in range(3):
        if attempt == 2:
            page.clock.set_system_time(datetime(2026, 12, 1, 9, tzinfo=timezone.utc))
        get("#daily-start").click()
        titles = []
        for i in range(3):
            titles.append(get(".q-title").inner_text())
            for answer in get(".q-answers button").all():
                answer.click()
                if get(".q-next").is_visible():
                    break
            get(".q-next").click()
        assert len(set(titles)) == 3
        expect(get("#xp")).to_have_text("20" if attempt == 2 else "10")
    expect(get("#streak")).to_have_text("2")
    page.goto(base + "/build/?day=1")
    expect(get(".coach-orb")).to_have_attribute("aria-label", "Talk to Amara")
    cm = get(".CodeMirror")
    cm.click()
    page.keyboard.type("<di")
    expect(get(".CodeMirror-hints")).to_have_count(0)
    get("#autocomplete").check()
    cm.evaluate("e => {e.CodeMirror.setValue('');e.CodeMirror.focus();}")
    page.keyboard.type("<di")
    expect(get(".CodeMirror-hints")).to_be_visible()
    page.keyboard.press("Escape")
    get("#check").click()
    expect(get("#feedback")).to_have_class("incorrect")
    expect(get("#xp")).to_have_text("20 XP")
    page.clock.fast_forward(20_100)
    expect(get("#hint")).to_have_attribute("open", "")
    expect(get(".idle-line").first).to_be_visible()
    get("#divider").focus()
    page.keyboard.press("ArrowRight")
    expect(get("#divider")).to_have_attribute("aria-valuenow", "52")
    cm.evaluate("(e) => e.CodeMirror.setValue('<!DOCTYPE html>')")
    get("#check").click()
    expect(get("#xp")).to_have_text("25 XP")
    get("#next").click()
    get("#back-step").click()
    cm.evaluate("(e) => e.CodeMirror.setValue('wrong')")
    get("#check").click()
    expect(get("#feedback")).to_have_class("incorrect")
    cm.evaluate("(e) => e.CodeMirror.setValue('<!doctype html>')")
    get("#check").click()
    expect(get("#xp")).to_have_text("25 XP")
    page.reload()
    expect(get("#step-title")).to_have_text("Open the document")
    expect(get("#autocomplete")).to_be_checked()
    get("#outline-open").click()
    assert get("#step-list button:disabled").count() > 0
    page.get_by_role("button", name="Close outline").click()
    page.set_viewport_size({"width":390,"height":844})
    page.reload()
    expect(get("#source").locator("..").locator(".CodeMirror")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.goto(base + "/studio/?day=2")
    expect(get("#title")).to_have_text("The chai card")
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                verify(browser, f"http://127.0.0.1:{server.server_port}")
                print("Course path, companion choice, autocomplete, idle hint, resizing, daily rollover, XP, resume and mobile verified.")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
