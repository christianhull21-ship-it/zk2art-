 const consultationModal = document.getElementById("consultationModal");
  const openConsultationBtn = document.getElementById("openConsultationBtn");
  const closeConsultationBtn = document.getElementById("closeConsultationBtn");
  const cancelConsultationBtn = document.getElementById("cancelConsultationBtn");
  const consultationOverlay = document.getElementById("consultationOverlay");
  const consultationForm = document.getElementById("consultationForm");
  const referenceImagesInput = document.getElementById("referenceImages");
  const imagePreviewList = document.getElementById("imagePreviewList");

  function openConsultationModal() {
    consultationModal.classList.add("active");
    consultationModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeConsultationModal() {
    consultationModal.classList.remove("active");
    consultationModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  openConsultationBtn.addEventListener("click", openConsultationModal);
  closeConsultationBtn.addEventListener("click", closeConsultationModal);
  cancelConsultationBtn.addEventListener("click", closeConsultationModal);
  consultationOverlay.addEventListener("click", closeConsultationModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && consultationModal.classList.contains("active")) {
      closeConsultationModal();
    }
  });

  referenceImagesInput.addEventListener("change", () => {
    imagePreviewList.innerHTML = "";

    const files = [...referenceImagesInput.files];

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) return;

      const reader = new FileReader();

      reader.onload = (event) => {
        const previewItem = document.createElement("div");
        previewItem.className = "image-preview-item";

        const img = document.createElement("img");
        img.src = event.target.result;
        img.alt = file.name;

        previewItem.appendChild(img);
        imagePreviewList.appendChild(previewItem);
      };

      reader.readAsDataURL(file);
    });
  });

 consultationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("referenceImages");

  const maxFiles = 5;
  const maxSizeMB = 5;


  if (fileInput.files.length > maxFiles) {
    e.preventDefault();
    alert(`You can only upload up to ${maxFiles} images.`);
    return;
  }

  // ✅ Check file sizes
  for (let file of fileInput.files) {
    if (file.size > maxSizeMB * 1024 * 1024) {
      e.preventDefault();
      alert(`Each image must be under ${maxSizeMB}MB.`);
      return;
    }
  }

  window.location.assign("success.html");
});

//page map code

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

