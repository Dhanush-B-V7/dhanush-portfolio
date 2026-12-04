const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const printResumeBtn = document.getElementById("printResumeBtn");
if (printResumeBtn) {
  printResumeBtn.addEventListener("click", () => {
    const resumeWin = window.open("resume.html", "_blank", "noopener");
    if (resumeWin) {
      resumeWin.addEventListener("load", () => {
        resumeWin.print();
      });
    }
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

    formStatus.style.color = "#4ade80";
    formStatus.textContent = `Thanks, ${name}! Your message has been prepared for dhanushbv94@gmail.com.`;
    contactForm.reset();
  });
}
