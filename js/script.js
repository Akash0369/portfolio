// Simple interactions for Akash's portfolio. No external libraries are used.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const modal = document.getElementById("infoModal");

// Mobile navigation: open/close the menu and close it after choosing a section.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navItems.forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Change between the default navy theme and a light theme.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
  try { localStorage.setItem("portfolio-theme", lightMode ? "light" : "dark"); } catch (error) { /* Storage may be disabled. */ }
});
try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
  }
} catch (error) { /* The site still works without local storage. */ }

// Typing effect in the hero heading.
const typedText = document.getElementById("typedText");
const words = ["technology.", "creative code.", "new ideas."];
let wordIndex = 0;
let letterIndex = words[0].length;
let deleting = true;
function typeWords() {
  const currentWord = words[wordIndex];
  if (deleting) {
    letterIndex--;
    typedText.textContent = currentWord.slice(0, letterIndex);
    if (letterIndex <= 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeWords, 350);
      return;
    }
  } else {
    const nextWord = words[wordIndex];
    letterIndex++;
    typedText.textContent = nextWord.slice(0, letterIndex);
    if (letterIndex >= nextWord.length) {
      deleting = true;
      setTimeout(typeWords, 1500);
      return;
    }
  }
  setTimeout(typeWords, deleting ? 55 : 90);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(typeWords, 1800);

// Reveal sections when they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Back-to-top button appears after scrolling down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Print the page or save it as a PDF using the browser's print dialog.
document.getElementById("printResume").addEventListener("click", () => window.print());

// Reusable information modal for achievement proof and certificate placeholders.
function openModal(title, detail) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDetail").textContent = detail;
  modal.hidden = false;
  modal.querySelector(".modal-close").focus();
}
document.querySelectorAll(".proof-button, .certificate-button").forEach(button => {
  button.addEventListener("click", () => openModal(button.dataset.title, button.dataset.detail));
});
modal.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", () => {
  modal.hidden = true;
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) modal.hidden = true;
});

// Client-side contact form validation only. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    feedback.textContent = "Please enter a name with at least 2 characters.";
    feedback.className = "form-feedback error";
  } else if (!emailPattern.test(email)) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.className = "form-feedback error";
  } else if (!subject || message.length < 10) {
    feedback.textContent = "Please add a subject and a message of at least 10 characters.";
    feedback.className = "form-feedback error";
  } else {
    feedback.textContent = "Your details look valid. This demo does not send messages—connect a backend or form service to receive submissions.";
    feedback.className = "form-feedback success";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
