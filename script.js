const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menuToggle");
const toast = document.getElementById("toast");
const modalBackdrop = document.getElementById("modalBackdrop");
const dialogContent = document.getElementById("dialogContent");
let lastFocused = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  overlay.classList.toggle("show", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
overlay.addEventListener("click", closeMenu);
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  closeMenu();
  document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

function openDialog(content) {
  lastFocused = document.activeElement;
  dialogContent.innerHTML = content;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("dialogClose").focus();
}
function closeDialog() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}
document.getElementById("dialogClose").addEventListener("click", closeDialog);
modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) closeDialog(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeDialog(); closeDropdowns(); }
});

function closeDropdowns() {
  document.getElementById("notificationsPanel").hidden = true;
  document.getElementById("profilePanel").hidden = true;
  document.getElementById("notificationsBtn").setAttribute("aria-expanded", "false");
  document.getElementById("topProfileBtn").setAttribute("aria-expanded", "false");
  document.getElementById("profileDotsBtn").setAttribute("aria-expanded", "false");
}
function toggleDropdown(panelId, trigger) {
  const panel = document.getElementById(panelId);
  const wasHidden = panel.hidden;
  closeDropdowns();
  panel.hidden = !wasHidden;
  if (trigger) trigger.setAttribute("aria-expanded", String(wasHidden));
}
document.getElementById("notificationsBtn").addEventListener("click", e => {
  e.stopPropagation(); toggleDropdown("notificationsPanel", e.currentTarget);
});
document.getElementById("topProfileBtn").addEventListener("click", e => {
  e.stopPropagation(); toggleDropdown("profilePanel", e.currentTarget);
});
document.getElementById("profileDotsBtn").addEventListener("click", e => {
  e.stopPropagation(); toggleDropdown("profilePanel", e.currentTarget);
});
document.addEventListener("click", e => {
  if (!e.target.closest(".dropdown-panel") && !e.target.closest("#notificationsBtn") &&
      !e.target.closest("#topProfileBtn") && !e.target.closest("#profileDotsBtn")) closeDropdowns();
});
document.querySelectorAll("[data-close-dropdown]").forEach(btn => btn.addEventListener("click", closeDropdowns));

document.getElementById("markReadBtn").addEventListener("click", () => {
  document.querySelectorAll(".notification-entry").forEach(n => n.classList.remove("unread"));
  document.querySelectorAll(".notification-dot").forEach(n => n.classList.add("muted"));
  document.querySelector(".icon-button i").style.display = "none";
  showToast("All notifications marked as read.");
  closeDropdowns();
});

const slides = [
  { eyebrow: "FEATURED STORY · 01 / 03", title: "Ideas become<br>impact when we<br><em>build together.</em>", copy: "Explore the latest thinking, creative work and ideas shaping what comes next." },
  { eyebrow: "FEATURED STORY · 02 / 03", title: "Make space for<br>bold ideas and<br><em>better questions.</em>", copy: "Curiosity opens doors. Discover a new perspective and turn it into action." },
  { eyebrow: "FEATURED STORY · 03 / 03", title: "Small steps can<br>create a bigger<br><em>difference.</em>", copy: "Bring your best thinking to the table and make progress that matters." }
];
let slideIndex = 0;
function renderSlide() {
  const slide = slides[slideIndex];
  document.querySelector(".light-pill").textContent = slide.eyebrow;
  document.querySelector(".hero-copy h2").innerHTML = slide.title;
  document.querySelector(".hero-copy p").textContent = slide.copy;
}
document.getElementById("heroPrev").addEventListener("click", () => { slideIndex = (slideIndex + slides.length - 1) % slides.length; renderSlide(); });
document.getElementById("heroNext").addEventListener("click", () => { slideIndex = (slideIndex + 1) % slides.length; renderSlide(); });

