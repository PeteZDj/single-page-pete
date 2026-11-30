// The screenshots remain the default in plain HTML, including browsers with scripting disabled.
(() => {
  // Demos can open as files. The studio loads lesson sources over HTTP.
  if (location.protocol === "file:") {
    for (const link of document.querySelectorAll('a[href*="studio/?day="]')) {
      link.href =
        "https://petezdj.github.io/single-page-pete/studio/" + link.search;
    }
  }
  const key = "spp-thumbnail-view";
  const images = [...document.querySelectorAll("img[data-art]")];
  const buttons = [...document.querySelectorAll(".thumb-view button")];
  for (const image of images) image.dataset.website = image.getAttribute("src");

  function select(mode) {
    for (const image of images) image.src = image.dataset[mode];
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  }
  try {
    if (localStorage.getItem(key) === "art") select("art");
  } catch {}
  for (const button of buttons)
    button.onclick = () => {
      select(button.dataset.mode);
      try {
        localStorage.setItem(key, button.dataset.mode);
      } catch {}
    };
})();
