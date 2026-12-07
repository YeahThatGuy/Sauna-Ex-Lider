/* Small progressive enhancements for the static brochure site. */
(function () {
  function setupGallery() {
    const photos = [...document.querySelectorAll(".hero-collage img, .gallery-grid img")];
    if (!photos.length) return;

    const dialog = document.createElement("dialog");
    dialog.className = "photo-viewer";
    dialog.setAttribute("aria-label", "Photo viewer");
    dialog.innerHTML = '<button class="photo-viewer-close" type="button" aria-label="Close photo">×</button><button class="photo-viewer-prev" type="button" aria-label="Previous photo">‹</button><img alt=""><button class="photo-viewer-next" type="button" aria-label="Next photo">›</button><p class="photo-viewer-count" aria-live="polite"></p>';
    document.body.append(dialog);

    const preview = dialog.querySelector("img");
    const count = dialog.querySelector(".photo-viewer-count");
    let active = 0;
    function show(index) {
      active = (index + photos.length) % photos.length;
      preview.src = photos[active].currentSrc || photos[active].src;
      preview.alt = photos[active].alt;
      count.textContent = `${active + 1} / ${photos.length}`;
    }
    photos.forEach((photo, index) => {
      photo.tabIndex = 0;
      photo.setAttribute("role", "button");
      photo.setAttribute("aria-label", `${photo.alt}. Open full-size photo`);
      photo.addEventListener("click", () => {
        show(index);
        dialog.showModal();
      });
      photo.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          show(index);
          dialog.showModal();
        }
      });
    });
    dialog.querySelector(".photo-viewer-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".photo-viewer-prev").addEventListener("click", () => show(active - 1));
    dialog.querySelector(".photo-viewer-next").addEventListener("click", () => show(active + 1));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(active - 1);
      if (event.key === "ArrowRight") show(active + 1);
    });
  }

  document.addEventListener("DOMContentLoaded", setupGallery);
})();
