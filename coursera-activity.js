const activityContainer = document.getElementById("coursera-activity");

function renderActivity() {
  activityContainer.replaceChildren();

  if (!Array.isArray(courseraActivity)) {
    throw new Error("Coursera activity data must be an array.");
  }

  if (courseraActivity.length === 0) {
    activityContainer.textContent = "No completed courses or certificates have been added yet.";
    return;
  }

  const list = document.createElement("div");
  list.className = "activity-list";

  courseraActivity.forEach((entry, index) => {
    if (!entry || typeof entry.name !== "string" || !entry.name.trim() ||
        typeof entry.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date) ||
        typeof entry.url !== "string") {
      throw new Error(`Invalid Coursera activity entry ${index + 1}.`);
    }

    const date = new Date(`${entry.date}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== entry.date) {
      throw new Error(`Invalid completion date in Coursera activity entry ${index + 1}.`);
    }

    const url = new URL(entry.url);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error(`Invalid link in Coursera activity entry ${index + 1}.`);
    }

    const item = document.createElement("article");
    item.className = "education-item";
    const name = document.createElement("h3");
    name.className = "degree";
    name.textContent = entry.name;
    const completed = document.createElement("p");
    completed.className = "school";
    const time = document.createElement("time");
    time.dateTime = entry.date;
    time.textContent = date.toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
    });
    completed.append("Completed: ", time);
    const links = document.createElement("div");
    links.className = "samples-links";
    const link = document.createElement("a");
    link.className = "sample";
    link.href = url.href;
    link.textContent = "View course record";
    links.append(link);
    item.append(name, completed, links);
    list.append(item);
  });

  activityContainer.append(list);
}

try {
  renderActivity();
} catch (error) {
  activityContainer.textContent = "Unable to display Coursera activity. Please check the activity data.";
  console.error(error);
}
