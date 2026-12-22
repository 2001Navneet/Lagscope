const button = document.getElementById("analyze");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  try {
    const response = await chrome.tabs.sendMessage(tab.id, { type: "ANALYZE" });
    result.textContent = `Images missing alt text: ${response.missingAlt}`;
  } catch (error) {
    result.textContent = "Refresh the page and try again.";
  }
});