const goalSlider = document.getElementById("goalSlider");
goalSlider.addEventListener("input", () => {
  const goal = Number(goalSlider.value);
  const completed = 19;
  const percent = Math.min(100, Math.round(completed / goal * 100));
  document.getElementById("goalValue").textContent = `${goal} tasks`;
  document.getElementById("progressValue").textContent = `${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;
  document.querySelector(".progress-meta span:first-child").textContent = `${completed} of ${goal} tasks completed`;
  document.querySelector(".progress-meta span:last-child").textContent = `${Math.max(0, goal - completed)} left`;
});

const quotes = [
  ["Great things are done by a series of small things brought together.", "Vincent van Gogh"],
  ["The secret of getting ahead is getting started.", "Mark Twain"],
  ["Creativity is intelligence having fun.", "Albert Einstein"],
  ["It always seems impossible until it’s done.", "Nelson Mandela"]
];
let quoteIndex = 0;
document.getElementById("quoteNext").addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.getElementById("quoteText").textContent = quotes[quoteIndex][0];
  document.querySelector(".quote-bottom span").textContent = `— ${quotes[quoteIndex][1]}`;
});

function addActivity(title, description) {
  const list = document.querySelector(".activity-list");
  const item = document.createElement("div");
  item.className = "activity-item added-activity";
  item.innerHTML = `<div class="activity-symbol purple-bg">✧</div><div class="activity-text"><strong></strong><p></p><small>Just now</small></div><span class="activity-status status-live">NEW</span>`;
  item.querySelector("strong").textContent = title;
  item.querySelector("p").textContent = description;
  list.prepend(item);
}
function openNewProject() {
  openDialog(`
    <p class="dialog-kicker">WORKSPACE · NEW</p><h2 id="dialogTitle">Create a project</h2>
    <p class="dialog-copy">Give your next idea a name and a little context. You can update these details later.</p>
    <form class="dialog-form" id="projectForm">
      <label>Project name<input name="projectName" required maxlength="60" placeholder="e.g. Website redesign"></label>
      <label>Short description<textarea name="projectDescription" maxlength="180" placeholder="What are you planning to create?"></textarea></label>
      <label>Priority<select name="priority"><option>Normal</option><option>High</option><option>Low</option></select></label>
      <button class="dialog-primary" type="submit">Create project</button>
    </form>`);
  document.getElementById("projectForm").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("projectName")).trim();
    const description = String(data.get("projectDescription")).trim() || `Priority: ${data.get("priority")}`;
    if (!name) return;
    addActivity(name, `Project created · ${description}`);
    const count = document.querySelector(".stat-card>strong");
    count.textContent = String(Number(count.textContent) + 1).padStart(2, "0");
    closeDialog();
    showToast(`“${name}” was added to your workspace.`);
  });
}
document.getElementById("newProjectBtn").addEventListener("click", openNewProject);

document.getElementById("viewAllBtn").addEventListener("click", () => document.getElementById("activity").scrollIntoView({behavior:"smooth"}));
document.getElementById("loadActivityBtn").addEventListener("click", () => {
  addActivity("Workspace check-in", "You viewed the latest activity updates.");
  showToast("More activity has been added.");
});
document.getElementById("learnBtn").addEventListener("click", () => {
  openDialog(`<p class="dialog-kicker">DISCOVER SCIQUS</p><h2 id="dialogTitle">Explore your workspace</h2><p class="dialog-copy">A few ways to make the most of this dashboard.</p>
    <div class="feature-list">
      <div class="feature-row"><div class="feature-check">◇</div><div><b>Discover</b><span>Browse featured ideas and inspiration from your workspace.</span></div></div>
      <div class="feature-row"><div class="feature-check">▥</div><div><b>Insights</b><span>Track weekly goals and see your progress at a glance.</span></div></div>
      <div class="feature-row"><div class="feature-check">◷</div><div><b>Activity</b><span>Keep up with recent updates and project changes.</span></div></div>
    </div><button class="dialog-primary" id="featuresDone">Got it</button>`);
  document.getElementById("featuresDone").addEventListener("click", closeDialog);
});
document.getElementById("startBtn").addEventListener("click", openNewProject);

function openSettings() {
  closeDropdowns();
  openDialog(`<p class="dialog-kicker">YOUR ACCOUNT</p><h2 id="dialogTitle">Profile settings</h2><p class="dialog-copy">Update the profile details shown in this demo workspace.</p>
    <form class="dialog-form" id="settingsForm">
      <label>Display name<input name="displayName" value="Ghanshyam" required></label>
      <label>Email<input name="email" type="email" placeholder="you@example.com"></label>
      <label>Workspace<select name="workspace"><option>Free workspace</option><option>Personal workspace</option><option>Team workspace</option></select></label>
      <button class="dialog-primary" type="submit">Save settings</button>
    </form>`);
  document.getElementById("settingsForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("displayName").trim();
    if (name) document.querySelector(".welcome-row h1 span:first-child").textContent = name;
    closeDialog(); showToast("Profile settings saved in this session.");
  });
}
document.getElementById("openSettingsBtn").addEventListener("click", openSettings);
document.getElementById("workspaceBtn").addEventListener("click", () => {
  closeDropdowns();
  openDialog(`<p class="dialog-kicker">WORKSPACE DETAILS</p><h2 id="dialogTitle">Free workspace</h2><p class="dialog-copy">This is a frontend demonstration workspace. Your project and profile changes are held in the current browser session only.</p><div class="feature-row"><div class="feature-check">✓</div><div><b>Workspace status</b><span>Active · Demo environment</span></div></div><div class="dialog-actions"><button class="dialog-primary" id="workspaceDone">Close</button></div>`);
  document.getElementById("workspaceDone").addEventListener("click", closeDialog);
});
document.getElementById("signOutBtn").addEventListener("click", () => {
  closeDropdowns();
  openDialog(`<p class="dialog-kicker">DEMO ACCOUNT</p><h2 id="dialogTitle">You’re still signed in</h2><p class="dialog-copy">Authentication is not connected in this static frontend demo, so sign-out is not available.</p><button class="dialog-primary" id="signOutDone">Understood</button>`);
  document.getElementById("signOutDone").addEventListener("click", closeDialog);
});
document.getElementById("activityOptionsBtn").addEventListener("click", () => {
  openDialog(`<p class="dialog-kicker">ACTIVITY OPTIONS</p><h2 id="dialogTitle">Recent activity</h2><p class="dialog-copy">Your activity feed is shown newest first. Use “Load more activity” to add a demo update.</p><button class="dialog-primary" id="activityOptionsDone">Close</button>`);
  document.getElementById("activityOptionsDone").addEventListener("click", closeDialog);
});
document.querySelector(".help-card a").addEventListener("click", e => {
  e.preventDefault();
  openDialog(`<p class="dialog-kicker">HELP CENTER</p><h2 id="dialogTitle">How can we help?</h2><p class="dialog-copy">This demo includes the following interactive areas:</p><div class="feature-list"><div class="feature-row"><div class="feature-check">＋</div><div><b>Create projects</b><span>Use the New project button to add an item to Recent activity.</span></div></div><div class="feature-row"><div class="feature-check">↔</div><div><b>Explore the carousel</b><span>Use the arrow controls to switch featured stories.</span></div></div><div class="feature-row"><div class="feature-check">⌁</div><div><b>Adjust your goal</b><span>Move the weekly goal slider to recalculate progress.</span></div></div></div><button class="dialog-primary" id="helpDone">Close help</button>`);
  document.getElementById("helpDone").addEventListener("click", closeDialog);
});

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric"});
