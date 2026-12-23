const workshops = [
  { title: "Hull Repair", topic: "Leaks", minutes: 45 },
  { title: "Sail Patching", topic: "Canvas", minutes: 30 },
  { title: "Motor Repair", topic: "Engines", minutes: 60 }
];

function searchWorkshops(items, query) {
  const wanted = query.trim().toLowerCase();
  const matches = [];
  for (const item of items) {
    if (item.title.toLowerCase().includes(wanted)) {
      matches.push(item);
    }
  }
  return matches;
}

function renderWorkshops(items, message) {
  const rows = [];
  for (const item of items) {
    const row = document.createElement("li");
    row.textContent = `${item.title} | Topic: ${item.topic} | ${item.minutes} minutes`;
    rows.push(row);
  }
  document.querySelector("#results").replaceChildren(...rows);
  document.querySelector("#feedback").textContent =
    `${message} Showing ${items.length} of ${workshops.length}.`;
}

function handleSubmit(event) {
  event.preventDefault();
  const nickname = document.querySelector("#nickname").value.trim();
  const greeting = document.querySelector("#greeting");

  if (nickname === "") {
    greeting.textContent = "Please enter a fictional nickname.";
    renderWorkshops(workshops, "Search skipped.");
    return;
  }

  greeting.textContent = `Welcome, ${nickname}!`;
  const matches = searchWorkshops(workshops, document.querySelector("#query").value);
  renderWorkshops(matches, matches.length === 0 ? "No matches." : "Search complete.");
}

document.querySelector("#finder").addEventListener("submit", handleSubmit);
renderWorkshops(workshops, "All workshops.");
