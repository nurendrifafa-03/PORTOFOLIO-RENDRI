const revealTargets = document.querySelectorAll(
  ".section-title, .skill-item, .company, .performance-grid article, .experience-list article, .cv-overview-grid > div, .home-contact, .detail-footer, .showcase-intro, .showcase-item"
);

revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 70}ms`);
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

const progress = document.createElement("div");
progress.className = "scroll-progress";
document.body.appendChild(progress);

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const value = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
};
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

if (document.body.classList.contains("home") && !sessionStorage.getItem("home-intro-seen")) {
  sessionStorage.setItem("home-intro-seen", "true");
  const loader = document.createElement("div");
  loader.className = "home-loader";
  loader.innerHTML = `
    <p>Asyifaturizqi Fadhila Nurendri · Rendri</p>
    <h2>Creative <em>Storyteller</em><br>& Commercial Professional</h2>
    <div class="home-loader-bar"></div>
  `;
  document.body.appendChild(loader);
  window.setTimeout(() => loader.remove(), 2800);
}

document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto")) return;

    event.preventDefault();

    const target = href.includes("editing") ? "Wedding Video Production" :
      href.includes("sales") ? "Sales & Negotiation" :
      href.includes("#tentang-data") ? "Professional Profile" : "Home";
    const overlay = document.createElement("div");
    overlay.className = "route-transition";
    overlay.innerHTML = `
      <div class="route-transition-line"></div>
      <p>Asyifaturizqi Fadhila Nurendri · Rendri</p>
      <strong>${target}</strong>
      <span>Portfolio / 2026</span>
    `;
    document.body.appendChild(overlay);

    window.setTimeout(() => {
      window.location.href = href;
    }, 520);
  });
});
