document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle?.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuToggle.setAttribute("aria-label", nav.classList.contains("open") ? "Close navigation" : "Open navigation");
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Reveal sections gently as they enter the viewport.
  const revealTargets = document.querySelectorAll(".section-heading, .about-text, .fact-card, .skill-card, .project-card, .journey-item");
  revealTargets.forEach(el => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("visible"));
  }

  // Replace these placeholders with your real contact details before publishing.
  const email = "snehalathayeruva@gmail.com";
  const linkedin = "https://www.linkedin.com/in/yeruva-snehalatha-511029352/";
  const emailLink = document.getElementById("emailLink");
  const linkedinLink = document.getElementById("linkedinLink");
  emailLink.href = `mailto:${email}`;
  if (linkedin) {
    linkedinLink.href = linkedin;
    linkedinLink.target = "_blank";
    linkedinLink.rel = "noopener";
  } else {
    linkedinLink.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your LinkedIn profile URL in script.js before publishing.");
    });
  }

  if (window.lucide) lucide.createIcons();
});
