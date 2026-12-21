const STORAGE_KEY = "appleMusicUiEnabled";
const enabledInput = document.querySelector("#enabled");
const status = document.querySelector("#status");

chrome.storage.local.get({ [STORAGE_KEY]: true }, result => {
  enabledInput.checked = result[STORAGE_KEY] === true;
  updateStatus(enabledInput.checked);
});

enabledInput.addEventListener("change", async () => {
  const enabled = enabledInput.checked;
  await chrome.storage.local.set({ [STORAGE_KEY]: enabled });
  updateStatus(enabled);
});

function updateStatus(enabled) {
  status.textContent = enabled ? "Apple Music UI is enabled" : "Apple Music UI is disabled";
}
