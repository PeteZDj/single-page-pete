"""Exercise real drafts, submissions, formatting and navigation on a disposable origin."""
import os
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from studio import ROOT, StaticFiles


def verify(browser, base):
    page = browser.new_page(viewport={"width": 1410, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    get = page.locator
    page.goto(base + "/#projects")
    page.get_by_role("link", name="Websites", exact=True).click()
    expect(get(".website-card")).to_have_count(11)
    expect(get("#website-shortcuts a")).to_have_count(11)
    for link in get(".website-card").all():
        assert page.request.get(base + "/" + link.get_attribute("href")).ok
    get("#website-shortcuts a").last.click()
    expect(get("h1")).to_have_text("Math Bomb")
    page.go_back()
    expect(get("#websites")).to_be_visible()
    page.get_by_role("link", name="Challenges", exact=True).click()
    expect(get("#challenge-list li")).to_have_count(11)
    get("#challenge-list a").first.click()
    cm = get(".CodeMirror")
    set_code = lambda code: cm.evaluate("(e,s)=>e.CodeMirror.setValue(s)", code)
    code_text = lambda: cm.evaluate("e=>e.CodeMirror.getValue()")
    for day in [1, *range(10, 101, 10)]:
        page.goto(f"{base}/challenges/?day={day}")
        expect(cm).to_be_visible()
        get("#run").click()
        expect(get("#verdict")).to_contain_text("Review the failed requirements", timeout=18000)
        get("[data-pane=history]").click()
        expect(get("#attempts")).to_contain_text("Your first submission")
        if day == 1:
            get("#submit").click()
            expect(get("#verdict")).to_contain_text("Needs work.")
        solution = next((ROOT / "days").glob(f"{day:03}-*/index.html")).read_text(encoding="utf-8")
        set_code(solution)
        get("#run").click()
        expect(get("#run")).to_be_enabled(timeout=18000)
        assert "3 of 3 passed" in get("#verdict").inner_text(), (day, get("#results").inner_text())
        get("#submit").click()
        expect(get("#verdict")).to_contain_text("Accepted! 3 of 3 passed. +15 XP.")
        if day == 1:
            get("#submit").click()
            expect(get("#verdict")).to_have_text("Accepted! 3 of 3 passed. Submission saved.")
            page.reload()
            get("[data-pane=history]").click()
            expect(get("#attempts details")).to_have_count(3)
            assert get("#attempts pre").first.text_content() == solution
            get("[data-pane=preview]").click()
            expect(page.frame_locator("#preview iframe").locator("#maker")).to_be_visible()
    page.goto(base + "/#challenges")
    expect(get("#solved-count")).to_have_text("11 of 11 solved")
    expect(get("#xp")).to_have_text("165")
    page.goto(base + "/build/?day=10")
    cm.click()
    page.keyboard.type("<!doctype htm")
    expect(get("#xp")).to_have_text("165 XP")
    page.keyboard.type("l>")
    expect(get("#xp")).to_have_text("170 XP")
    expect(get("#preview-message")).to_have_text("HTML document recognized")
    get("#doctype-next").click()
    expect(get("#step-title")).to_have_text("Open the document")

    page.goto(base + "/challenges/?day=10")
    raw = '<main><style>p{color:#2468ac}</style><script>function f(){return [[1]]}</script><p>Hello</p></main>'
    set_code(raw)
    get("#format").click()
    expect(get("#saved")).to_have_text("Formatted with Prettier")
    assert "color: #2468ac;" in code_text() and "return [[1]];" in code_text()
    expect(get(".spp-pair-1").first).to_be_visible()
    expect(get(".spp-color-literal").first).to_be_visible()
    cm.evaluate("e=>e.CodeMirror.undo()")
    assert code_text() == raw
    cm.evaluate("e=>e.CodeMirror.focus()")
    page.keyboard.press("Shift+Alt+f")
    expect(get("#saved")).to_have_text("Formatted with Prettier")
    for mode, raw, expected in [
        ("css", "p{color:#abc}", "color: #abc;"),
        ("javascript", "let values=[1,2]", "let values = [1, 2];"),
    ]:
        cm.evaluate("(e,m)=>e.CodeMirror.setOption('mode',m)", mode)
        set_code(raw)
        get("#format").click()
        expect(get("#saved")).to_have_text("Formatted with Prettier")
        assert expected in code_text()
    set_code("const = ;")
    get("#format").click()
    expect(get("#saved")).to_contain_text("Couldn’t format")
    assert code_text() == "const = ;"
    # An in-flight submission cannot award credit to a revision that has since changed.
    get("#submit").click()
    set_code("new revision")
    expect(get("#run")).to_be_enabled(timeout=12000)
    expect(get("#verdict")).to_contain_text("Code changed")
    get("[data-pane=history]").click()
    expect(get("#attempts details")).to_have_count(1)
    page.set_viewport_size({"width": 390, "height": 844})
    for path in ["/challenges/?day=10", "/#challenges", "/#websites"]:
        page.goto(base + path)
        expect(get("#title" if path.startswith("/challenges") else path[1:])).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), path
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                verify(browser, f"http://127.0.0.1:{server.server_port}")
                print("11 starters, 11 accepted submissions, XP, history, doctype typing, Prettier, pair colors and navigation verified.")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
