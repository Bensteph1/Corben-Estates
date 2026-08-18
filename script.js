/* PAGE NAVIGATION */
function showPage(id, el) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document
    .querySelectorAll(".links li")
    .forEach((li) => li.classList.remove("active"));
  if (el) el.classList.add("active");
  document.querySelector(".links").classList.remove("open");

  // Auth and Dashboard pages have their own header/no header — hide the public nav for those
  const nav = document.querySelector(".site.nav");
  if (id === "auth" || id === "dashboard") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
  window.scrollTo(0, 0);
}

/* AUTH — separate cards instead of tabs */
function openAuth(view) {
  showPage("auth");
  document.querySelectorAll("#auth .card").forEach(function (card) {
    card.style.display = "none";
  });
  document.getElementById(view).style.display = "block";
}

const phrases = [
  "closer than you think",
  "verified and simple",
  "just a search away",
];
let phraseIndex = 0,
  charIndex = 0,
  deleting = false;
function typeLoop() {
  const el = document.getElementById("typewriter");
  const current = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    el.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 4000);
      return;
    }
  } else {
    charIndex--;
    el.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 50 : 80);
}
typeLoop();

/* LOGIN STATE + SAVED PROPERTIES */
let isLoggedIn = false;
let savedProperties = [];
renderSavedGrid();

function toggleSave(button) {
  if (!isLoggedIn) {
    showToast("Log in to save properties.");
    openAuth("login");
    return;
  }

  const card = button.closest(".card");
  const id = card.dataset.id;
  const icon = button.querySelector("i");

  if (savedProperties.includes(id)) {
    savedProperties = savedProperties.filter(function (savedId) {
      return savedId !== id;
    });
    button.classList.remove("saved");
    icon.classList.remove("fa-solid");
    icon.classList.add("fa-regular");
    showToast("Removed from saved properties.");
  } else {
    savedProperties.push(id);
    button.classList.add("saved");
    icon.classList.remove("fa-regular");
    icon.classList.add("fa-solid");
    showToast("Saved to your dashboard.");
  }

  renderSavedGrid();
}

function renderSavedGrid() {
  const grid = document.getElementById("savedGrid");
  const savedCount = document.getElementById("savedCount");
  grid.innerHTML = "";

  if (savedProperties.length === 0) {
    grid.innerHTML =
      '<p class="empty state">No saved properties yet — tap the heart icon on any listing to save it here.</p>';
    savedCount.textContent = 0;
    return;
  }

  savedProperties.forEach(function (id) {
    const sourceCard = document.querySelector(
      '.properties.grid .card[data-id="' + id + '"]',
    );
    const title = sourceCard.dataset.title;
    const price = sourceCard.dataset.price;
    const thumb = sourceCard.dataset.thumb;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<img class="thumb" src="' +
      thumb +
      '" alt="' +
      title +
      '"><div class="content"><p>' +
      title +
      '</p><p class="price">' +
      price +
      "</p></div>";
    grid.appendChild(card);
  });

  savedCount.textContent = savedProperties.length;
}

function selectDay(dayElement) {
  document.querySelectorAll(".calendar.strip .day").forEach(function (day) {
    day.classList.remove("today");
  });
  dayElement.classList.add("today");
  showToast(dayElement.textContent.trim().replace(/\s+/g, " ") + " selected");
}

/* TOAST FEEDBACK */
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.classList.add("show");
  }, 10);
  setTimeout(function () {
    toast.classList.remove("show");
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 2600);
}

function fieldsAreFilled(inputs) {
  for (const input of inputs) {
    if (getComputedStyle(input).display === "none") continue;
    if (!input.value.trim()) {
      return false;
    }
    if (!input.checkValidity()) {
      return false;
    }
  }
  return true;
}

/* CONTACT FORM */
function handleContactSubmit(button) {
  const card = button.closest(".form.card");
  const inputs = card.querySelectorAll("input, textarea");
  if (!fieldsAreFilled(inputs)) {
    showToast("Please fill in all fields before sending.");
    return;
  }
  showToast("Message sent! We will get back to you soon.");
  inputs.forEach(function (input) {
    input.value = "";
  });
}

/* SIGN UP */
function handleSignup(button) {
  const card = button.closest(".card");
  const inputs = card.querySelectorAll("input");
  if (!fieldsAreFilled(inputs)) {
    showToast("Please fill in all fields to continue.");
    return;
  }
  showToast("Account created! Verify your number to continue.");
  openAuth("otp");
}

/* LOG IN */
function handleLogin(button) {
  const card = button.closest(".card");
  const inputs = card.querySelectorAll("input");
  if (!fieldsAreFilled(inputs)) {
    showToast("Enter your email and password.");
    return;
  }
  showToast("Logged in successfully!");
  isLoggedIn = true;
  setTimeout(function () {
    const dashboardLink = document.querySelector('[data-nav="dashboard"]');
    showPage("dashboard", dashboardLink);
  }, 600);
}

