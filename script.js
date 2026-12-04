const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

function closeNavigation() {
  if (!navMenu || !navToggle) return;
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
      closeNavigation();
    }
  });
}

const printResumeBtn = document.getElementById("printResumeBtn");
if (printResumeBtn) {
  printResumeBtn.addEventListener("click", () => {
    window.open("resume.html", "_blank", "noopener,noreferrer");
  });
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !email || !message) {
      formStatus.style.color = "#f87171";
      formStatus.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.style.color = "#f87171";
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    formStatus.style.color = "#4ade80";
    formStatus.textContent = "Opening your email application…";

    window.location.href = `mailto:dhanushbv94@gmail.com?subject=${subject}&body=${body}`;
  });
}
