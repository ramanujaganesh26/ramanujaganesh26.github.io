// ==========================================================================
// Portfolio Progressive Enhancements
// - Native HTML5 <dialog> lightbox for full-resolution Figma & code exhibits
// - Active header link highlighting via IntersectionObserver
// - Print / PDF export action
// Note: Track filtering runs natively in CSS5 via :has() without JS.
// ==========================================================================
(() => {
  const dialog = document.getElementById("lightboxDialog");
  const dialogImg = document.getElementById("lightboxImg");
  const dialogTitle = document.getElementById("lightboxTitle");
  const dialogClose = document.getElementById("lightboxClose");
  const printBtn = document.getElementById("printPortfolioBtn");

  let lastTrigger = null;

  function openLightbox(trigger) {
    if (!dialog || !dialogImg || !dialogTitle) return;
    const src = trigger.dataset.lightbox;
    const title = trigger.dataset.title || "Exhibit Preview";
    if (!src) return;

    lastTrigger = trigger;
    dialogImg.src = src;
    dialogImg.alt = title;
    dialogTitle.textContent = title;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    dialogClose?.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    if (dialogImg) dialogImg.src = "";
    lastTrigger?.focus();
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox]");
    if (trigger) {
      openLightbox(trigger);
      return;
    }

    if (event.target === dialogClose) {
      closeLightbox();
      return;
    }

    // Close when clicking the native <dialog> backdrop outside its box
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const trigger = event.target.closest("[data-lightbox]");
      if (trigger) {
        event.preventDefault();
        openLightbox(trigger);
      }
    }
  });

  dialog?.addEventListener("close", () => {
    if (dialogImg) dialogImg.src = "";
  });

  printBtn?.addEventListener("click", () => window.print());

  // Highlight active navigation link while scrolling
  const navLinks = [...document.querySelectorAll('.header-nav a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          for (const link of navLinks) {
            if (link.getAttribute("href") === id) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    for (const sec of sections) observer.observe(sec);
  }
})();
