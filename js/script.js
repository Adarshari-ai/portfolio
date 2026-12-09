// Adarsh S Portfolio — beginner-friendly JavaScript

// Mobile navigation: open and close the menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after selecting a section.
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing effect in the hero section.
const typedText = document.getElementById("typedText");
const roles = ["Future Developer", "Curious Problem Solver", "Lifelong Learner"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typedText.textContent = currentRole.substring(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1300 : 300);
  }
}
typeRole();

// Reveal elements when they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navigationItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// Dark/light mode toggle. The selected theme is saved in this browser.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("adarsh-portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  localStorage.setItem("adarsh-portfolio-theme", isLight ? "light" : "dark");
});

// Back-to-top button appears after scrolling.
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Certificate preview modal. Replace sample details and connect real certificate files.
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalOrg = document.getElementById("modalOrg");
const modalDate = document.getElementById("modalDate");

document.querySelectorAll(".preview-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    modalTitle.textContent = link.dataset.title;
    modalOrg.textContent = link.dataset.org;
    modalDate.textContent = link.dataset.date;
    certificateModal.hidden = false;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", () => {
    certificateModal.hidden = true;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") certificateModal.hidden = true;
});

// Contact form: validate fields locally. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFormMessage("Please complete every field before continuing.", "error");
  } else if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
  } else {
    showFormMessage("Looks good! This demo does not send messages. Connect a backend to receive submissions.", "success");
    contactForm.reset();
  }
});

function showFormMessage(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback ${type}`;
}

// Keep the copyright year current.
document.getElementById("year").textContent = new Date().getFullYear();
