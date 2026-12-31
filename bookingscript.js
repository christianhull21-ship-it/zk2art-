  const bookingModal = document.getElementById("bookingModal");
  const bookingModalOverlay = document.getElementById("bookingModalOverlay");
  const bookingModalClose = document.getElementById("bookingModalClose");

  const bookingModalTitle = document.getElementById("bookingModalTitle");
  const bookingModalPrice = document.getElementById("bookingModalPrice");
  const bookingModalDuration = document.getElementById("bookingModalDuration");
  const bookingModalDescription = document.getElementById("bookingModalDescription");
  const bookingModalFeatures = document.getElementById("bookingModalFeatures");
  const bookingModalCTA = document.getElementById("bookingModalCTA");

  const linkStatus = document.getElementById("bookingModalCTAStatus");
  bookingModalCTA.addEventListener("click", (event) => {
    if (bookingModalCTA.getAttribute("href") !== "#") return;
    event.preventDefault();
    linkStatus.hidden = false;
    linkStatus.scrollIntoView({ block: "nearest", behavior: "instant" });
  });

  const bookingButtons = document.querySelectorAll(".open-booking-modal");

  function openBookingModal() {
    linkStatus.hidden = true;
    bookingModal.classList.add("active");
    bookingModal.querySelector("[role=dialog]").scrollTop = 0;
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeBookingModal() {
    bookingModal.classList.remove("active");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  bookingButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      const title = button.dataset.title;
      const price = button.dataset.price;
      const duration = button.dataset.duration;
      const description = button.dataset.description;
      const link = button.dataset.link;
      const features = JSON.parse(button.dataset.features || "[]");

      bookingModalTitle.textContent = title;
      bookingModalPrice.textContent = price;
      bookingModalDuration.textContent = duration;
      bookingModalDescription.textContent = description;
      bookingModalCTA.href = link || "#";

      bookingModalFeatures.innerHTML = "";
      features.forEach((feature) => {
        const li = document.createElement("li");
        li.textContent = feature;
        bookingModalFeatures.appendChild(li);
      });

      openBookingModal();
    });
  });

  bookingModalClose.addEventListener("click", closeBookingModal);
  bookingModalOverlay.addEventListener("click", closeBookingModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bookingModal.classList.contains("active")) {
      closeBookingModal();
    }
  });

  //cover up code

const coverupModal = document.getElementById("coverupModal");
const coverupModalOverlay = document.getElementById("coverupModalOverlay");
const coverupModalClose = document.getElementById("coverupModalClose");
const coverupCancelBtn = document.getElementById("coverupCancelBtn");
const coverupOpenBtns = document.querySelectorAll(".open-coverup-modal");
const coverupImagesInput = document.getElementById("coverupImages");
const coverupPreviewList = document.getElementById("coverupPreviewList");
const coverupForm = document.getElementById("coverupForm");

const MAX_COVERUP_IMAGES = 5;
const MAX_COVERUP_IMAGE_SIZE_MB = 5;

let coverupLastFocusedElement = null;

function openCoverupModal() {
  if (!coverupModal) return;

  coverupLastFocusedElement = document.activeElement;
  coverupModal.classList.add("active");
    coverupModal.querySelector("[role=dialog]").scrollTop = 0;
  coverupModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  coverupModalClose?.focus();
}

function closeCoverupModal() {
  if (!coverupModal) return;

  coverupModal.classList.remove("active");
  coverupModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  coverupLastFocusedElement?.focus();
}

function clearCoverupImages() {
  if (coverupImagesInput) coverupImagesInput.value = "";
  if (coverupPreviewList) coverupPreviewList.innerHTML = "";
}

function validateCoverupImages() {
  const files = Array.from(coverupImagesInput?.files || []);

  if (files.length > MAX_COVERUP_IMAGES) {
    alert(`You can only upload up to ${MAX_COVERUP_IMAGES} images.`);
    clearCoverupImages();
    return false;
  }

  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      alert("Please upload image files only.");
      clearCoverupImages();
      return false;
    }

    if (file.size > MAX_COVERUP_IMAGE_SIZE_MB * 1024 * 1024) {
      alert(`Each image must be under ${MAX_COVERUP_IMAGE_SIZE_MB}MB.`);
      clearCoverupImages();
      return false;
    }
  }

  return true;
}

function renderCoverupImagePreviews() {
  if (!coverupPreviewList || !coverupImagesInput) return;

  coverupPreviewList.innerHTML = "";

  const files = Array.from(coverupImagesInput.files || []);

  files.forEach((file) => {
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const previewItem = document.createElement("div");
      previewItem.className = "coverup-preview-item";

      const img = document.createElement("img");
      img.src = event.target.result;
      img.alt = file.name;

      previewItem.appendChild(img);
      coverupPreviewList.appendChild(previewItem);
    };

    reader.readAsDataURL(file);
  });
}

coverupOpenBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openCoverupModal();
  });
});

coverupModalClose?.addEventListener("click", closeCoverupModal);
coverupCancelBtn?.addEventListener("click", closeCoverupModal);
coverupModalOverlay?.addEventListener("click", closeCoverupModal);

document.addEventListener("keydown", (e) => {
  if (!coverupModal?.classList.contains("active")) return;

  if (e.key === "Escape") {
    closeCoverupModal();
  }
});

coverupImagesInput?.addEventListener("change", () => {
  if (!validateCoverupImages()) return;
  renderCoverupImagePreviews();
});

coverupForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateCoverupImages()) {
    e.preventDefault();
    return;
  }

  window.location.assign("success.html");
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