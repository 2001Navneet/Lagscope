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

function checkMissingLabels() {
  const fields = document.querySelectorAll("input, select, textarea");
  const skippedTypes = ["hidden", "submit", "button", "reset", "image"];
  const issues = [];

  fields.forEach((field) => {
    if (skippedTypes.includes(field.type)) return;

    const hasLabel = field.labels && field.labels.length > 0;
    const hasAria =
      field.hasAttribute("aria-label") || field.hasAttribute("aria-labelledby");

    if (!hasLabel && !hasAria) {
      issues.push({
        type: "missing-label",
        severity: "high",
        title: "Form field has no label",
        why: "Screen reader users hear only 'edit text' with no clue what to type. Clicking a label also focuses the field, so labels help everyone.",
        fix: 'Connect a label to the field, like <label for="email">Email</label> <input id="email" type="email">. If a visible label is not possible, add aria-label="Email".',
        element: `<${field.tagName.toLowerCase()} type="${field.type}" name="${field.name}">`,
      });
    }
  });

  return issues;
}
function checkHeadingOrder() {
  const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
  const issues = [];
  const previousLevel = null;
  headings.forEach((heading) => {
    const level = Number(heading.tagName[1]);
    if (previousLevel !== null && level - previousLevel > 1) {
      issues.push({
        type: "heading-order",
        severity: "medium",
        title: `Heading level skipped (h${previousLevel} to h${level})`,
        why: "Screen reader users navigate by headings like a table of contents. Skipped levels make the page structure confusing and can look like missing content.",
        fix: `Use h${previousLevel + 1} here instead of h${level}, and style it with CSS if you want a different size.`,
        element: heading.textContent.trim().slice(0, 50),
      });
    }
    previousLevel = level;
  });
  return issues;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "ANALYZE") {
    const issues = [
      ...checkMissingAlt(),
      ...checkMissingLabels(),
      ...checkHeadingOrder(),
    ];
    sendResponse({ issues });
  }
});
