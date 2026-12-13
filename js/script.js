function byId(id) {
  return document.getElementById(id);
}

function showError(id, message) {
  byId(id + "-error").textContent = message;
  byId(id).setAttribute("aria-invalid", "true");
}

function clearErrors(form) {
  form.querySelectorAll(".error").forEach(function (p) { p.textContent = ""; });
  form.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
}

function isEmail(text) {
  return text.includes("@") && text.lastIndexOf(".") > text.indexOf("@");
}

function isPhone(text) {
  return text.length === 11 && text.startsWith("07") && !isNaN(text);
}

const themeButton = byId("theme-button");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.textContent = dark ? "☀️" : "🌙";
  themeButton.setAttribute("aria-label", dark ? "Light mode" : "Dark mode");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

setTheme(localStorage.getItem("theme") === "dark");

themeButton.addEventListener("click", function () {
  setTheme(!document.body.classList.contains("dark"));
});

byId("menu-button").addEventListener("click", function () {
  const open = byId("main-nav").classList.toggle("open");
  this.setAttribute("aria-expanded", open);
});

byId("year").textContent = new Date().getFullYear();

const viewer = byId("viewer");
if (viewer) {
  document.querySelectorAll(".zoom img").forEach(function (img) {
    img.addEventListener("click", function () {
      byId("viewer-img").src = img.src;
      byId("viewer-img").alt = img.alt;
      byId("viewer-text").textContent = img.alt;
      viewer.hidden = false;
      byId("viewer-close").focus();
    });
  });
  byId("viewer-close").addEventListener("click", function () { viewer.hidden = true; });
  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) viewer.hidden = true;
  });
}

if (byId("contact-form")) {
  byId("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors(this);
    const name = byId("name").value.trim();
    let ok = true;

    if (name.length < 3) { showError("name", "Enter your name (at least 3 letters)."); ok = false; }
    if (!isEmail(byId("email").value.trim())) { showError("email", "Enter a valid email."); ok = false; }
    if (byId("phone").value.trim() !== "" && !isPhone(byId("phone").value.trim())) { showError("phone", "Phone must be 11 digits and start with 07."); ok = false; }
    if (byId("subject").value === "") { showError("subject", "Choose a subject."); ok = false; }
    if (byId("message").value.trim().length < 20) { showError("message", "Write at least 20 characters."); ok = false; }
    if (!ok) return;

    byId("form-success").textContent = "Thank you, " + name + "! Your message was received.";
    this.reset();
  });
}
