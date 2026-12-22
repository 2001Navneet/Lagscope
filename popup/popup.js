const button = document.getElementById("analyze");
const result = document.getElementById("result");

function renderIssues(issues) {
  result.textContent = "";

  if (issues.length === 0) {
    result.textContent = "No issues found. Nice work!";
    return;
  }

  const summary = document.createElement("p");
  summary.className = "summary";
  summary.textContent = `${issues.length} issue(s) found`;
  result.appendChild(summary);

  issues.forEach((issue) => {
    const card = document.createElement("div");
    card.className = "issue";

    const title = document.createElement("h2");
    title.textContent = issue.title;

    const severity = document.createElement("span");
    severity.className = `badge ${issue.severity}`;
    severity.textContent = issue.severity;

    const why = document.createElement("p");
    why.textContent = `Why it matters: ${issue.why}`;

    const fix = document.createElement("p");
    fix.textContent = `How to fix: ${issue.fix}`;

    card.append(title, severity, why, fix);
    result.appendChild(card);
  });
}

button.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  try {
    const response = await chrome.tabs.sendMessage(tab.id, { type: "ANALYZE" });
    renderIssues(response.issues);
  } catch (error) {
    result.textContent = "Refresh the page and try again.";
  }
});
