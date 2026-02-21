function updateVisibility(shouldHide) {
    document.querySelectorAll('[data-testid="section-header-title-subtitle-container"]').forEach(el => {
    if (el.innerText.includes("Recommended For You")) {
       const grid = el.closest('[data-testid="home-page-game-grid"]')
         if (!grid) return;
        if (shouldHide) {
            grid.style.display = "none";
        } else {
            grid.style.display = "";
        }
    }});
}

// Check saved setting on load
chrome.storage.sync.get(["hideRecommended"], (result) => {
  updateVisibility(result.hideRecommended);
});

// Watch for React re-renders
const observer = new MutationObserver(() => {
  chrome.storage.sync.get(["hideRecommended"], (result) => {
    updateVisibility(result.hideRecommended);
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Listen for live toggle changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.hideRecommended) {
    updateVisibility(changes.hideRecommended.newValue);
  }
});
