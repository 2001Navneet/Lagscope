function checkMissingAlt() {
  const images = document.querySelectorAll("img");
  const issues = [];

  images.forEach((img) => {
    if (!img.hasAttribute("alt")) {
      issues.push({
        type: "missing-alt",
        severity: "high",
        title: "Image is missing alt text",
        why: "Screen readers can't describe this image to blind or low-vision users, and search engines can't understand it.",
        fix: 'Add a short description, like <img src="dog.jpg" alt="Brown dog running on a beach">. Use alt="" if the image is purely decorative.',
        element: img.currentSrc || img.src,
      });
    }
  });

  return issues;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "ANALYZE") {
    sendResponse({ issues: checkMissingAlt() });
  }
});
