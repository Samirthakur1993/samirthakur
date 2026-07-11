// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Publication tabs
const pubTabs = document.querySelectorAll(".pub-tab");
const pubPanels = document.querySelectorAll(".pub-panel");
pubTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    pubTabs.forEach((t) => t.classList.remove("active"));
    pubPanels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// Hero update and slideshow
const heroTitle = document.querySelector(".hero-text h1");
const heroGraphic = document.querySelector(".science-graphic");
const heroVisual = document.querySelector(".hero-visual");
const bottomCardText = document.querySelector(".floating-card-bottom strong");

if (heroTitle) {
  heroTitle.textContent = "Computational Physics & Advanced Materials Research";
  if (!document.querySelector(".hero-nameplate")) {
    const nameplate = document.createElement("p");
    nameplate.className = "hero-nameplate";
    nameplate.textContent = "Profile of Dr. Samir Thakur M.Sc., Ph.D.";
    heroTitle.insertAdjacentElement("afterend", nameplate);
  }
}

if (bottomCardText) {
  bottomCardText.textContent = "Latest Publications";
}

if (heroGraphic && heroVisual) {
  const slides = [
    { src: "hero-slide-1.svg", alt: "Abstract computational physics themed slide" },
    { src: "hero-slide-2.svg", alt: "Abstract publication themed slide" },
    { src: "hero-slide-3.svg", alt: "Abstract optics and waveform themed slide" },
  ];

  let currentSlide = 0;
  heroGraphic.src = slides[0].src;
  heroGraphic.alt = slides[0].alt;

  let dotsWrap = heroVisual.querySelector(".hero-slide-dots");
  if (!dotsWrap) {
    dotsWrap = document.createElement("div");
    dotsWrap.className = "hero-slide-dots";
    slides.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.className = index === 0 ? "hero-slide-dot active" : "hero-slide-dot";
      dotsWrap.appendChild(dot);
    });
    heroGraphic.insertAdjacentElement("afterend", dotsWrap);
  }

  const dots = dotsWrap.querySelectorAll(".hero-slide-dot");
  const setSlide = (index) => {
    heroGraphic.classList.add("slide-changing");
    window.setTimeout(() => {
      currentSlide = index;
      heroGraphic.src = slides[index].src;
      heroGraphic.alt = slides[index].alt;
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === index);
      });
      heroGraphic.classList.remove("slide-changing");
    }, 180);
  };

  window.setInterval(() => {
    setSlide((currentSlide + 1) % slides.length);
  }, 3200);
}

// Scroll-reveal animation
const animatedEls = document.querySelectorAll("[data-animate]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
animatedEls.forEach((el) => observer.observe(el));
