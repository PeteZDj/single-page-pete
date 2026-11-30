"""Check personalized code help, full-file ownership and valid alternative answers."""
import os
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from studio import ROOT, StaticFiles


def verify(browser, base):
    page = browser.new_page(viewport={"width": 1350, "height": 900})
    get = page.locator
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto(base + "/build/?day=1&view=file")
    expect(get("#file")).to_be_visible()
    cm = get(".CodeMirror")
    def write(value):
        cm.evaluate("(e,s)=>e.CodeMirror.setValue(s)", value)
    def coach():
        get(".coach-orb").click()
    def show(name):
        coach()
        page.get_by_role("button", name=name).click()

    expect(get(".coach-orb img")).to_have_attribute("src", base + "/build/assets/milo.svg")
    coach()
    page.get_by_role("button", name="Amara", exact=True).click()
    expect(get(".coach-orb img")).to_have_attribute("src", base + "/build/assets/amara.svg")
    page.get_by_role("button", name="Find my code in the file").click()
    expect(get("#file .insert-here")).to_be_visible()
    write("<!doctype html>")
    get("#next").click()
    for value in ["<html lang=en></html>", "<head></head>"]:
        write(value)
        get("#check").click()
        get("#next").click()
    write("<title>My own title")
    coach()
    expect(get(".companion-pop p")).to_contain_text("</title>")
    page.get_by_role("button", name="Check my code", exact=True).click()
    expect(get("#feedback")).to_have_class("incorrect")
    page.get_by_role("button", name="Compare with the worked file").click()
    expect(get("#file [data-current]")).to_contain_text("<title>Pete")
    assert "Meet the maker" in get("#file").text_content()
    assert cm.evaluate("e=>e.CodeMirror.getValue()") == "<title>My own title"
    write("<title>My own title</title>")
    show("Find my code in the file")
    expect(get("#file [data-current]")).to_contain_text("My own title")
    get("#check").click()
    get("#next").click()
    write("<body></body>")
    get("#check").click()
    get("#back-step").click()
    assert "<body></body>" in get("#file").text_content()
    expect(get("#file [data-current]")).to_contain_text("My own title")
    get("#spotlight").uncheck()
    assert "lit" not in get("#file").get_attribute("class").split()
    get("#locate-step").click()
    expect(get("#spotlight")).to_be_checked()
    expect(get("#xp")).to_have_text("25 XP")
    with page.expect_download() as download:
        get("#download").click()
    assert "<body></body>" in download.value.path().read_text(encoding="utf-8")

    # Test actual structures and computed layouts while varying relevant inputs.
    problems = page.evaluate("""async () => {
      const {makeSteps,assemble}=await import('/build/curriculum.js');
      const {milestone}=await import('/build/path.js');
      const {structure,runTest}=await import('/build/checks.js');
      const lessons=await (await fetch('/studio/lessons.json')).json();
      const failures=[];
      async function verifyStep(day,id,answer,expected) {
        const source=await (await fetch('/days/'+lessons[day-1].path+'/index.html')).text();
        const steps=makeSteps(milestone(day),source.replaceAll('\\r','')), index=steps.findIndex(s=>s.id===id), step=steps[index];
        const drafts=Object.fromEntries(steps.map(s=>[s.id,s.example])); drafts[id]=answer;
        const ok=step.test?(await runTest(assemble(steps,drafts,index),step,day,false)).ok:structure(step,answer);
        if(ok!==expected)failures.push([day,id,expected,answer]);
      }
      await verifyStep(1,'html','<html data-lang="en"></html>',false);
      await verifyStep(1,'header','<header>unwanted content</header>',false);
      await verifyStep(1,'title','<title>A different title</title>',true);
      await verifyStep(30,'headline','<label for="headline">New heading</label><input id="headline" value="Open Studio">',true);
      await verifyStep(30,'headline','<label><input id="headline" value="Open Studio"></label>',false);
      await verifyStep(10,'grid','.studies{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',false);
      await verifyStep(20,'strip','.channels{display:grid;grid-template-columns:1fr 2fr 3fr}',false);
      await verifyStep(60,'state','const storageKey="spp-pocket-kanban"; let state=[];',false);
      await verifyStep(70,'coordinates','function point(){return [300,160]}',false);
      await verifyStep(90,'cells','#board{display:grid;grid-template-columns:repeat(9,1fr)}',false);
      // A new sandbox can briefly have a zero-width viewport after its load event.
      const style=document.createElement("style");
      style.textContent=".test-frame{width:0!important;height:0!important}";
      document.head.append(style);
      const {execute}=await import("/build/checks.js");
      const ready=execute("<!doctype html><body></body>",({assert})=>assert("Measured viewport",innerWidth>0 && innerHeight>0));
      setTimeout(()=>style.remove(),450);
      if(!(await ready).ok)failures.push("Preview ran before it had a viewport");
      return failures;
    }""")
    assert not problems, problems
    page.set_viewport_size({"width":390,"height":844})
    show("Compare with the worked file")
    expect(get("#file [data-current]")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.goto(base+"/challenges/?day=1")
    show("Find the edit in my code")
    assert get(".CodeMirror").evaluate("e=>e.CodeMirror.hasFocus()")
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
            try:
                verify(browser, f"http://127.0.0.1:{server.server_port}")
                print("Coach actions, 2D art, source spotlight, downloads and alternative answers verified.")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