/* OTP VERIFY */
function handleOtp(button) {
  const card = button.closest(".card");
  const inputs = card.querySelectorAll("input");
  if (!fieldsAreFilled(inputs)) {
    showToast("Enter the full 4-digit code.");
    return;
  }
  showToast("Phone verified! Welcome to Corben Estates.");
  isLoggedIn = true;
  setTimeout(function () {
    const dashboardLink = document.querySelector('[data-nav="dashboard"]');
    showPage("dashboard", dashboardLink);
  }, 600);
}

/* BUYER / AGENT ROLE TOGGLE — shows extra field for agents */
function selectRole(role, button) {
  const siblings = button.parentElement.querySelectorAll("button");
  siblings.forEach(function (sibling) {
    sibling.classList.remove("active");
    sibling.classList.add("inactive");
  });
  button.classList.remove("inactive");
  button.classList.add("active");

  const agentField = document.querySelector("#signup .agent.only");
  if (agentField) {
    agentField.style.display = role === "agent" ? "block" : "none";
  }
}

/* OTP AUTO-ADVANCE */
const otpInputs = document.querySelectorAll(".otp.row input");
otpInputs.forEach(function (input, index) {
  input.addEventListener("input", function () {
    if (input.value && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });
});

/* LOCATION FILTER (Explore chips) */
function filterByLocation(location, chip) {
  document.querySelectorAll(".neighborhoods.row .chip").forEach(function (c) {
    c.classList.remove("active");
  });
  chip.classList.add("active");

  const cards = document.querySelectorAll(".properties.grid .card");
  let visibleCount = 0;
  cards.forEach(function (card) {
    if (location === "all" || card.dataset.location === location) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });
  showToast(
    location === "all"
      ? "Showing all properties"
      : "Showing properties in " + location,
  );
}

/* DASHBOARD PANEL SWITCHING */
function showDashboardPanel(panelId, itemElement) {
  document.querySelectorAll(".dashboard.panel").forEach(function (panel) {
    panel.classList.remove("active");
  });
  document.getElementById(panelId).classList.add("active");
  document
    .querySelectorAll(".dashboard.wrapper .sidebar .item")
    .forEach(function (item) {
      item.classList.remove("active");
    });
  itemElement.classList.add("active");
}

/* ADD APPOINTMENT (Buyer) */
function addAppointment() {
  const propertyInput = document.getElementById("apptProperty");
  const dateInput = document.getElementById("apptDate");
  const property = propertyInput.value.trim();
  const date = dateInput.value;

  if (!property || !date) {
    showToast("Enter a property and a date.");
    return;
  }

  const list = document.getElementById("appointmentList");
  const item = document.createElement("li");
  const formattedDate = new Date(date + "T00:00:00").toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric", year: "numeric" },
  );
  item.innerHTML = property + " <span>" + formattedDate + "</span>";
  list.appendChild(item);

  propertyInput.value = "";
  dateInput.value = "";

  const apptCount = document.getElementById("apptCount");
  apptCount.textContent = document.querySelectorAll(
    "#appointmentList li",
  ).length;

  showToast("Appointment added.");
}

/* DASHBOARD SETTINGS SUBMENU */
function toggleSettings(itemElement) {
  const sub = document.getElementById("settingsSub");
  const caret = itemElement.querySelector(".settings.caret");
  sub.classList.toggle("open");
  caret.classList.toggle("open");
}

/* SETTINGS SUB-ITEM SELECTION (Account / Notifications / Privacy) */
function selectSettingsSub(subElement, panelId) {
  document.querySelectorAll(".sub.item").forEach(function (item) {
    item.classList.remove("active");
  });
  subElement.classList.add("active");

  document
    .querySelectorAll(".dashboard.wrapper .sidebar .item")
    .forEach(function (item) {
      item.classList.remove("active");
    });

  document.querySelectorAll(".dashboard.panel").forEach(function (panel) {
    panel.classList.remove("active");
  });
  document.getElementById(panelId).classList.add("active");
}

/* SETTINGS SAVE */
function handleSettingsSave(button) {
  const panel = button.closest(".dashboard.panel");
  const inputs = panel.querySelectorAll(
    'input[type="text"], input:not([type]), input[type="email"], input[type="tel"]',
  );
  for (const input of inputs) {
    if (!input.value.trim()) {
      showToast("Please fill in all fields.");
      return;
    }
  }
  showToast("Settings saved.");
}

/* DELETE ACCOUNT */
function handleDeleteAccount(button) {
  const confirmed = confirm(
    "Are you sure you want to delete your account? This cannot be undone.",
  );
  if (confirmed) {
    showToast("Account deleted.");
    setTimeout(function () {
      showPage("home", document.querySelector('[data-nav="home"]'));
    }, 800);
  }
}
