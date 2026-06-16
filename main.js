/* ============================================
   PORTFOLIO SCRIPTS — Serigne Saliou DIENG
   ============================================ */

// --- Typewriter Effect ---
const fullName = "Serigne Saliou DIENG";
const el = document.getElementById("typed-name");
let i = 0;
function typeWriter() {
  if (i < fullName.length) {
    el.textContent += fullName[i];
    i++;
    setTimeout(typeWriter, 80 + Math.random() * 40);
  }
}
setTimeout(typeWriter, 600);

// --- Navbar scroll shadow ---
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// --- Burger menu ---
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
burger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});
document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

// --- Smooth active link highlight (optional) ---
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = a.getAttribute("href") === "#" + entry.target.id
          ? "var(--white)" : "";
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// --- Skill bar animation ---
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(".skill-fill").forEach(fill => {
        fill.classList.add("animated");
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById("skills");
if (skillsSection) skillObserver.observe(skillsSection);

// --- Fade-in on scroll ---
const fadeEls = document.querySelectorAll(
  ".about-grid, .project-card, .skill-item, .contact-item, .contact-form, .stat"
);
fadeEls.forEach(el => el.classList.add("fade-in"));

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObserver.observe(el));

// --- Contact form (simulation) ---
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById("form-success");
  success.style.display = "block";
  e.target.reset();
  setTimeout(() => { success.style.display = "none"; }, 5000);
}
