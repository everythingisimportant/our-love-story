// ===== THEME TOGGLE =====
const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("love-story-theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("love-story-theme", isDark ? "dark" : "light");
});

// ===== MOBILE NAVIGATION =====
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== STICKY NAV STYLE =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

// ===== HERO TYPEWRITER =====
const typewriter = document.querySelector(".typewriter");
const heroText = typewriter.dataset.text || "You & Me";
let typeIndex = 0;

function typeHeroTitle() {
  typewriter.textContent = heroText.slice(0, typeIndex);
  typeIndex += 1;

  if (typeIndex <= heroText.length) {
    window.setTimeout(typeHeroTitle, 130);
  }
}

typeHeroTitle();

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".section-reveal, .timeline-item").forEach((element) => {
  revealObserver.observe(element);
});

// ===== DAYS TOGETHER COUNTER =====
const counter = document.querySelector(".counter-number");
let counterStarted = false;

function daysSince(startDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const now = new Date();
  const diff = now.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function animateCounter(targetValue) {
  const duration = 1600;
  const startTime = performance.now();

  function frame(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.floor(targetValue * eased).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counterStarted) {
        counterStarted = true;
        animateCounter(daysSince(counter.dataset.startDate));
        counterObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

counterObserver.observe(counter);

// ===== LIGHTBOX =====
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
const lightboxClose = document.querySelector(".lightbox-close");

document.querySelectorAll(".memory-card").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.dataset.caption;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.hidden = false;
    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// ===== DATE JAR =====
const dateJarButton = document.querySelector(".date-jar-button");
const dateIdea = document.querySelector(".date-idea");
const dateIdeas = [
  "Midnight snacks and one favorite movie.",
  "A tiny coffee date with one new photo together.",
  "Cook something simple and rate it like food critics.",
  "A slow walk with no destination, just stories.",
  "Write each other one cute note and hide it somewhere.",
  "Pick a random song and dance for exactly one minute."
];
let dateIdeaIndex = 0;

if (dateJarButton && dateIdea) {
  dateJarButton.addEventListener("click", () => {
    dateIdeaIndex = (dateIdeaIndex + 1) % dateIdeas.length;
    dateIdea.textContent = dateIdeas[dateIdeaIndex];
    dateIdea.animate(
      [
        { transform: "translateY(8px)", opacity: 0.45 },
        { transform: "translateY(0)", opacity: 1 }
      ],
      { duration: 260, easing: "ease-out" }
    );
  });
}

// ===== HERO PARALLAX =====
const heroPhoto = document.querySelector(".hero-photo");

window.addEventListener("scroll", () => {
  const offset = Math.min(window.scrollY * 0.08, 32);
  heroPhoto.style.transform = `translateY(${offset}px) rotate(2deg)`;
});

// ===== HEART BURST ON CLICK =====
document.addEventListener("click", (event) => {
  const interactive = event.target.closest("a, button, input, textarea, .envelope");
  if (interactive) return;

  const heart = document.createElement("span");
  heart.className = "click-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  document.body.appendChild(heart);

  window.setTimeout(() => heart.remove(), 900);
});

// ===== MINI MUSIC PLAYER UI =====
// Replace with your audio file path if you want a real song:
// const audio = new Audio("assets/audio/our-song.mp3");
const musicButton = document.querySelector(".music-btn");
const progressFill = document.querySelector(".progress-fill");
let fakePlaying = false;
let fakeProgress = 38;

musicButton.addEventListener("click", () => {
  fakePlaying = !fakePlaying;
  musicButton.textContent = fakePlaying ? "❚❚" : "▶";
});

window.setInterval(() => {
  if (!fakePlaying) return;
  fakeProgress = (fakeProgress + 1) % 100;
  progressFill.style.width = `${Math.max(fakeProgress, 6)}%`;
}, 550);
