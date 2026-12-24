// 1) Mobile menu
const menuBtn = document.getElementById("menu-btn");
const links = document.getElementById("links");
menuBtn.addEventListener("click", function () {
  links.classList.toggle("open");
});

// 2) Dark mode (saved in localStorage)
const themeBtn = document.getElementById("theme-btn");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
});

// 3) Project filter
const filterButtons = document.querySelectorAll(".filters button");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project").forEach(function (card) {
      const show = filter === "all" || card.dataset.tags.includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
});

// 4) Contact form validation
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fname").value.trim();
    const email = document.getElementById("femail").value.trim();
    const msg = document.getElementById("fmsg").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    document.getElementById("err-name").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-msg").textContent = "";
    document.getElementById("success").textContent = "";

    if (name === "") {
      document.getElementById("err-name").textContent = "Please enter your name.";
      valid = false;
    }
    if (!emailPattern.test(email)) {
      document.getElementById("err-email").textContent = "Please enter a valid email, like name@example.com.";
      valid = false;
    }
    if (msg.length < 10) {
      document.getElementById("err-msg").textContent = "The message must be at least 10 characters.";
      valid = false;
    }
    if (valid) {
      document.getElementById("success").textContent = "Thank you! Your message was sent.";
      form.reset();
    }
  });
}
