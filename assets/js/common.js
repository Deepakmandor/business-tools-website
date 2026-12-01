
/* =========================================
   BUSINESS TOOLS WEBSITE — COMMON JS
========================================= */

/**
 * Format a number as Indian Rupees.
 */
function formatINR(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "₹0";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(number);
}

/**
 * Format a number with Indian number grouping.
 */
function formatNumber(value, decimals = 2) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "0";
  }

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals
  }).format(number);
}

/**
 * Safely read a numeric input.
 */
function getNumericValue(id) {
  const element = document.getElementById(id);

  if (!element) {
    return 0;
  }

  const value = Number(element.value);

  return Number.isFinite(value) ? value : 0;
}

/**
 * Copy text to clipboard.
 */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(String(text));
    alert("Copied successfully!");
  } catch (error) {
    alert("Unable to copy. Please copy manually.");
  }
}

/**
 * Print the current page or selected content.
 */
function printPage() {
  window.print();
}

/**
 * Download text content as a file.
 */
function downloadText(filename, content, type = "text/plain") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

/**
 * Download data as CSV.
 */
function downloadCSV(filename, rows) {
  const csv = rows.map(row =>
    row.map(value => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    }).join(",")
  ).join("\n");

  downloadText(
    filename,
    "\uFEFF" + csv,
    "text/csv;charset=utf-8;"
  );
}

/**
 * Reset a form and clear its result area.
 */
function resetCalculator(formId, resultId) {
  const form = document.getElementById(formId);
  const result = document.getElementById(resultId);

  if (form) {
    form.reset();
  }

  if (result) {
    result.innerHTML = "";
    result.classList.add("hidden");
  }
}

/**
 * Display a result area.
 */
function showResult(id) {
  const element = document.getElementById(id);

  if (element) {
    element.classList.remove("hidden");
  }
}

/**
 * Hide a result area.
 */
function hideResult(id) {
  const element = document.getElementById(id);

  if (element) {
    element.classList.add("hidden");
  }
}

/**
 * Search/filter cards using a search input.
 */
function filterCards(inputId, cardSelector) {
  const input = document.getElementById(inputId);

  if (!input) {
    return;
  }

  const searchTerm = input.value.toLowerCase().trim();

  document.querySelectorAll(cardSelector).forEach(card => {
    const content = card.textContent.toLowerCase();
    card.style.display = content.includes(searchTerm) ? "" : "none";
  });
}

/**
 * Set the current year in footer elements.
 */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });
});
