// ---------- Drawings ----------
// Each <figure class="drawing" data-src="images/..."> shows its image if the file exists,
// otherwise a placeholder naming the file to add.
const ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>';

document.querySelectorAll(".drawing").forEach((fig) => {
  const src = fig.dataset.src;
  const alt = fig.dataset.alt || "";

  fig.classList.add("is-empty");
  fig.innerHTML =
    `<div><div class="placeholder-icon">${ICON}</div>` +
    `<div class="placeholder-title">Drawing goes here</div>` +
    `<div class="placeholder-file">${src}</div></div>`;

  const img = new Image();
  img.onload = () => {
    img.alt = alt;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", `Enlarge: ${alt}`);
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(src, alt));
    fig.classList.remove("is-empty");
    fig.replaceChildren(btn);
  };
  img.src = src;
});

// ---------- Portrait (optional) ----------
const portrait = document.querySelector(".hero-portrait");
if (portrait) {
  portrait.textContent = portrait.dataset.initials || "";
  const p = new Image();
  p.onload = () => { p.alt = ""; portrait.replaceChildren(p); };
  p.src = portrait.dataset.src;
}

// ---------- Lightbox ----------
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
function openLightbox(src, alt) {
  boxImg.src = src;
  boxImg.alt = alt;
  box.showModal();
}
box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// ---------- Highlight the section in view ----------
const navLinks = [...links.querySelectorAll("a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => {
        if (a.getAttribute("href") === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => s && spy.observe(s));
