function setHighlight(on) {
  const KEY = "myExtensionHighlight";

  if (on) {
    document.documentElement.style.setProperty(
      "outline",
      "5px solid #00C2FF",
      "important"
    );
    document.documentElement.style.setProperty(
      "outline-offset",
      "-5px",
      "important"
    );
    document.documentElement.dataset[KEY] = "1";
  } else {
    document.documentElement.style.removeProperty("outline");
    document.documentElement.style.removeProperty("outline-offset");
    delete document.documentElement.dataset.myExtensionHighlight;
  }
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type !== "HIGHLIGHT_TOGGLE") return;

  const on = document.documentElement.dataset.myExtensionHighlight === "1";
  setHighlight(!on);
});

