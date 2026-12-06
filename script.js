document.addEventListener("DOMContentLoaded", () => {
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const exportBtn = document.getElementById("exportBtn");
const reportBtn = document.getElementById("reportBtn");
const toast = document.getElementById("toast");

// Show toast notification
function showToast(message) {
if (!toast) return;

toast.textContent = message;
toast.classList.add("show");

setTimeout(() => {
toast.classList.remove("show");
}, 2500);
}

// Mobile sidebar toggle
if (menuToggle && sidebar) {
menuToggle.addEventListener("click", () => {
sidebar.classList.toggle("active");
menuToggle.classList.toggle("active");
});
// Close sidebar when clicking outside
document.addEventListener("click", (event) => {
if (
window.innerWidth <= 768 &&
sidebar.classList.contains("active") &&
!sidebar.contains(event.target) &&
!menuToggle.contains(event.target)
) {
sidebar.classList.remove("active");
menuToggle.classList.remove("active");
}
});
}

// Export orders to CSV
if (exportBtn) {
exportBtn.addEventListener("click", () => {
const table = document.querySelector(".orders-panel table");

if (!table) {
showToast("No order data available.");
return;
}

const rows = Array.from(table.querySelectorAll("tr"));

const csvContent = rows.map((row) => {
const cells = Array.from(row.querySelectorAll("th, td"));

return cells.map((cell) => {
const value = cell.innerText.trim().replace(/"/g, '""');
return `"${value}"`;
}).join(",");
}).join("\n");

const blob = new Blob([csvContent], {
type: "text/csv;charset=utf-8;"
});

const url = URL.createObjectURL(blob);
const link = document.createElement("a");

link.href = url;
link.download = "dashboard-orders.csv";

document.body.appendChild(link);
link.click();
document.body.removeChild(link);

URL.revokeObjectURL(url);

showToast("Orders exported successfully!");
});
}

// Generate report button
if (reportBtn) {
reportBtn.addEventListener("click", () => {
showToast("Your report is being prepared!");
});
}

// Sidebar navigation active state
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach((item) => {
item.addEventListener("click", () => {
navItems.forEach((nav) => nav.classList.remove("active"));
item.classList.add("active");

if (window.innerWidth <= 768 && sidebar) {
sidebar.classList.remove("active");
menuToggle?.classList.remove("active");
}
});
});

// Search functionality
const searchInput = document.querySelector(".search-box input");

if (searchInput) {
searchInput.addEventListener("input", () => {
const searchTerm = searchInput.value.toLowerCase();
const tableRows = document.querySelectorAll(
".orders-panel tbody tr"
);

tableRows.forEach((row) => {
const rowText = row.innerText.toLowerCase();

row.style.display = rowText.includes(searchTerm)
? ""
: "none";
});
});
}

// Notification button
const notificationButton = document.querySelector(
".notification-button"
);

if (notificationButton) {
notificationButton.addEventListener("click", () => {
showToast("You're all caught up!");
});
}

});