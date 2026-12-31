

const merchModal = document.getElementById("merchModal");
  const merchModalOverlay = document.getElementById("merchModalOverlay");
  const merchModalClose = document.getElementById("merchModalClose");

  const merchModalTitle = document.getElementById("merchModalTitle");
  const merchModalDescription = document.getElementById("merchModalDescription");
  const merchModalPrice = document.getElementById("merchModalPrice");
  const merchModalSize = document.getElementById("merchModalSize");
  const merchModalBadge = document.getElementById("merchModalBadge");
  const merchModalImage = document.getElementById("merchModalImage");
  const merchModalShopifyBtn = document.getElementById("merchModalShopifyBtn");

  const linkStatus = document.getElementById("merchModalShopifyBtnStatus");
  merchModalShopifyBtn.addEventListener("click", (event) => {
    if (merchModalShopifyBtn.getAttribute("href") !== "#") return;
    event.preventDefault();
    linkStatus.hidden = false;
    linkStatus.scrollIntoView({ block: "nearest", behavior: "instant" });
  });

  const viewDetailsButtons = document.querySelectorAll(".view-details-btn");

  function openMerchModal() {
    linkStatus.hidden = true;
    merchModal.classList.add("active");
    merchModal.querySelector("[role=dialog]").scrollTop = 0;
    merchModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeMerchModal() {
    merchModal.classList.remove("active");
    merchModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  viewDetailsButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      const title = button.dataset.title;
      const description = button.dataset.description;
      const price = button.dataset.price;
      const size = button.dataset.size;
      const badge = button.dataset.badge;
      const image = button.dataset.image;

      merchModalTitle.textContent = title;
      merchModalDescription.textContent = description;
      merchModalPrice.textContent = price;
      merchModalSize.textContent = size;
      merchModalBadge.textContent = badge;
      merchModalImage.src = image;
      merchModalImage.alt = title;

      merchModalShopifyBtn.href = "#";

      openMerchModal();
    });
  });

  merchModalClose.addEventListener("click", closeMerchModal);
  merchModalOverlay.addEventListener("click", closeMerchModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && merchModal.classList.contains("active")) {
      closeMerchModal();
    }
  });


const pageMap = {
  "index.html": "Home",
  "portfolio.html": "Portfolio",
  "merch.html": "Merch",
  "booking.html": "Booking"
};

const path = window.location.pathname.split("/").pop() || "index.html";
const currentPageEl = document.querySelector(".current-page");

if (currentPageEl) {
  currentPageEl.textContent = pageMap[path] || "Page";
}