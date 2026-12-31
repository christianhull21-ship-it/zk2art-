

const tiles = Array.from(document.querySelectorAll(".tile"));
const slideshowViewer = document.getElementById("slideshowViewer");
const slideshowOverlay = document.getElementById("slideshowOverlay");
const slideshowClose = document.getElementById("slideshowClose");
const slideshowPrev = document.getElementById("slideshowPrev");
const slideshowNext = document.getElementById("slideshowNext");
const slideshowImage = document.getElementById("slideshowImage");
const slideshowTitle = document.getElementById("slideshowTitle");
const slideshowCount = document.getElementById("slideshowCount");

let currentSlideIndex = 0;
let lastFocusedTile = null;

const slideshowItems = tiles.map((tile, index) => {
  const img = tile.querySelector("img");
  const label = tile.querySelector("span");

  return {
    index,
    src: img ? img.getAttribute("src") : "",
    alt: img ? img.getAttribute("alt") : "Portfolio image",
    title: label ? label.textContent.trim() : `Piece ${index + 1}`
  };
});

function renderSlide(index) {
  const item = slideshowItems[index];
  if (!item) return;

  slideshowImage.src = item.src;
  slideshowImage.alt = item.alt;
  slideshowTitle.textContent = item.title;
  slideshowCount.textContent = `${index + 1} / ${slideshowItems.length}`;
}

function openSlideshow(index) {
  currentSlideIndex = index;
  renderSlide(currentSlideIndex);

  slideshowViewer.classList.add("active");
  slideshowViewer.setAttribute("aria-hidden", "false");
  document.body.classList.add("slideshow-open");

  if (slideshowClose) {
    slideshowClose.focus();
  }
}

function closeSlideshow() {
  slideshowViewer.classList.remove("active");
  slideshowViewer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("slideshow-open");

  if (lastFocusedTile) {
    lastFocusedTile.focus();
  }
}

function showNextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % slideshowItems.length;
  renderSlide(currentSlideIndex);
}

function showPrevSlide() {
  currentSlideIndex =
    (currentSlideIndex - 1 + slideshowItems.length) % slideshowItems.length;
  renderSlide(currentSlideIndex);
}

tiles.forEach((tile, index) => {
  tile.setAttribute("tabindex", "0");

  tile.addEventListener("click", () => {
    lastFocusedTile = tile;
    openSlideshow(index);
  });

  tile.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      lastFocusedTile = tile;
      openSlideshow(index);
    }
  });
});

if (slideshowClose) {
  slideshowClose.addEventListener("click", closeSlideshow);
}

if (slideshowOverlay) {
  slideshowOverlay.addEventListener("click", closeSlideshow);
}

if (slideshowNext) {
  slideshowNext.addEventListener("click", showNextSlide);
}

if (slideshowPrev) {
  slideshowPrev.addEventListener("click", showPrevSlide);
}

document.addEventListener("keydown", (e) => {
  if (!slideshowViewer.classList.contains("active")) return;

  if (e.key === "Escape") {
    closeSlideshow();
  }

  if (e.key === "ArrowRight") {
    showNextSlide();
  }

  if (e.key === "ArrowLeft") {
    showPrevSlide();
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