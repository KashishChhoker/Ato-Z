const WA_NUMBER = "919818749312";

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  const tabs = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".portfolio-item");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      items.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalTitle = document.getElementById("lightboxTitle");
  const closeModal = document.getElementById("closeLightbox");

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!modal || !modalImg || !modalTitle) return;
      modalImg.src = el.dataset.src || "";
      modalTitle.textContent = el.dataset.title || "";
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  });

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    });
  }

  const form = document.getElementById("estimateForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName")?.value.trim() || "";
      const phone = document.getElementById("clientPhone")?.value.trim() || "";
      const prop = document.getElementById("propertyType")?.value || "";
      const loc = document.getElementById("clientLocation")?.value.trim() || "";

      const text =
        "Namaste Shaan Woodwork & Ato Z Interior%0A" +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Property: ${encodeURIComponent(prop)}%0A` +
        `Location: ${encodeURIComponent(loc)}`;

      window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener");
    });
  }
});