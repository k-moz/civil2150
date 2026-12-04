// Each <figure class="drawing" data-src="images/..."> shows its image if the file exists,
// otherwise an empty placeholder telling you which file name to add.
document.querySelectorAll(".drawing").forEach((fig) => {
  const src = fig.dataset.src;
  const alt = fig.dataset.alt || "";

  const showPlaceholder = () => {
    fig.classList.add("is-empty");
    fig.innerHTML = `<span class="placeholder-label">Drawing goes here<br><code>${src}</code></span>`;
  };

  const img = new Image();
  img.onload = () => {
    fig.classList.remove("is-empty");
    img.alt = alt;
    img.loading = "lazy";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", `Enlarge: ${alt}`);
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(src, alt));
    fig.replaceChildren(btn);
  };
  img.onerror = showPlaceholder;
  showPlaceholder();
  img.src = src;
});

const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");

function openLightbox(src, alt) {
  boxImg.src = src;
  boxImg.alt = alt;
  box.showModal();
}

box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
// Click outside the image closes it; Esc closes it natively.
box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
