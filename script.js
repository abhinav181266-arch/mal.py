const searchInput = document.getElementById("table-search");
const tableRows = document.querySelectorAll("#schedule-table tbody tr");
const rowCount = document.getElementById("row-count");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  tableRows.forEach((row) => {
    const matches = row.textContent.toLowerCase().includes(query);
    row.style.display = matches ? "" : "none";
    if (matches) visibleCount++;
  });

  rowCount.textContent = `${visibleCount} ${visibleCount === 1 ? "session" : "sessions"}`;
});

const form = document.getElementById("registration-form");
const statusBox = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const track = document.getElementById("track").value;

  if (!name || !email || !email.includes("@")) {
    statusBox.className = "error";
    statusBox.textContent = "Please enter your name and a valid email address.";
    return;
  }

  statusBox.className = "success";
  statusBox.textContent = `Thanks, ${name}! Your spot in the "${track}" track has been recorded (${email}).`;
  form.reset();
});