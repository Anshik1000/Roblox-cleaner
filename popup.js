const status1 = document.getElementById("status");

function updateStatus(isOn) {
  status1.textContent = isOn
    ? "Recommended section hidden"
    : "Recommended section visible";
}

chrome.storage.sync.get(["hideRecommended"], (result) => {
  const isOn = result.hideRecommended || false;
  toggle.checked = isOn;
  updateStatus(isOn);
});

toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ hideRecommended: toggle.checked });
  updateStatus(toggle.checked);
});
