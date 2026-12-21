const STORAGE_KEY = "appleMusicUiEnabled";
const STYLE_ID = "apple-music-ui-ytmusic-style-v1";

let stylesheetText;

async function getStylesheetText() {
  if (stylesheetText) return stylesheetText;

  const response = await fetch(chrome.runtime.getURL("styles/apple-music-ui.css"));
  if (!response.ok) throw new Error(`Apple Music UI stylesheet failed to load (${response.status})`);
  stylesheetText = await response.text();
  return stylesheetText;
}

async function setEnabled(enabled) {
  const existing = document.getElementById(STYLE_ID);
  if (!enabled) {
    existing?.remove();
    return;
  }

  if (existing) return;

  try {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = await getStylesheetText();
    (document.head || document.documentElement).append(style);
  } catch (error) {
    console.warn("[Apple Music UI] Could not apply YouTube Music styling.", error);
  }
}

chrome.storage.local.get({ [STORAGE_KEY]: true }, result => {
  void setEnabled(result[STORAGE_KEY]);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local" || !Object.hasOwn(changes, STORAGE_KEY)) return;
  void setEnabled(changes[STORAGE_KEY].newValue === true);
});
